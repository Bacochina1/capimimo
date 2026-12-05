import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync, readdirSync } from 'node:fs';
import { createAdminAPI, digest } from '../server/admin.mjs';
import { enqueuePurchaseEmail } from '../server/email-outbox.mjs';

async function fixture(t, { withEmail = true } = {}) {
  const sql = new DatabaseSync(':memory:');
  for (const f of readdirSync('server/billing-migrations').sort()) {
    sql.exec(readFileSync('server/billing-migrations/' + f, 'utf8'));
  }
  t.after(() => sql.close());

  const db = {
    prepare(text) {
      return {
        bind(...args) {
          return {
            async first() { return sql.prepare(text).get(...args) || null; },
            async all() { return { results: sql.prepare(text).all(...args) }; },
            async run() {
              const r = sql.prepare(text).run(...args);
              return { meta: { changes: Number(r.changes) } };
            }
          };
        }
      };
    },
    async batch(statements) {
      const results = [];
      for (const s of statements) results.push(await s.run());
      return results;
    }
  };

  const nowSec = 2000000000;
  const token = 'c'.repeat(64);
  sql.prepare('INSERT INTO admin_users(id,username,password_hash,created_at,password_changed_at) VALUES(?,?,?,?,?)')
    .run('owner', 'owner', 'unused', nowSec, nowSec);
  sql.prepare('INSERT INTO admin_sessions(token_hash,admin_id,created_at,expires_at) VALUES(?,?,?,?)')
    .run(await digest(token), 'owner', nowSec, nowSec + 3600);

  const sentMessages = [];
  const env = {
    SITE_ORIGIN: 'https://capimimo.test',
    BILLING_DB: db,
    EMAIL: withEmail ? {
      async send(msg) {
        sentMessages.push(msg);
        return { messageId: 'msg-' + sentMessages.length };
      }
    } : null
  };

  const api = createAdminAPI(env, { now: () => nowSec });

  async function req(path, { method = 'GET', body = null, auth = true, origin = env.SITE_ORIGIN } = {}) {
    const headers = { ...(origin ? { Origin: origin } : {}) };
    if (auth) headers.Cookie = '__Host-capimimo_admin=' + token;
    if (body !== null) headers['Content-Type'] = 'application/json';
    const r = await api(new Request(env.SITE_ORIGIN + '/api/admin/crm/' + path, {
      method,
      headers,
      body: body !== null ? JSON.stringify(body) : undefined
    }));
    return { status: r.status, data: await r.json(), headers: r.headers };
  }

  return { sql, env, sentMessages, nowSec, req };
}

test('endpoints de CRM exigem autenticação e mesma origem', async (t) => {
  const f = await fixture(t);
  assert.equal((await f.req('contacts', { auth: false })).status, 401);
  assert.equal((await f.req('email-log', { auth: false })).status, 401);
  assert.equal((await f.req('send-email', { method: 'POST', body: {}, origin: 'https://evil.example' })).status, 403);
  assert.equal((await f.req('drain-outbox', { method: 'POST', body: {}, origin: 'https://evil.example' })).status, 403);
});

test('CRM agrega e segmenta clientes, pendentes, leads e chamados excluindo testes', async (t) => {
  const f = await fixture(t);
  const { sql, nowSec } = f;

  // 1. Cliente ativo (comprou e publicou)
  sql.prepare('INSERT INTO customer_users(id,email_normalized,verified_at,created_at) VALUES(?,?,?,?)')
    .run('u1', 'ativo@exemplo.test', nowSec, nowSec);
  sql.prepare('INSERT INTO purchases(id,access_hash,idempotency_hash,draft_id,plan_id,amount_cents,mode,status,created_at,approved_at,email,customer_id,grant_source,requested_format) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)')
    .run('p1', 'private-secret-p1', 'idem1', 'd1', 'historia', 2790, 'live', 'approved', nowSec, nowSec, 'ativo@exemplo.test', 'u1', 'payment', 'livro');
  sql.prepare('INSERT INTO deliveries(id,purchase_id,public_id,object_key,recipient,format,size_bytes,revision,created_at,updated_at,expires_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)')
    .run('del1', 'p1', 'pub1'.padEnd(32, '0'), 'obj1', 'Bia', 'livro', 1024, 1, nowSec, nowSec, nowSec + 99999);

  // 2. Comprou sem publicar
  sql.prepare('INSERT INTO purchases(id,access_hash,idempotency_hash,draft_id,plan_id,amount_cents,mode,status,created_at,approved_at,email,grant_source,requested_format) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)')
    .run('p2', 'private-secret-p2', 'idem2', 'd2', 'mimo', 1790, 'live', 'approved', nowSec - 10, nowSec - 10, 'sempub@exemplo.test', 'payment', 'stories');

  // 3. Pedido pendente
  sql.prepare('INSERT INTO purchases(id,access_hash,idempotency_hash,draft_id,plan_id,amount_cents,mode,status,created_at,email,grant_source,requested_format) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)')
    .run('p3', 'private-secret-p3', 'idem3', 'd3', 'historia', 2790, 'live', 'pending', nowSec - 20, 'pendente@exemplo.test', 'payment', 'livro');

  // 4. Conta sem compra
  sql.prepare('INSERT INTO customer_users(id,email_normalized,verified_at,created_at) VALUES(?,?,?,?)')
    .run('u4', 'lead@exemplo.test', nowSec - 30, nowSec - 30);

  // 5. Atendimento aberto
  sql.prepare('INSERT INTO customer_users(id,email_normalized,verified_at,created_at) VALUES(?,?,?,?)')
    .run('u5', 'suporte@exemplo.test', nowSec - 5, nowSec - 5);
  sql.prepare('INSERT INTO support_conversations(id,customer_id,created_at,updated_at,status) VALUES(?,?,?,?,?)')
    .run('c5', 'u5', nowSec - 5, nowSec - 5, 'open');

  // 6. Registros de teste / admin que NÃO devem entrar no CRM
  sql.prepare('INSERT INTO purchases(id,access_hash,idempotency_hash,draft_id,plan_id,amount_cents,mode,status,created_at,email,grant_source,requested_format) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)')
    .run('p6', 'sec6', 'idem6', 'd6', 'celebrar', 0, 'test', 'approved', nowSec, 'teste@exemplo.test', 'admin', 'livro');

  const res = await f.req('contacts');
  assert.equal(res.status, 200);
  assert.equal(res.data.total, 5);
  assert.deepEqual(res.data.counts, {
    all: 5,
    cliente_ativo: 1,
    comprou_sem_publicar: 1,
    carrinho_pendente: 1,
    conta_sem_compra: 1,
    atendimento_aberto: 1
  });
  assert.doesNotMatch(JSON.stringify(res.data), /private-secret|teste@exemplo\.test/);

  const filtered = await f.req('contacts?segment=comprou_sem_publicar');
  assert.equal(filtered.data.contacts.length, 1);
  assert.equal(filtered.data.contacts[0].email, 'sempub@exemplo.test');

  const searched = await f.req('contacts?q=bia');
  assert.equal(searched.data.contacts.length, 1);
  assert.equal(searched.data.contacts[0].email, 'ativo@exemplo.test');
});

test('envio individual e campanha segmentada usam layout oficial e gravam log no CRM', async (t) => {
  const f = await fixture(t);
  const { sql, nowSec, sentMessages } = f;

  sql.prepare('INSERT INTO purchases(id,access_hash,idempotency_hash,draft_id,plan_id,amount_cents,mode,status,created_at,approved_at,email,grant_source,requested_format) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)')
    .run('p10', 'sec10', 'idem10', 'd10', 'mimo', 1790, 'live', 'pending', nowSec, null, 'um@exemplo.test', 'payment', 'stories');
  sql.prepare('INSERT INTO purchases(id,access_hash,idempotency_hash,draft_id,plan_id,amount_cents,mode,status,created_at,approved_at,email,grant_source,requested_format) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)')
    .run('p11', 'sec11', 'idem11', 'd11', 'historia', 2790, 'live', 'pending', nowSec - 1, null, 'dois@exemplo.test', 'payment', 'livro');

  // Rejeita link externo fora de capimimo.com.br
  const badUrl = await f.req('send-email', {
    method: 'POST',
    body: {
      mode: 'single',
      to: 'um@exemplo.test',
      subject: 'Assunto válido',
      title: 'Título válido',
      message: 'Mensagem válida de teste para envio.',
      url: 'https://externo.evil/'
    }
  });
  assert.equal(badUrl.status, 422);

  // Envio individual válido
  const single = await f.req('send-email', {
    method: 'POST',
    body: {
      mode: 'single',
      to: 'um@exemplo.test',
      recipientName: 'Carlos',
      templateKey: 'recuperar_pedido',
      subject: 'Retome seu álbum no Capimimo',
      title: 'Seu rascunho está salvo.',
      message: 'Você pode finalizar seu pedido com Pix ou cartão em segundos.',
      button: 'Continuar',
      url: 'https://capimimo.com.br/criar'
    }
  });
  assert.equal(single.status, 200);
  assert.equal(single.data.sent, 1);
  assert.equal(sentMessages.length, 1);
  assert.equal(sentMessages[0].from.email, 'avisos@capimimo.com.br');
  assert.match(sentMessages[0].html, /Olá, Carlos!/);
  assert.equal(sentMessages[0].attachments.length, 2);

  // Campanha sem confirmação explícita é rejeitada
  const unconfirmed = await f.req('send-email', {
    method: 'POST',
    body: {
      mode: 'segment',
      segment: 'carrinho_pendente',
      subject: 'Finalize seu presente',
      title: 'Ainda dá tempo',
      message: 'Seu presente aguarda a conclusão do pagamento.',
      confirmBulk: false
    }
  });
  assert.equal(unconfirmed.status, 422);

  // Campanha confirmada envia para todo o segmento
  const bulk = await f.req('send-email', {
    method: 'POST',
    body: {
      mode: 'segment',
      segment: 'carrinho_pendente',
      templateKey: 'recuperar_pedido',
      subject: 'Finalize seu presente',
      title: 'Ainda dá tempo',
      message: 'Seu presente aguarda a conclusão do pagamento.',
      confirmBulk: true
    }
  });
  assert.equal(bulk.status, 200);
  assert.equal(bulk.data.sent, 2);
  assert.equal(sentMessages.length, 3);

  const logs = await f.req('email-log');
  assert.equal(logs.status, 200);
  assert.equal(logs.data.logs.length, 3);
  assert.equal(logs.data.logs[0].status, 'sent');
});

test('painel lê resumo da fila outbox e processa pendentes sob demanda', async (t) => {
  const f = await fixture(t);
  const { sql, env, nowSec, sentMessages } = f;

  const row = {
    id: 'b'.repeat(32),
    email: 'comprador@exemplo.test',
    mode: 'live',
    status: 'approved',
    amount_cents: 2790,
    email_notifications: 1
  };
  sql.prepare('INSERT INTO purchases(id,access_hash,idempotency_hash,draft_id,plan_id,amount_cents,mode,email,status,created_at,approved_at,email_notifications) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)')
    .run(row.id, 'hash', 'idem', 'draft', 'historia', 2790, 'live', row.email, 'approved', nowSec, nowSec, 1);

  await enqueuePurchaseEmail(env, row, nowSec);
  const before = await f.req('email-log');
  assert.equal(before.data.outbox.pending, 1);
  assert.equal(before.data.outbox.sent, 0);

  const drained = await f.req('drain-outbox', { method: 'POST', body: {} });
  assert.equal(drained.status, 200);
  assert.equal(drained.data.sent, 1);
  assert.equal(sentMessages.length, 1);

  const after = await f.req('email-log');
  assert.equal(after.data.outbox.pending, 0);
  assert.equal(after.data.outbox.sent, 1);
});
