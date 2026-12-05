import { brandedEmail } from './email-template.mjs';
import { emailAttachments } from './email-assets.mjs';
import { drainPurchaseEmails } from './email-outbox.mjs';

const VALID_SEGMENTS = [
  'all',
  'cliente_ativo',
  'comprou_sem_publicar',
  'carrinho_pendente',
  'conta_sem_compra',
  'atendimento_aberto'
];

const BULK_CAP = 50;
const validEmail = (value) => typeof value === 'string' && value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

async function ensureCrmTable(run) {
  await run(
    `CREATE TABLE IF NOT EXISTS crm_email_logs (
      id TEXT PRIMARY KEY,
      admin_id TEXT NOT NULL,
      recipient_email TEXT NOT NULL,
      recipient_name TEXT NOT NULL DEFAULT '',
      segment TEXT NOT NULL DEFAULT 'single',
      template_key TEXT NOT NULL DEFAULT 'custom',
      subject TEXT NOT NULL,
      title TEXT NOT NULL,
      status TEXT NOT NULL CHECK(status IN ('sent','failed')),
      message_id TEXT,
      error_text TEXT,
      created_at INTEGER NOT NULL
    )`
  );
}

function segmentOf(contact) {
  if (contact.openSupportCount > 0) return 'atendimento_aberto';
  if (contact.approvedCount > 0 && contact.publishedCount === 0) return 'comprou_sem_publicar';
  if (contact.approvedCount > 0 && contact.publishedCount > 0) return 'cliente_ativo';
  if (contact.approvedCount === 0 && contact.pendingCount > 0) return 'carrinho_pendente';
  return 'conta_sem_compra';
}

async function buildCrmContacts({ query }) {
  const [customers, purchases, supportRows, outboxRows, crmRows] = await Promise.all([
    query('SELECT id, email_normalized, verified_at, created_at FROM customer_users WHERE active=1').all(),
    query(
      "SELECT p.id, p.plan_id, p.amount_cents, p.status, p.created_at, p.approved_at, p.requested_format, COALESCE(u.email_normalized, NULLIF(p.email, ''), '') AS buyer_email, CASE WHEN u.id IS NULL THEN 0 ELSE 1 END AS email_verified, d.id AS delivery_id, d.recipient AS delivery_recipient FROM purchases p LEFT JOIN customer_users u ON u.id=p.customer_id LEFT JOIN deliveries d ON d.purchase_id=p.id WHERE p.mode='live' AND p.grant_source='payment' ORDER BY p.created_at DESC"
    ).all(),
    query(
      "SELECT u.email_normalized AS email, COUNT(*) AS open_count, MAX(c.updated_at) AS last_support_at FROM support_conversations c JOIN customer_users u ON u.id=c.customer_id WHERE c.status='open' GROUP BY u.email_normalized"
    ).all(),
    query(
      "SELECT COALESCE(u.email_normalized, NULLIF(p.email, ''), '') AS email, MAX(e.sent_at) AS last_sent_at, COUNT(*) AS sent_count FROM email_outbox e JOIN purchases p ON p.id=e.purchase_id LEFT JOIN customer_users u ON u.id=p.customer_id WHERE e.sent_at IS NOT NULL GROUP BY email"
    ).all(),
    query(
      "SELECT recipient_email AS email, MAX(created_at) AS last_crm_at, COUNT(*) AS crm_count FROM crm_email_logs WHERE status='sent' GROUP BY recipient_email"
    ).all()
  ]);

  const map = new Map();
  const ensure = (rawEmail) => {
    const email = String(rawEmail || '').trim().toLowerCase();
    if (!validEmail(email)) return null;
    if (!map.has(email)) {
      map.set(email, {
        email,
        verified: false,
        createdAt: 0,
        ordersCount: 0,
        approvedCount: 0,
        pendingCount: 0,
        publishedCount: 0,
        totalSpentCents: 0,
        lastOrderAt: 0,
        lastPlanId: '',
        lastFormat: '',
        lastRecipientName: '',
        openSupportCount: 0,
        emailsSentCount: 0,
        lastEmailAt: 0,
        segment: 'conta_sem_compra'
      });
    }
    return map.get(email);
  };

  for (const c of customers.results || []) {
    const rec = ensure(c.email_normalized);
    if (!rec) continue;
    rec.verified = true;
    rec.createdAt = Math.max(rec.createdAt, Number(c.created_at || 0));
  }

  for (const p of purchases.results || []) {
    const rec = ensure(p.buyer_email);
    if (!rec) continue;
    if (p.email_verified) rec.verified = true;
    rec.ordersCount++;
    if (p.status === 'approved') {
      rec.approvedCount++;
      rec.totalSpentCents += Number(p.amount_cents || 0);
      if (p.delivery_id) rec.publishedCount++;
    } else if (p.status === 'pending') {
      rec.pendingCount++;
    }
    const ts = Number(p.approved_at || p.created_at || 0);
    if (ts >= rec.lastOrderAt) {
      rec.lastOrderAt = ts;
      rec.lastPlanId = p.plan_id || rec.lastPlanId;
      rec.lastFormat = p.requested_format || rec.lastFormat;
      if (p.delivery_recipient) rec.lastRecipientName = p.delivery_recipient;
    }
    if (!rec.createdAt || Number(p.created_at || 0) < rec.createdAt) {
      rec.createdAt = Number(p.created_at || 0);
    }
  }

  for (const s of supportRows.results || []) {
    const rec = ensure(s.email);
    if (!rec) continue;
    rec.openSupportCount += Number(s.open_count || 0);
    rec.lastOrderAt = Math.max(rec.lastOrderAt, Number(s.last_support_at || 0));
  }

  for (const o of outboxRows.results || []) {
    const rec = ensure(o.email);
    if (!rec) continue;
    rec.emailsSentCount += Number(o.sent_count || 0);
    rec.lastEmailAt = Math.max(rec.lastEmailAt, Number(o.last_sent_at || 0));
  }

  for (const l of crmRows.results || []) {
    const rec = ensure(l.email);
    if (!rec) continue;
    rec.emailsSentCount += Number(l.crm_count || 0);
    rec.lastEmailAt = Math.max(rec.lastEmailAt, Number(l.last_crm_at || 0));
  }

  const list = [...map.values()].map((c) => ({ ...c, segment: segmentOf(c) }));
  list.sort((a, b) => Math.max(b.lastOrderAt, b.lastEmailAt, b.createdAt) - Math.max(a.lastOrderAt, a.lastEmailAt, a.createdAt) || a.email.localeCompare(b.email));

  const counts = {
    all: list.length,
    cliente_ativo: 0,
    comprou_sem_publicar: 0,
    carrinho_pendente: 0,
    conta_sem_compra: 0,
    atendimento_aberto: 0
  };
  for (const c of list) {
    if (counts[c.segment] !== undefined) counts[c.segment]++;
  }
  return { contacts: list, counts };
}

export async function handleAdminCrm({ path, method, url, request, env, user, now, query, first, run, limit, input, json, AdminError }) {
  await ensureCrmTable(run);

  if (path === '/api/admin/crm/contacts' && method === 'GET') {
    const segment = url.searchParams.get('segment') || 'all';
    if (!VALID_SEGMENTS.includes(segment)) throw new AdminError(422, 'Segmento de CRM inválido.');
    const q = (url.searchParams.get('q') || '').trim().toLowerCase().slice(0, 120);
    const { contacts, counts } = await buildCrmContacts({ query });
    const filtered = contacts.filter((c) => {
      if (segment !== 'all' && c.segment !== segment) return false;
      if (q && !c.email.includes(q) && !c.lastRecipientName.toLowerCase().includes(q)) return false;
      return true;
    });
    return json({
      emailConfigured: Boolean(env.EMAIL),
      counts,
      total: filtered.length,
      contacts: filtered.slice(0, 200)
    });
  }

  if (path === '/api/admin/crm/send-email' && method === 'POST') {
    await limit(request, 'crm-email', 40, 3600);
    if (!env.EMAIL) throw new AdminError(503, 'Envio de e-mail indisponível no ambiente.');
    const data = await input(request);
    const mode = data.mode === 'segment' ? 'segment' : data.mode === 'single' ? 'single' : '';
    if (!mode) throw new AdminError(422, 'Escolha envio individual ou por segmento.');

    const subject = typeof data.subject === 'string' ? data.subject.trim() : '';
    const title = typeof data.title === 'string' ? data.title.trim() : '';
    const message = typeof data.message === 'string' ? data.message.trim() : '';
    const note = typeof data.note === 'string' && data.note.trim()
      ? data.note.trim().slice(0, 300)
      : 'Enviado pela equipe Capimimo. Para ajuda, acesse o atendimento no site.';
    const button = typeof data.button === 'string' && data.button.trim()
      ? data.button.trim().slice(0, 60)
      : 'Abrir o Capimimo';
    const rawUrl = typeof data.url === 'string' && data.url.trim() ? data.url.trim() : 'https://capimimo.com.br/';
    const templateKey = typeof data.templateKey === 'string' && /^[a-z0-9_-]{1,40}$/.test(data.templateKey)
      ? data.templateKey
      : 'custom';

    if (subject.length < 3 || subject.length > 140) throw new AdminError(422, 'Informe um assunto entre 3 e 140 caracteres.');
    if (title.length < 3 || title.length > 140) throw new AdminError(422, 'Informe um título entre 3 e 140 caracteres.');
    if (message.length < 5 || message.length > 2000) throw new AdminError(422, 'Escreva uma mensagem entre 5 e 2.000 caracteres.');

    let safeUrl = 'https://capimimo.com.br/';
    try {
      const parsed = new URL(rawUrl);
      if (parsed.protocol !== 'https:' || parsed.hostname !== 'capimimo.com.br') throw Error();
      safeUrl = parsed.toString();
    } catch {
      throw new AdminError(422, 'O link do botão deve apontar para https://capimimo.com.br/.');
    }

    let targets = [];
    let logSegment = 'single';
    if (mode === 'single') {
      const to = typeof data.to === 'string' ? data.to.trim().toLowerCase() : '';
      if (!validEmail(to)) throw new AdminError(422, 'Informe um e-mail de destinatário válido.');
      const recipientName = typeof data.recipientName === 'string' ? data.recipientName.trim().slice(0, 80) : '';
      targets = [{ email: to, name: recipientName }];
    } else {
      const segment = typeof data.segment === 'string' ? data.segment : '';
      if (!VALID_SEGMENTS.includes(segment)) throw new AdminError(422, 'Segmento inválido para campanha.');
      if (data.confirmBulk !== true) throw new AdminError(422, 'Confirme o envio em lote antes de disparar.');
      logSegment = segment;
      const { contacts } = await buildCrmContacts({ query });
      const matching = segment === 'all' ? contacts : contacts.filter((c) => c.segment === segment);
      targets = matching.slice(0, BULK_CAP).map((c) => ({ email: c.email, name: c.lastRecipientName || '' }));
      if (!targets.length) throw new AdminError(422, 'Nenhum contato encontrado neste segmento.');
    }

    let sent = 0;
    let failed = 0;
    const results = [];
    const stamp = now();

    for (const target of targets) {
      const logId = crypto.randomUUID();
      try {
        const content = brandedEmail({
          name: target.name || '',
          title,
          message,
          note,
          button,
          url: safeUrl
        });
        const res = await env.EMAIL.send({
          from: { email: 'avisos@capimimo.com.br', name: 'Capimimo' },
          to: target.email,
          subject,
          ...content,
          attachments: emailAttachments
        });
        if (!res?.messageId) throw Error('missing-message-id');
        sent++;
        await run(
          'INSERT INTO crm_email_logs(id,admin_id,recipient_email,recipient_name,segment,template_key,subject,title,status,message_id,error_text,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)',
          logId, user.id, target.email, target.name || '', logSegment, templateKey, subject, title, 'sent', res.messageId, null, stamp
        );
        results.push({ email: target.email, status: 'sent', messageId: res.messageId });
      } catch (err) {
        failed++;
        const errMsg = String(err?.message || 'send-failed').slice(0, 120);
        await run(
          'INSERT INTO crm_email_logs(id,admin_id,recipient_email,recipient_name,segment,template_key,subject,title,status,message_id,error_text,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)',
          logId, user.id, target.email, target.name || '', logSegment, templateKey, subject, title, 'failed', null, errMsg, stamp
        );
        results.push({ email: target.email, status: 'failed', error: errMsg });
      }
    }

    return json({ ok: sent > 0 || failed === 0, mode, segment: logSegment, attempted: targets.length, sent, failed, results });
  }

  if (path === '/api/admin/crm/email-log' && method === 'GET') {
    const [outboxRow, logsRes] = await Promise.all([
      first("SELECT COALESCE(SUM(CASE WHEN sent_at IS NULL AND attempts<8 THEN 1 ELSE 0 END),0) AS pending, COALESCE(SUM(CASE WHEN sent_at IS NOT NULL THEN 1 ELSE 0 END),0) AS sent, COALESCE(SUM(CASE WHEN sent_at IS NULL AND attempts>=8 THEN 1 ELSE 0 END),0) AS failed FROM email_outbox"),
      query('SELECT id, recipient_email, recipient_name, segment, template_key, subject, title, status, message_id, error_text, created_at FROM crm_email_logs ORDER BY created_at DESC LIMIT 50').all()
    ]);
    return json({
      emailConfigured: Boolean(env.EMAIL),
      outbox: {
        pending: Number(outboxRow?.pending || 0),
        sent: Number(outboxRow?.sent || 0),
        failed: Number(outboxRow?.failed || 0)
      },
      logs: (logsRes.results || []).map((r) => ({
        id: r.id,
        recipientEmail: r.recipient_email,
        recipientName: r.recipient_name,
        segment: r.segment,
        templateKey: r.template_key,
        subject: r.subject,
        title: r.title,
        status: r.status,
        messageId: r.message_id,
        error: r.error_text,
        createdAt: Number(r.created_at || 0)
      }))
    });
  }

  if (path === '/api/admin/crm/drain-outbox' && method === 'POST') {
    await limit(request, 'crm-drain', 15, 3600);
    if (!env.EMAIL) throw new AdminError(503, 'Envio de e-mail indisponível no ambiente.');
    const result = await drainPurchaseEmails(env, { now: now(), limit: 10 });
    return json({ ok: true, ...result });
  }

  throw new AdminError(404, 'Ação de CRM não encontrada.');
}
