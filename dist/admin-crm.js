const SEGMENTS = {
  all: 'Todos os contatos',
  cliente_ativo: 'Cliente ativo',
  comprou_sem_publicar: 'Comprou sem publicar',
  carrinho_pendente: 'Pedido pendente',
  conta_sem_compra: 'Lead sem compra',
  atendimento_aberto: 'Atendimento aberto'
};

const TEMPLATES = {
  boas_vindas: {
    label: 'Boas-vindas',
    subject: 'Seu espaço no Capimimo já está aberto · Monte grátis',
    title: 'Crie seu álbum ou retrospectiva em minutos.',
    message: 'Oi! Passando para lembrar que você pode montar todo o seu Álbum Interativo (Casal, Família ou Amizade) ou Retrospectiva gratuitamente no Capimimo e só concluir o pagamento quando amar o resultado.',
    button: 'Começar meu presente',
    url: 'https://capimimo.com.br/criar',
    note: 'Qualquer dúvida, nossa equipe responde direto pelo chat do site.'
  },
  ajuda_publicar: {
    label: 'Ajuda para publicar',
    subject: 'Seu presente Capimimo já está liberado — falta só publicar',
    title: 'Quer uma mãozinha para publicar seu presente?',
    message: 'Vimos que sua compra já foi aprovada, mas o link definitivo ainda não foi gerado. Volte ao painel de criação no Capimimo para subir suas fotos, revisar a capa 3D e liberar seu link com QR Code na hora.',
    button: 'Concluir meu presente',
    url: 'https://capimimo.com.br/criar',
    note: 'Se trocou de aparelho ou navegador, entre em Minha conta com este mesmo e-mail.'
  },
  recuperar_pedido: {
    label: 'Recuperar pedido',
    subject: 'Seu rascunho no Capimimo está esperando por você',
    title: 'Retome seu presente de onde parou.',
    message: 'Seu pagamento anterior ficou pendente e ainda dá tempo de finalizar com Pix na hora ou cartão para liberar seu link exclusivo, QR Code e cópia offline sem perder o que você já montou.',
    button: 'Finalizar agora',
    url: 'https://capimimo.com.br/#planos',
    note: 'Pagamento único, sem assinatura, com garantia legal de 7 dias.'
  },
  campanha_data: {
    label: 'Campanha / Datas',
    subject: 'Surpreenda hoje com um álbum de 24 páginas animadas',
    title: 'Tem datas que merecem muito mais que uma mensagem rápida.',
    message: 'Agora o Capimimo conta com Álbum de Casal, Álbum de Família, Álbum de Amizade e Retrospectiva animada com música, voz gravada, raspadinha dourada e entrega imediata por link e QR Code.',
    button: 'Ver novidades no Capimimo',
    url: 'https://capimimo.com.br/',
    note: 'Monte grátis quantas prévias quiser e pague apenas ao publicar.'
  },
  pos_venda: {
    label: 'Pós-venda & Indicação',
    subject: 'Como foi a reação com o presente? · Capimimo',
    title: 'Esperamos que o seu presente tenha rendido bons sorrisos.',
    message: 'Seu link e QR Code continuam ativos por 12 meses caso queira atualizar fotos ou editar a carta. Também é possível baixar uma cópia HTML offline independente para guardar para sempre.',
    button: 'Abrir o Capimimo',
    url: 'https://capimimo.com.br/',
    note: 'Precisa de ajuda com edições ou convidados? Fale com nosso atendimento no site.'
  },
  custom: {
    label: 'Personalizado',
    subject: 'Um recado da equipe Capimimo',
    title: 'Olá! Temos uma novidade para você.',
    message: 'Escreva aqui sua mensagem personalizada com carinho e clareza para o cliente ou para o segmento selecionado.',
    button: 'Abrir o Capimimo',
    url: 'https://capimimo.com.br/',
    note: 'Enviado pela equipe Capimimo. Para ajuda, acesse o atendimento no site.'
  }
};

const money = (cents) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format((cents || 0) / 100);
const fmtDate = (sec) => sec ? new Date(sec * 1000).toLocaleString('pt-BR') : '—';
const csvCell = (val) => {
  const s = String(val ?? '').replace(/\r?\n/g, ' ');
  const safe = /^[=+\-@]/.test(s) ? "'" + s : s;
  return '"' + safe.replaceAll('"', '""') + '"';
};

export function initAdminCrm({ container, api }) {
  const crmSection = document.createElement('section');
  crmSection.className = 'admin-crm';
  crmSection.id = 'admin-crm';
  crmSection.innerHTML = `
    <div class="sales-heading">
      <div>
        <p class="sales-kicker">RELACIONAMENTO</p>
        <h2>CRM · Contatos e Segmentos</h2>
      </div>
      <div class="crm-heading-actions">
        <button type="button" class="crm-refresh quiet">Atualizar CRM</button>
        <button type="button" class="crm-export-csv quiet">Exportar CSV</button>
      </div>
    </div>
    <p>Base unificada de compradores reais, contas verificadas, pedidos pendentes e chamados de atendimento.</p>
    <div class="crm-kpi-grid" aria-label="Resumo do CRM"></div>
    <div class="crm-controls">
      <label>Buscar e-mail ou nome
        <input type="search" class="crm-search" placeholder="Ex.: maria@..." maxlength="120">
      </label>
      <label>Segmento
        <select class="crm-segment-filter">
          <option value="all">Todos os contatos</option>
          <option value="atendimento_aberto">Atendimento aberto</option>
          <option value="comprou_sem_publicar">Comprou sem publicar</option>
          <option value="cliente_ativo">Cliente ativo (publicou)</option>
          <option value="carrinho_pendente">Pedido pendente</option>
          <option value="conta_sem_compra">Lead sem compra</option>
        </select>
      </label>
    </div>
    <p class="crm-status" role="status" aria-live="polite"></p>
    <div class="crm-contact-list" aria-label="Contatos do CRM"></div>
  `;

  const emailSection = document.createElement('section');
  emailSection.className = 'admin-email-studio';
  emailSection.id = 'admin-email-studio';
  emailSection.innerHTML = `
    <div class="sales-heading">
      <div>
        <p class="sales-kicker">COMUNICAÇÃO OFICIAL</p>
        <h2>Central de E-mails Capimimo</h2>
      </div>
      <span class="crm-env-pill" role="status">Verificando remetente…</span>
    </div>
    <p>Envie mensagens individuais (1:1) ou campanhas segmentadas usando o layout oficial do Capimimo (<code>avisos@capimimo.com.br</code>).</p>

    <div class="crm-email-grid">
      <form class="crm-composer" novalidate>
        <div class="crm-mode-tabs" role="tablist" aria-label="Modo de envio">
          <button type="button" class="crm-mode-tab is-active" data-send-mode="single" aria-selected="true">Individual (1:1)</button>
          <button type="button" class="crm-mode-tab" data-send-mode="segment" aria-selected="false">Campanha por segmento</button>
        </div>

        <div class="crm-single-target">
          <label>E-mail do destinatário
            <input type="email" class="crm-to" placeholder="cliente@exemplo.com" maxlength="254" required>
          </label>
          <label>Nome do destinatário (opcional)
            <input type="text" class="crm-recipient-name" placeholder="Ex.: Bia" maxlength="80">
          </label>
        </div>

        <div class="crm-segment-target" hidden>
          <label>Segmento de destino (até 50 por disparo)
            <select class="crm-send-segment">
              <option value="comprou_sem_publicar">Comprou sem publicar</option>
              <option value="carrinho_pendente">Pedido pendente</option>
              <option value="cliente_ativo">Clientes ativos</option>
              <option value="conta_sem_compra">Leads sem compra</option>
              <option value="atendimento_aberto">Atendimento aberto</option>
              <option value="all">Toda a base</option>
            </select>
          </label>
          <p class="crm-target-count" aria-live="polite"></p>
          <label class="crm-confirm-row">
            <input type="checkbox" class="crm-bulk-confirm">
            <span>Confirmo que desejo enviar este e-mail para todos os contatos filtrados neste segmento.</span>
          </label>
        </div>

        <div class="crm-templates-box">
          <span class="crm-field-label">Modelos prontos</span>
          <div class="crm-template-chips"></div>
        </div>

        <label>Assunto do e-mail
          <input type="text" class="crm-subject" maxlength="140" required>
        </label>
        <label>Título em destaque
          <input type="text" class="crm-title" maxlength="140" required>
        </label>
        <label>Mensagem
          <textarea class="crm-message" rows="5" maxlength="2000" required></textarea>
        </label>
        <div class="crm-two-inputs">
          <label>Texto do botão
            <input type="text" class="crm-button-text" maxlength="60">
          </label>
          <label>Link do botão (capimimo.com.br)
            <select class="crm-button-url">
              <option value="https://capimimo.com.br/">Página inicial</option>
              <option value="https://capimimo.com.br/criar">Abrir estúdio (/criar)</option>
              <option value="https://capimimo.com.br/#planos">Planos e preços</option>
              <option value="https://capimimo.com.br/#ajuda">Atendimento no site</option>
            </select>
          </label>
        </div>
        <label>Nota de rodapé (opcional)
          <input type="text" class="crm-note" maxlength="300">
        </label>

        <div class="crm-send-actions">
          <button type="submit" class="primary crm-send-btn">Enviar e-mail agora</button>
          <button type="button" class="quiet crm-test-self-btn">Enviar teste para mim</button>
        </div>
        <p class="crm-send-status" role="status" aria-live="polite"></p>
      </form>

      <div class="crm-side-col">
        <div class="crm-preview-shell" aria-label="Prévia visual do e-mail">
          <div class="crm-preview-top">
            <img src="/assets/favicon.webp" width="32" height="32" alt="">
            <strong>capimimo<span>.</span></strong>
          </div>
          <div class="crm-preview-body">
            <p class="crm-preview-eyebrow">UM MIMO. MIL SENTIMENTOS.</p>
            <h3 class="crm-preview-title"></h3>
            <p class="crm-preview-greeting"></p>
            <p class="crm-preview-message"></p>
            <span class="crm-preview-cta"></span>
            <p class="crm-preview-note"></p>
          </div>
          <div class="crm-preview-foot">Fale com o atendimento em capimimo.com.br</div>
        </div>

        <div class="crm-outbox-bar">
          <div>
            <strong>Fila automática de compras</strong>
            <p class="crm-outbox-summary">Carregando fila…</p>
          </div>
          <button type="button" class="quiet crm-drain-btn">Processar fila agora</button>
        </div>

        <div class="crm-history-panel">
          <h3>Últimos envios do CRM</h3>
          <div class="crm-log-list"></div>
        </div>
      </div>
    </div>
  `;

  container.append(crmSection, emailSection);

  const $ = (sel) => (crmSection.querySelector(sel) || emailSection.querySelector(sel));
  let contactsCache = [];
  let countsCache = {};
  let emailConfigured = false;
  let sendMode = 'single';
  let activeTemplate = 'boas_vindas';
  let version = 0;

  function metricCard(label, value) {
    const div = document.createElement('div');
    const sp = document.createElement('span');
    const st = document.createElement('strong');
    sp.textContent = label;
    st.textContent = String(value ?? 0);
    div.append(sp, st);
    return div;
  }

  function applyTemplate(key) {
    const tpl = TEMPLATES[key] || TEMPLATES.custom;
    activeTemplate = key;
    $('.crm-subject').value = tpl.subject;
    $('.crm-title').value = tpl.title;
    $('.crm-message').value = tpl.message;
    $('.crm-button-text').value = tpl.button;
    $('.crm-button-url').value = tpl.url;
    $('.crm-note').value = tpl.note;
    emailSection.querySelectorAll('.crm-tpl-chip').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.tplKey === key);
    });
    updatePreview();
  }

  function updatePreview() {
    const name = $('.crm-recipient-name').value.trim();
    $('.crm-preview-title').textContent = $('.crm-title').value.trim() || 'Título do e-mail';
    $('.crm-preview-greeting').textContent = name ? `Olá, ${name}!` : 'Olá!';
    $('.crm-preview-message').textContent = $('.crm-message').value.trim() || 'Escreva sua mensagem ao lado.';
    $('.crm-preview-cta').textContent = $('.crm-button-text').value.trim() || 'Abrir o Capimimo';
    $('.crm-preview-note').textContent = $('.crm-note').value.trim() || 'Enviado pela equipe Capimimo.';
  }

  function updateTargetCount() {
    const seg = $('.crm-send-segment').value;
    const count = Number(countsCache[seg] || 0);
    const capped = Math.min(50, count);
    $('.crm-target-count').textContent = count > 50
      ? `${count} contatos no segmento (serão enviados os 50 mais recentes nesta etapa).`
      : `${capped} contato(s) receberão este envio.`;
  }

  function setSendMode(next) {
    sendMode = next === 'segment' ? 'segment' : 'single';
    emailSection.querySelectorAll('.crm-mode-tab').forEach((b) => {
      const on = b.dataset.sendMode === sendMode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });
    $('.crm-single-target').hidden = sendMode !== 'single';
    $('.crm-segment-target').hidden = sendMode !== 'segment';
    updateTargetCount();
  }

  // Render template buttons
  const chipsWrap = $('.crm-template-chips');
  Object.entries(TEMPLATES).forEach(([key, tpl]) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quiet crm-tpl-chip';
    btn.dataset.tplKey = key;
    btn.textContent = tpl.label;
    btn.addEventListener('click', () => applyTemplate(key));
    chipsWrap.append(btn);
  });

  function renderContacts(list) {
    const mount = $('.crm-contact-list');
    mount.replaceChildren();
    if (!list.length) {
      const p = document.createElement('p');
      p.textContent = 'Nenhum contato encontrado para este filtro.';
      mount.append(p);
      return;
    }
    for (const c of list) {
      const card = document.createElement('article');
      card.className = 'crm-contact-card';
      const head = document.createElement('div');
      head.className = 'crm-contact-head';
      const title = document.createElement('strong');
      title.textContent = c.email;
      const badge = document.createElement('span');
      badge.className = `crm-seg-badge seg-${c.segment}`;
      badge.textContent = SEGMENTS[c.segment] || c.segment;
      head.append(title, badge);

      const meta = document.createElement('p');
      const parts = [
        c.verified ? 'Conta verificada' : 'E-mail de checkout',
        `${c.approvedCount} compra(s) (${money(c.totalSpentCents)})`,
        `${c.publishedCount} publicado(s)`
      ];
      if (c.pendingCount) parts.push(`${c.pendingCount} pendente(s)`);
      if (c.openSupportCount) parts.push(`${c.openSupportCount} chamado(s) aberto(s)`);
      if (c.emailsSentCount) parts.push(`${c.emailsSentCount} e-mail(s) enviado(s)`);
      meta.textContent = parts.join(' · ');

      const actions = document.createElement('div');
      actions.className = 'crm-contact-actions';
      const emailBtn = document.createElement('button');
      emailBtn.type = 'button';
      emailBtn.className = 'quiet';
      emailBtn.textContent = 'Enviar e-mail';
      emailBtn.addEventListener('click', () => {
        const suggestedTpl = c.segment === 'comprou_sem_publicar'
          ? 'ajuda_publicar'
          : c.segment === 'carrinho_pendente'
            ? 'recuperar_pedido'
            : c.segment === 'cliente_ativo'
              ? 'pos_venda'
              : 'boas_vindas';
        prefillEmail({
          to: c.email,
          recipientName: c.lastRecipientName || '',
          templateKey: suggestedTpl
        });
      });
      actions.append(emailBtn);
      card.append(head, meta, actions);
      mount.append(card);
    }
  }

  function renderLogs(data) {
    const out = data.outbox || { pending: 0, sent: 0, failed: 0 };
    $('.crm-outbox-summary').textContent = `${out.pending} pendente(s) · ${out.sent} enviado(s) · ${out.failed} com erro`;
    const logMount = $('.crm-log-list');
    logMount.replaceChildren();
    const logs = data.logs || [];
    if (!logs.length) {
      const p = document.createElement('p');
      p.textContent = 'Ainda não há disparos manuais registrados.';
      logMount.append(p);
      return;
    }
    for (const item of logs.slice(0, 12)) {
      const row = document.createElement('div');
      row.className = 'crm-log-row';
      const left = document.createElement('div');
      const subj = document.createElement('strong');
      subj.textContent = item.recipientEmail;
      const sub = document.createElement('small');
      sub.textContent = `${item.subject} · ${fmtDate(item.createdAt)}`;
      left.append(subj, sub);
      const st = document.createElement('span');
      st.className = `crm-log-badge is-${item.status}`;
      st.textContent = item.status === 'sent' ? 'Enviado' : 'Falhou';
      row.append(left, st);
      logMount.append(row);
    }
  }

  async function loadContacts() {
    const own = version;
    const seg = $('.crm-segment-filter').value;
    const q = $('.crm-search').value.trim();
    $('.crm-status').textContent = 'Carregando contatos…';
    const data = await api(`crm/contacts?segment=${encodeURIComponent(seg)}&q=${encodeURIComponent(q)}`);
    if (own !== version) return;
    contactsCache = data.contacts || [];
    countsCache = data.counts || {};
    emailConfigured = Boolean(data.emailConfigured);

    const kpi = $('.crm-kpi-grid');
    kpi.replaceChildren(
      metricCard('Contatos', countsCache.all || 0),
      metricCard('Clientes ativos', countsCache.cliente_ativo || 0),
      metricCard('Sem publicar', countsCache.comprou_sem_publicar || 0),
      metricCard('Pendentes', countsCache.carrinho_pendente || 0),
      metricCard('Atend. aberto', countsCache.atendimento_aberto || 0)
    );

    const pill = $('.crm-env-pill');
    pill.textContent = emailConfigured ? 'Remetente ativo · avisos@capimimo.com.br' : 'E-mail não vinculado neste servidor';
    pill.classList.toggle('is-ready', emailConfigured);

    renderContacts(contactsCache);
    updateTargetCount();
    $('.crm-status').textContent = `${data.total || 0} contato(s) encontrado(s).`;
  }

  async function loadLogs() {
    const own = version;
    const data = await api('crm/email-log');
    if (own !== version) return;
    renderLogs(data);
  }

  async function load() {
    const own = ++version;
    try {
      await Promise.all([loadContacts(), loadLogs()]);
    } catch (error) {
      if (own === version) $('.crm-status').textContent = error.message || 'Não foi possível carregar o CRM.';
    }
  }

  function clear() {
    version++;
    contactsCache = [];
    countsCache = {};
    $('.crm-contact-list').replaceChildren();
    $('.crm-kpi-grid').replaceChildren();
    $('.crm-log-list').replaceChildren();
    $('.crm-status').textContent = '';
    $('.crm-send-status').textContent = '';
  }

  function prefillEmail({ to = '', recipientName = '', templateKey = 'custom', segment = '' } = {}) {
    if (segment) {
      setSendMode('segment');
      $('.crm-send-segment').value = segment;
      updateTargetCount();
    } else {
      setSendMode('single');
      $('.crm-to').value = to;
      $('.crm-recipient-name').value = recipientName;
    }
    applyTemplate(templateKey);
    emailSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Wire CRM controls
  $('.crm-refresh').addEventListener('click', () => load());
  $('.crm-segment-filter').addEventListener('change', () => loadContacts().catch((e) => { $('.crm-status').textContent = e.message; }));
  let searchTimer = null;
  $('.crm-search').addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      loadContacts().catch((e) => { $('.crm-status').textContent = e.message; });
    }, 220);
  });

  $('.crm-export-csv').addEventListener('click', () => {
    const header = ['email', 'segmento', 'verificado', 'compras_aprovadas', 'publicados', 'pendentes', 'total_brl', 'emails_enviados'];
    const rows = contactsCache.map((c) => [
      csvCell(c.email),
      csvCell(SEGMENTS[c.segment] || c.segment),
      csvCell(c.verified ? 'sim' : 'nao'),
      csvCell(c.approvedCount),
      csvCell(c.publishedCount),
      csvCell(c.pendingCount),
      csvCell((c.totalSpentCents / 100).toFixed(2)),
      csvCell(c.emailsSentCount)
    ].join(','));
    const csv = '\uFEFF' + [header.join(','), ...rows].join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'capimimo-crm-contatos.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  // Wire Email Studio controls
  emailSection.querySelectorAll('.crm-mode-tab').forEach((b) => {
    b.addEventListener('click', () => setSendMode(b.dataset.sendMode));
  });
  $('.crm-send-segment').addEventListener('change', updateTargetCount);
  ['.crm-recipient-name', '.crm-title', '.crm-message', '.crm-button-text', '.crm-note'].forEach((sel) => {
    $(sel).addEventListener('input', updatePreview);
  });

  $('.crm-test-self-btn').addEventListener('click', async () => {
    const btn = $('.crm-test-self-btn');
    const status = $('.crm-send-status');
    btn.disabled = true;
    status.textContent = 'Enviando e-mail de teste administrativo…';
    try {
      const res = await api('email-test', {});
      status.textContent = res.ok ? 'E-mail de teste enviado para sua caixa administrativa.' : 'O provedor não confirmou o envio de teste.';
    } catch (error) {
      status.textContent = error.message || 'Não foi possível enviar o teste.';
    } finally {
      btn.disabled = false;
    }
  });

  $('.crm-drain-btn').addEventListener('click', async () => {
    const btn = $('.crm-drain-btn');
    const status = $('.crm-send-status');
    btn.disabled = true;
    status.textContent = 'Processando fila de confirmações…';
    try {
      const res = await api('crm/drain-outbox', {});
      status.textContent = `Fila processada: ${res.sent || 0} enviado(s), ${res.failed || 0} falha(s).`;
      await loadLogs();
    } catch (error) {
      status.textContent = error.message || 'Não foi possível processar a fila.';
    } finally {
      btn.disabled = false;
    }
  });

  $('.crm-composer').addEventListener('submit', async (event) => {
    event.preventDefault();
    const btn = $('.crm-send-btn');
    const status = $('.crm-send-status');
    const payload = {
      mode: sendMode,
      templateKey: activeTemplate,
      subject: $('.crm-subject').value.trim(),
      title: $('.crm-title').value.trim(),
      message: $('.crm-message').value.trim(),
      button: $('.crm-button-text').value.trim(),
      url: $('.crm-button-url').value,
      note: $('.crm-note').value.trim()
    };
    if (sendMode === 'single') {
      payload.to = $('.crm-to').value.trim();
      payload.recipientName = $('.crm-recipient-name').value.trim();
    } else {
      payload.segment = $('.crm-send-segment').value;
      payload.confirmBulk = $('.crm-bulk-confirm').checked;
    }

    btn.disabled = true;
    status.textContent = 'Enviando e-mail pelo Capimimo…';
    try {
      const res = await api('crm/send-email', payload);
      status.textContent = `Disparo concluído: ${res.sent} enviado(s)${res.failed ? `, ${res.failed} falha(s)` : ''}.`;
      $('.crm-bulk-confirm').checked = false;
      await Promise.all([loadLogs(), loadContacts()]);
    } catch (error) {
      status.textContent = error.message || 'Não foi possível concluir o envio.';
    } finally {
      btn.disabled = false;
    }
  });

  applyTemplate('boas_vindas');

  return { load, clear, prefillEmail };
}
