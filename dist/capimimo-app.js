/* Capimimo Redesign Controller: Homepage Explorer, Guided Builder & Backend Integrations */
import { BOOK_MODES, BOOK_SPREADS, COVER_THEMES, COVER_FRAMES, COVER_FONTS, computeMoonPhase, mountCapimimoBook } from './capimimo-book-engine.js';
import { RETRO_SCREENS, mountCapimimoRetrospectiva } from './capimimo-retrospectiva.js';
import { plans } from './commerce.js';
import { initBillingClient } from './billing-client.js';
import { initBillingCheckout } from './billing-ui.js';
import { initCustomerAccount } from './customer-account.js';
import { initCloudDelivery } from './cloud-delivery.js';
import { initDigitalExport } from './digital-export.js';
import { initHelpChat } from './help-chat.js';
import { initWritingAssistant } from './writing-assistant.js';
import { compressPhoto, compressAudio, mediaSize } from './media-compression.js';

const DRAFT_KEY = 'capimimo-redesign-draft-v1';

const HERO_MODES = {
  'album-casal': {
    productMode: 'album-casal',
    mode: 'casal',
    format: 'livro',
    planId: 'historia',
    lead: 'Um álbum ilustrado com 24 páginas animadas para o casal: mapa do céu, cabine de fotos, raspadinha dourada, carta lacrada, mini-games e contrato assinável.',
    cta: 'Criar Álbum de Casal →',
    demoCta: 'Folhear Álbum de Casal ao vivo',
    sampleTitle: 'Caio & Bia',
    samplePhoto: '/assets/photo-young-couple-park.webp',
    sampleSub: '24 páginas animadas · R$ 27,90'
  },
  'album-familia': {
    productMode: 'album-familia',
    mode: 'familia',
    format: 'livro',
    planId: 'historia',
    lead: 'Reúna pais, avós, filhos e histórias de mesa cheia em um álbum interativo de 24 páginas com pote da gratidão, caixinha de música e cápsula do tempo.',
    cta: 'Criar Álbum de Família →',
    demoCta: 'Folhear Álbum de Família ao vivo',
    sampleTitle: 'Família Almeida',
    samplePhoto: '/assets/photo-family.webp',
    sampleSub: '24 páginas animadas · R$ 27,90'
  },
  'album-amizade': {
    productMode: 'album-amizade',
    mode: 'amizade',
    format: 'livro',
    planId: 'historia',
    lead: 'Transforme fotos tremidas, piadas internas e viagens com seu melhor amigo ou grupo em um álbum animado cheio de desafios, vales e pacto oficial.',
    cta: 'Criar Álbum de Amizade →',
    demoCta: 'Folhear Álbum de Amizade ao vivo',
    sampleTitle: 'Léo & Pri',
    samplePhoto: '/assets/photo-friends.webp',
    sampleSub: '24 páginas animadas · R$ 27,90'
  },
  'retrospectiva': {
    productMode: 'retrospectiva',
    mode: 'casal',
    format: 'stories',
    planId: 'mimo',
    lead: 'Uma retrospectiva estilo Stories com 14 telas animadas, música tocando, quiz de abertura, roleta de planos, painel de embarque e cartão pronto para postar.',
    cta: 'Criar Retrospectiva →',
    demoCta: 'Assistir Retrospectiva ao vivo',
    sampleTitle: 'Retrospectiva 2026',
    samplePhoto: '/assets/photo-young-couple-sea.webp',
    sampleSub: '14 telas animadas · R$ 17,90'
  }
};

function defaultState() {
  return {
    draftId: crypto.randomUUID(),
    purchaseId: '',
    checkoutPlan: 'historia',
    checkoutFormat: 'livro',
    productMode: 'album-casal',
    mode: 'casal',
    relationship: 'casal',
    format: 'livro',
    sender: '',
    recipient: '',
    coverTitle: '',
    specialDate: '2023-06-14',
    city: 'Florianópolis, Brasil',
    coverTheme: 'cereja',
    coverFrame: 'arch',
    coverFont: 'serif',
    photos: [],
    letter: '',
    message: '',
    audioName: '',
    audioUrl: '',
    audioKind: 'music',
    guests: []
  };
}

let state = loadDraft();
let activeHeroMode = 'album-casal';
let activeExplorerTab = 'album';
let audioState = null; // { blob, name }

function loadDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && parsed.draftId) {
        return { ...defaultState(), ...parsed };
      }
    }
  } catch {}
  return defaultState();
}

function saveDraft() {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify({ ...state, audioUrl: state.audioUrl?.startsWith('data:') ? '' : state.audioUrl }));
  } catch {}
}

function toast(msg) {
  const existing = document.querySelector('.cm-toast');
  if (existing) existing.remove();
  const t = document.createElement('div');
  t.className = 'cm-toast';
  t.setAttribute('role', 'status');
  t.textContent = msg;
  document.body.append(t);
  setTimeout(() => t.remove(), 3200);
}

// Preserve UTM parameters on internal anchor navigation
function preserveUtmAnchors() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const hash = a.getAttribute('href');
    if (hash === '#ajuda') return;
    const target = document.querySelector(hash);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      history.replaceState(null, '', location.pathname + location.search + hash);
    }
  });
}

function getHeroNames() {
  const from = (document.getElementById('hero-name-from')?.value || '').trim();
  const to = (document.getElementById('hero-name-to')?.value || '').trim();
  return { from, to };
}

function updateStickyCta() {
  const stickyBar = document.getElementById('sticky-cta');
  if (!stickyBar) return;
  const modalOpen = Boolean(document.querySelector('.cm-builder-modal, .cm-demo-modal'));
  stickyBar.hidden = modalOpen || window.scrollY <= 520;
  document.body.classList.toggle('cm-has-sticky-cta', !stickyBar.hidden);
}

function renderHeroShowcase() {
  const info = HERO_MODES[activeHeroMode];
  const { from, to } = getHeroNames();
  const displayTitle = from && to ? `${from} & ${to}` : to ? `Para ${to}` : from ? `De ${from}` : info.sampleTitle;

  document.getElementById('hero-lead').textContent = info.lead;
  document.getElementById('hero-create-btn').textContent = info.cta;
  document.getElementById('hero-demo-btn').textContent = info.demoCta;

  document.querySelectorAll('[data-hero-mode]').forEach((btn) => {
    const on = btn.dataset.heroMode === activeHeroMode;
    btn.classList.toggle('is-active', on);
    btn.setAttribute('aria-selected', String(on));
  });

  const demoCustom = (from || to) ? {
    mode: info.mode,
    relationship: info.mode,
    sender: from || (info.mode === 'casal' ? 'Caio' : info.mode === 'familia' ? 'Matheus' : 'Léo'),
    recipient: to || (info.mode === 'casal' ? 'Bia' : info.mode === 'familia' ? 'Família Almeida' : 'Pri'),
    specialDate: state.specialDate || '2023-06-14',
    city: state.city || 'Florianópolis, Brasil',
    coverTitle: displayTitle
  } : null;

  const box = document.getElementById('hero-showcase');
  box.replaceChildren();
  if (activeHeroMode === 'retrospectiva') {
    const phone = document.createElement('div');
    phone.className = 'cm-hero-phone-mockup';
    phone.innerHTML = `<span class="cb-cover-kicker">RETROSPECTIVA · CAPIMIMO</span><img src="${info.samplePhoto}" alt="Exemplo ilustrativo de Retrospectiva"><div><h3 style="margin:0;font-family:var(--cm-serif)">${escapeHtml(displayTitle)}</h3><p style="margin:4px 0 0;font-size:12.5px;opacity:.8">Toque para assistir as 14 telas</p></div>`;
    phone.addEventListener('click', () => openLiveDemo('retrospectiva', info.mode, 1, demoCustom));
    box.append(phone);
  } else {
    const book = document.createElement('div');
    book.className = 'cm-hero-book-mockup';
    book.innerHTML = `<span class="cb-cover-kicker">${BOOK_MODES[info.mode].kicker}</span><div class="cm-mockup-win"><img src="${info.samplePhoto}" alt="Exemplo ilustrativo de ${BOOK_MODES[info.mode].label}"></div><h3>${escapeHtml(displayTitle)}</h3><span style="font-size:11px;font-weight:800;color:#f3c46b">TOQUE PARA FOLHEAR</span>`;
    book.addEventListener('click', () => openLiveDemo('album', info.mode, 1, demoCustom));
    box.append(book);
  }
  const sub = document.createElement('p');
  sub.style.cssText = 'margin:0;font-size:13px;font-weight:800;color:#fde7ad';
  sub.textContent = info.sampleSub;
  box.append(sub);
}

function renderExplorer() {
  const grid = document.getElementById('explorer-grid');
  grid.replaceChildren();
  document.querySelectorAll('[data-exp-tab]').forEach((b) => {
    const on = b.dataset.expTab === activeExplorerTab;
    b.classList.toggle('primary', on);
  });

  if (activeExplorerTab === 'album') {
    BOOK_SPREADS.forEach((sp) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'cm-spread-card';
      card.innerHTML = `<div><span class="cm-spread-roman">${sp.roman} · Págs. ${sp.pages}</span><h3 style="margin-top:8px">${sp.title}</h3><p style="margin-top:4px">${sp.desc}</p></div><span style="font-size:12px;font-weight:800;color:var(--cm-cherry)">Testar ao vivo →</span>`;
      card.addEventListener('click', () => {
        const m = HERO_MODES[activeHeroMode]?.mode || 'casal';
        openLiveDemo('album', m, sp.id);
      });
      grid.append(card);
    });
  } else {
    RETRO_SCREENS.forEach((title, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'cm-spread-card';
      card.innerHTML = `<div><span class="cm-spread-roman">Tela ${idx + 1}/14</span><h3 style="margin-top:8px">${title}</h3></div><span style="font-size:12px;font-weight:800;color:var(--cm-cherry)">Assistir →</span>`;
      card.addEventListener('click', () => openLiveDemo('retrospectiva', HERO_MODES[activeHeroMode]?.mode || 'casal'));
      grid.append(card);
    });
  }
}

function renderPricing() {
  const grid = document.getElementById('pricing-grid');
  grid.replaceChildren();
  plans.forEach((plan) => {
    const art = document.createElement('article');
    art.className = 'cm-plan-card' + (plan.id === 'historia' ? ' is-featured' : '');
    const badge = plan.id === 'historia' ? '<span class="cm-plan-badge">Mais escolhido</span>' : '<span class="cm-plan-badge" style="background:var(--cm-linen);color:var(--cm-muted)">Pagamento único</span>';
    art.innerHTML = `<div>${badge}<h3>${plan.name}</h3><p style="margin:0;color:var(--cm-muted);font-size:14px">${plan.description}</p><p class="cm-plan-price">R$ ${plan.price} <span>pagamento único</span></p><ul class="cm-plan-list">${plan.items.map((i) => `<li>${i}</li>`).join('')}</ul></div><button type="button" class="cm-btn ${plan.id === 'historia' ? 'primary' : ''}" data-plan-start="${plan.id}">Criar com este plano →</button>`;
    art.querySelector('[data-plan-start]').addEventListener('click', () => {
      const modeTarget = plan.id === 'mimo' ? 'retrospectiva' : 'album-casal';
      openBuilder(modeTarget, plan.id);
    });
    grid.append(art);
  });
}

function openLiveDemo(kind, modeKey = 'casal', startSpread = 1, customData = null) {
  const existing = document.querySelector('.cm-demo-modal');
  if (existing) existing.remove();
  const modal = document.createElement('div');
  modal.className = 'cm-demo-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-label', 'Prévia interativa do presente');
  document.body.append(modal);
  document.body.style.overflow = 'hidden';
  updateStickyCta();

  const payload = customData || {
    mode: modeKey,
    relationship: modeKey,
    sender: modeKey === 'casal' ? 'Caio' : modeKey === 'familia' ? 'Matheus' : 'Léo',
    recipient: modeKey === 'casal' ? 'Bia' : modeKey === 'familia' ? 'Família Almeida' : 'Pri',
    specialDate: modeKey === 'casal' ? '2023-06-14' : modeKey === 'familia' ? '1998-05-10' : '2019-03-22',
    city: modeKey === 'casal' ? 'Florianópolis, Brasil' : modeKey === 'familia' ? 'Curitiba, Brasil' : 'Belo Horizonte, Brasil',
    coverTitle: modeKey === 'casal' ? 'Caio & Bia' : modeKey === 'familia' ? 'Família Almeida' : 'Léo & Pri'
  };

  let instance = null;
  const close = () => {
    instance?.destroy?.();
    modal.remove();
    document.body.style.overflow = '';
    updateStickyCta();
  };

  if (kind === 'retrospectiva') {
    instance = mountCapimimoRetrospectiva(modal, payload, { onClose: close });
  } else {
    instance = mountCapimimoBook(modal, payload, {
      startAt: startSpread > 1 ? 'spread' : 'intro',
      startSpread,
      onClose: close
    });
  }
}

// Backend Billing, Account, Delivery, AI & Writing Setup
const orderDialog = document.querySelector('.order-dialog');
let cloudDelivery = null;
let writingAssistant = null;
let builderModal = null;
let builderStep = 1;

const billing = initBillingClient({
  getState: () => ({
    draftId: state.draftId,
    format: state.format,
    purchaseId: state.purchaseId,
    checkoutPlan: state.checkoutPlan,
    checkoutFormat: state.checkoutFormat
  }),
  beforeCheckout: async () => { saveDraft(); }
});

const account = initCustomerAccount({
  billing,
  toast,
  onOpenOrder: async (record) => {
    const ok = await cloudDelivery?.openOrder(record);
    if (ok) openBuilder(state.productMode, record.planId, 7);
    return ok;
  }
});

initHelpChat({ account });

const paymentUI = initBillingCheckout({
  billing,
  dialog: orderDialog,
  plans,
  getState: () => ({
    draftId: state.draftId,
    format: state.format,
    purchaseId: state.purchaseId,
    checkoutPlan: state.checkoutPlan,
    checkoutFormat: state.checkoutFormat,
    recipient: state.recipient,
    planId: state.checkoutPlan,
    pages: state.photos
  }),
  onApproved: (plan, record) => {
    state.purchaseId = record?.id || state.purchaseId;
    state.checkoutPlan = plan.id;
    state.format = plan.format || state.format;
    saveDraft();
    toast('Compra confirmada! Agora publique o link ou baixe sua cópia.');
    openBuilder(state.productMode, plan.id, 7);
  }
});

orderDialog.querySelector('.order-close').addEventListener('click', () => orderDialog.close());
orderDialog.querySelector('.order-test').addEventListener('click', () => {
  orderDialog.close();
  openBuilder(state.productMode, state.checkoutPlan, 7);
});

document.addEventListener('billing:required', (ev) => openOrderModal(ev.detail?.planId || state.checkoutPlan, ev.detail?.message || ''));
document.addEventListener('billing:resume', (ev) => {
  openOrderModal(ev.detail.planId);
  paymentUI.resume(ev.detail);
});

function openOrderModal(planId, message = '') {
  const plan = plans.find((p) => p.id === planId) || plans[1];
  state.checkoutPlan = plan.id;
  state.checkoutFormat = state.format;
  const ctx = orderDialog.querySelector('.order-context-message');
  ctx.textContent = message;
  ctx.hidden = !message;
  const sum = orderDialog.querySelector('.order-summary');
  sum.innerHTML = `<p style="font-weight:800;font-size:17px;margin:8px 0 4px">${plan.name} — R$ ${plan.price} (pagamento único)</p><p style="margin:0;font-size:13px;color:var(--cm-muted)">Produto 100% digital · link válido por 12 meses + cópia offline.</p>`;
  if (!orderDialog.open) orderDialog.showModal();
  paymentUI.show(plan);
}

// Conversational Guided Builder (7 fast steps)
function openBuilder(modeChoice = null, planId = null, startStep = null) {
  let targetStep = Number.isInteger(startStep) ? startStep : 1;
  if (modeChoice && HERO_MODES[modeChoice]) {
    const info = HERO_MODES[modeChoice];
    state.productMode = info.productMode;
    state.mode = info.mode;
    state.relationship = info.mode;
    state.format = info.format;
    state.checkoutPlan = planId || info.planId;
    state.checkoutFormat = info.format;
    const { from, to } = getHeroNames();
    if (from) state.sender = from;
    if (to) state.recipient = to;
    if (from && to) state.coverTitle = `${from} & ${to}`;
    if (!Number.isInteger(startStep)) {
      targetStep = (from && to) ? 3 : 2;
    }
  } else if (planId) {
    state.checkoutPlan = planId;
  }
  saveDraft();

  if (builderModal) builderModal.remove();
  builderStep = Math.max(1, Math.min(7, targetStep));
  builderModal = document.createElement('div');
  builderModal.className = 'cm-builder-modal';
  builderModal.setAttribute('role', 'dialog');
  builderModal.setAttribute('aria-label', 'Guia de criação Capimimo');
  document.body.append(builderModal);
  document.body.style.overflow = 'hidden';
  updateStickyCta();
  renderBuilder();
}

function closeBuilder() {
  builderModal?.remove();
  builderModal = null;
  document.body.style.overflow = '';
  updateStickyCta();
}

function renderBuilder() {
  if (!builderModal) return;
  const narrations = [
    'Oi! Vamos montar seu presente juntos. Primeiro, para quem é essa surpresa?',
    'Ótima escolha! Quais são os nomes que vão aparecer na capa?',
    'Qual data especial marca essa história? Eu calculo a fase exata da lua dessa noite!',
    'Agora selecione suas fotos! Eu distribuo tudo automaticamente pelas páginas animadas.',
    'Escolha o estilo da capa 3D e, se quiser, uma música ou mensagem de voz.',
    'Escreva sua dedicatória — você pode começar com um toque ou pedir ajuda da IA.',
    'Seu presente está montado! Veja a prévia inteira e gere o link para entregar.'
  ];

  const stepperPills = [
    { step: 1, label: '1. Formato', active: builderStep === 1, done: builderStep > 1 },
    { step: 2, label: '2. História', active: builderStep === 2 || builderStep === 3, done: builderStep > 3 },
    { step: 4, label: '3. Fotos e capa', active: builderStep >= 4 && builderStep <= 6, done: builderStep === 7 },
    { step: 7, label: '4. Entregar', active: builderStep === 7, done: false }
  ];

  builderModal.innerHTML = `
    <header class="cm-builder-top">
      <button type="button" class="cm-btn small" id="b-close">← Sair</button>
      <div class="cm-progress-phases" role="navigation" aria-label="Etapas de criação">
        ${stepperPills.map((p) => `<button type="button" class="cm-phase-pill ${p.active ? 'is-active' : p.done ? 'is-done' : ''}" data-jump-step="${p.step}">${p.label}</button>`).join('')}
      </div>
      <button type="button" class="cm-btn small" id="b-quick-preview">Ver prévia</button>
    </header>
    <div class="cm-builder-body">
      <div class="cm-capi-narrator">
        <img src="/assets/game-ui/quest-album.webp" width="52" height="52" alt="">
        <p>${narrations[builderStep - 1]}</p>
      </div>
      <div class="cm-builder-card" id="b-card"></div>
    </div>
  `;

  const syncVisibleStepInputs = () => {
    const sEl = builderModal.querySelector('#b-sender');
    const rEl = builderModal.querySelector('#b-recipient');
    const tEl = builderModal.querySelector('#b-title');
    if (sEl) state.sender = sEl.value.trim();
    if (rEl) state.recipient = rEl.value.trim();
    if (tEl) state.coverTitle = tEl.value.trim();
    const dEl = builderModal.querySelector('#b-date');
    const cEl = builderModal.querySelector('#b-city');
    if (dEl?.value) state.specialDate = dEl.value;
    if (cEl?.value.trim()) state.city = cEl.value.trim();
    const lEl = builderModal.querySelector('#b-letter');
    if (lEl) {
      state.letter = lEl.value;
      state.message = lEl.value;
    }
    saveDraft();
  };

  builderModal.querySelector('#b-close').addEventListener('click', closeBuilder);
  builderModal.querySelectorAll('[data-jump-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      syncVisibleStepInputs();
      builderStep = Number(btn.dataset.jumpStep);
      renderBuilder();
    });
  });
  builderModal.querySelector('#b-quick-preview').addEventListener('click', () => {
    syncVisibleStepInputs();
    const isRetro = state.format === 'stories' || state.productMode === 'retrospectiva';
    openLiveDemo(isRetro ? 'retrospectiva' : 'album', state.mode, 1, {
      ...state,
      audioUrl: audioState?.url || state.audioUrl
    });
  });

  const card = builderModal.querySelector('#b-card');
  const navFoot = (nextLabel = 'Continuar →', onNext = null) => {
    const f = document.createElement('div');
    f.className = 'cm-builder-foot';
    const bk = document.createElement('button');
    bk.type = 'button';
    bk.className = 'cm-btn';
    bk.textContent = '← Voltar';
    bk.disabled = builderStep === 1;
    bk.addEventListener('click', () => { if (builderStep > 1) { builderStep--; renderBuilder(); } });
    const nx = document.createElement('button');
    nx.type = 'button';
    nx.className = 'cm-btn primary';
    nx.textContent = nextLabel;
    nx.addEventListener('click', () => {
      if (onNext && onNext() === false) return;
      saveDraft();
      if (builderStep < 7) { builderStep++; renderBuilder(); }
    });
    f.append(bk, nx);
    card.append(f);
  };

  if (builderStep === 1) {
    card.innerHTML = `<h2>1. Escolha o formato do presente</h2><div class="cm-choice-grid">
      <button type="button" class="cm-choice-btn ${state.productMode === 'album-casal' ? 'is-selected' : ''}" data-pick="album-casal"><strong>Álbum de Casal (24 páginas)</strong><span>Romântico, com mapa do céu, raspadinha, jogos e contrato · R$ 27,90</span></button>
      <button type="button" class="cm-choice-btn ${state.productMode === 'album-familia' ? 'is-selected' : ''}" data-pick="album-familia"><strong>Álbum de Família (24 páginas)</strong><span>Pais, avós e filhos, com pote da gratidão e cápsula do tempo · R$ 27,90</span></button>
      <button type="button" class="cm-choice-btn ${state.productMode === 'album-amizade' ? 'is-selected' : ''}" data-pick="album-amizade"><strong>Álbum de Amizade (24 páginas)</strong><span>Melhores amigos, histórias, quiz, vales e pacto oficial · R$ 27,90</span></button>
      <button type="button" class="cm-choice-btn ${state.productMode === 'retrospectiva' ? 'is-selected' : ''}" data-pick="retrospectiva"><strong>Retrospectiva (14 telas)</strong><span>Formato vertical com música, contador, roleta e Stories · R$ 17,90</span></button>
    </div>`;
    card.querySelectorAll('[data-pick]').forEach((b) => b.addEventListener('click', () => {
      const info = HERO_MODES[b.dataset.pick];
      state.productMode = info.productMode;
      state.mode = info.mode;
      state.relationship = info.mode;
      state.format = info.format;
      state.checkoutPlan = info.planId;
      state.checkoutFormat = info.format;
      saveDraft();
      builderStep = 2;
      renderBuilder();
    }));
    navFoot();
  } else if (builderStep === 2) {
    card.innerHTML = `<h2>2. Quem envia e quem recebe?</h2>
      <label class="cm-field">Seu nome <input id="b-sender" maxlength="50" placeholder="Ex.: Caio" value="${escapeAttr(state.sender)}"></label>
      <label class="cm-field">Nome de quem vai receber <input id="b-recipient" maxlength="50" placeholder="Ex.: Bia" value="${escapeAttr(state.recipient)}"></label>
      <label class="cm-field">Título na capa (opcional) <input id="b-title" maxlength="60" placeholder="Ex.: Nosso Livro de Nós Dois" value="${escapeAttr(state.coverTitle)}"></label>`;
    navFoot('Continuar →', () => {
      state.sender = card.querySelector('#b-sender').value.trim();
      state.recipient = card.querySelector('#b-recipient').value.trim();
      state.coverTitle = card.querySelector('#b-title').value.trim();
      if (!state.recipient) { toast('Escreva o nome de quem vai receber.'); card.querySelector('#b-recipient').focus(); return false; }
      return true;
    });
  } else if (builderStep === 3) {
    const moon = computeMoonPhase(state.specialDate);
    card.innerHTML = `<h2>3. Uma data e um lugar especial</h2>
      <label class="cm-field">Data marcante <input id="b-date" type="date" value="${escapeAttr(state.specialDate)}"></label>
      <label class="cm-field">Cidade (para o mapa do céu) <input id="b-city" maxlength="80" placeholder="Ex.: Florianópolis, Brasil" value="${escapeAttr(state.city)}"></label>
      <p id="b-moon-preview" style="margin:0;padding:10px 14px;border-radius:12px;background:#f6efe6;font-weight:800;font-size:13.5px">🌙 ${moon.name} · ${moon.illumination}% iluminada nessa data</p>`;
    card.querySelector('#b-date').addEventListener('change', (e) => {
      state.specialDate = e.target.value || state.specialDate;
      const m = computeMoonPhase(state.specialDate);
      card.querySelector('#b-moon-preview').textContent = `🌙 ${m.name} · ${m.illumination}% iluminada nessa data`;
    });
    navFoot('Continuar →', () => {
      state.specialDate = card.querySelector('#b-date').value || state.specialDate;
      state.city = card.querySelector('#b-city').value.trim() || state.city;
      return true;
    });
  } else if (builderStep === 4) {
    card.innerHTML = `<h2>4. Suas fotos favoritas (${state.photos.length}/16)</h2>
      <p style="margin:0;color:var(--cm-muted);font-size:14px">Envie de 1 a 16 fotos otimizadas no celular. Pode avançar sem fotos se quiser testar com nossas fotos de exemplo.</p>
      <label class="cm-dropzone" id="b-dropzone">
        <input id="b-photo-input" type="file" accept="image/*" multiple hidden>
        <strong>Arraste suas fotos aqui ou toque para escolher</strong>
        <span>Até 16 fotos (JPG, PNG, WebP) · legenda opcional em cada foto</span>
      </label>
      <p id="b-photo-status" role="status" style="margin:0;font-size:13px;font-weight:700;color:var(--cm-muted)"></p>
      <div class="cm-photo-thumbs" id="b-thumbs"></div>`;
    const renderThumbs = () => {
      const wrap = card.querySelector('#b-thumbs');
      wrap.replaceChildren();
      state.photos.forEach((p, idx) => {
        const d = document.createElement('div');
        d.className = 'cm-photo-thumb';
        const imgWrap = document.createElement('div');
        imgWrap.className = 'cm-thumb-img-wrap';
        imgWrap.innerHTML = `<img src="${p.src}" alt="Foto ${idx + 1}"><button type="button" aria-label="Remover foto">×</button>`;
        imgWrap.querySelector('button').addEventListener('click', () => {
          state.photos.splice(idx, 1);
          saveDraft();
          card.querySelector('h2').textContent = `4. Suas fotos favoritas (${state.photos.length}/16)`;
          renderThumbs();
        });
        const cap = document.createElement('input');
        cap.className = 'cm-thumb-caption';
        cap.maxLength = 60;
        cap.placeholder = 'Legenda (opcional)';
        cap.value = p.caption || '';
        cap.addEventListener('input', (ev) => {
          state.photos[idx].caption = ev.target.value;
          saveDraft();
        });
        d.append(imgWrap, cap);
        wrap.append(d);
      });
    };
    const handleFiles = async (fileList) => {
      const files = [...(fileList || [])].filter((f) => f.type?.startsWith('image/')).slice(0, 16 - state.photos.length);
      if (!files.length) return;
      const st = card.querySelector('#b-photo-status');
      st.textContent = `Otimizando ${files.length} foto(s)…`;
      for (const f of files) {
        try {
          const opt = await compressPhoto(f);
          state.photos.push({ src: opt.src, caption: '' });
        } catch {}
      }
      saveDraft();
      card.querySelector('h2').textContent = `4. Suas fotos favoritas (${state.photos.length}/16)`;
      renderThumbs();
      st.textContent = `${state.photos.length} foto(s) pronta(s) no álbum.`;
    };
    renderThumbs();
    card.querySelector('#b-photo-input').addEventListener('change', async (e) => {
      await handleFiles(e.target.files);
      e.target.value = '';
    });
    const dz = card.querySelector('#b-dropzone');
    dz.addEventListener('dragover', (e) => { e.preventDefault(); dz.classList.add('is-over'); });
    dz.addEventListener('dragleave', () => dz.classList.remove('is-over'));
    dz.addEventListener('drop', async (e) => {
      e.preventDefault();
      dz.classList.remove('is-over');
      await handleFiles(e.dataTransfer?.files);
    });
    navFoot();
  } else if (builderStep === 5) {
    const theme = COVER_THEMES.find((t) => t.id === state.coverTheme) || COVER_THEMES[0];
    const previewPhoto = state.photos[0]?.src || HERO_MODES[state.productMode].samplePhoto;
    card.innerHTML = `<h2>5. Capa 3D e trilha sonora</h2>
      <div class="cm-cover-customizer-grid">
        <div class="cm-hero-book-mockup" id="b-live-cover" style="background:${theme.bg};border-color:${theme.accent};color:${theme.ink};margin:0 auto">
          <span class="cb-cover-kicker" style="color:${theme.accent}">${BOOK_MODES[state.mode].coverSubtitle}</span>
          <div class="cm-mockup-win" style="border-color:${theme.accent}"><img src="${previewPhoto}" alt=""></div>
          <h3 style="color:${theme.ink}">${escapeHtml(state.coverTitle || `${state.sender || 'Você'} & ${state.recipient || 'Alguém especial'}`)}</h3>
        </div>
        <div style="display:grid;gap:12px">
          <label class="cm-field">Tema da capa
            <select id="b-theme">${COVER_THEMES.map((t) => `<option value="${t.id}" ${t.id === state.coverTheme ? 'selected' : ''}>${t.name}</option>`).join('')}</select>
          </label>
          <label class="cm-field">Moldura da foto
            <select id="b-frame">${COVER_FRAMES.map((f) => `<option value="${f.id}" ${f.id === state.coverFrame ? 'selected' : ''}>${f.name}</option>`).join('')}</select>
          </label>
          <label class="cm-field">Tipografia
            <select id="b-font">${COVER_FONTS.map((f) => `<option value="${f.id}" ${f.id === state.coverFont ? 'selected' : ''}>${f.name}</option>`).join('')}</select>
          </label>
          <button type="button" class="cm-btn small" id="b-shuffle">🎲 Aleatório</button>
        </div>
      </div>
      <div style="border-top:1px solid var(--cm-border);padding-top:14px;display:grid;gap:8px">
        <strong>Música ou voz (opcional)</strong>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
          <label class="cm-btn small"><input id="b-audio-file" type="file" accept="audio/*" hidden> Enviar música (MP3/M4A)</label>
          <button type="button" class="cm-btn small" id="b-record-voice">🎙 Gravar voz (até 90s)</button>
          <span id="b-audio-name" style="font-size:13px;color:var(--cm-muted);font-weight:700">${escapeHtml(state.audioName || 'Sem áudio enviado (usa carrilhão do álbum)')}</span>
        </div>
      </div>`;

    const refreshCover = () => {
      const th = COVER_THEMES.find((t) => t.id === state.coverTheme) || COVER_THEMES[0];
      const box = card.querySelector('#b-live-cover');
      box.style.background = th.bg;
      box.style.borderColor = th.accent;
      box.style.color = th.ink;
      const h3 = box.querySelector('h3');
      h3.style.color = th.ink;
      h3.style.fontFamily = state.coverFont === 'bold' ? 'var(--cm-sans)' : 'var(--cm-serif)';
      h3.style.fontStyle = state.coverFont === 'italic' ? 'italic' : 'normal';
      h3.style.fontWeight = state.coverFont === 'bold' ? '900' : state.coverFont === 'italic' ? '600' : '700';
      const win = box.querySelector('.cm-mockup-win');
      win.style.borderRadius = state.coverFrame === 'oval' ? '50%' : state.coverFrame === 'frame' ? '14px' : state.coverFrame === 'diamond' ? '26px' : '999px 999px 14px 14px';
    };
    refreshCover();
    card.querySelector('#b-theme').addEventListener('change', (e) => { state.coverTheme = e.target.value; saveDraft(); refreshCover(); });
    card.querySelector('#b-frame').addEventListener('change', (e) => { state.coverFrame = e.target.value; saveDraft(); refreshCover(); });
    card.querySelector('#b-font').addEventListener('change', (e) => { state.coverFont = e.target.value; saveDraft(); refreshCover(); });
    card.querySelector('#b-shuffle').addEventListener('click', () => {
      state.coverTheme = COVER_THEMES[Math.floor(Math.random() * COVER_THEMES.length)].id;
      state.coverFrame = COVER_FRAMES[Math.floor(Math.random() * COVER_FRAMES.length)].id;
      state.coverFont = COVER_FONTS[Math.floor(Math.random() * COVER_FONTS.length)].id;
      card.querySelector('#b-theme').value = state.coverTheme;
      card.querySelector('#b-frame').value = state.coverFrame;
      card.querySelector('#b-font').value = state.coverFont;
      saveDraft();
      refreshCover();
    });

    card.querySelector('#b-audio-file').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const lbl = card.querySelector('#b-audio-name');
      lbl.textContent = 'Otimizando áudio…';
      try {
        const res = await compressAudio(file, 'music');
        const url = URL.createObjectURL(res.blob);
        audioState = { blob: res.blob, url, name: file.name };
        state.audioName = file.name;
        state.audioUrl = url;
        lbl.textContent = `${file.name} (${mediaSize(res.blob.size)})`;
      } catch {
        lbl.textContent = 'Não foi possível preparar este áudio.';
      }
    });

    let recorder = null;
    card.querySelector('#b-record-voice').addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      const lbl = card.querySelector('#b-audio-name');
      if (recorder && recorder.state === 'recording') {
        recorder.stop();
        btn.textContent = '🎙 Gravar voz (até 90s)';
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const chunks = [];
        recorder = new MediaRecorder(stream);
        recorder.ondataavailable = (ev) => { if (ev.data.size) chunks.push(ev.data); };
        recorder.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
          const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
          const url = URL.createObjectURL(blob);
          audioState = { blob, url, name: 'Voz gravada' };
          state.audioName = 'Voz gravada';
          state.audioUrl = url;
          lbl.textContent = `Voz gravada (${mediaSize(blob.size)})`;
        };
        recorder.start();
        btn.textContent = '⏹ Parar gravação';
        lbl.textContent = 'Gravando sua voz…';
        setTimeout(() => { if (recorder?.state === 'recording') recorder.stop(); }, 90000);
      } catch {
        lbl.textContent = 'Permita o microfone no navegador para gravar.';
      }
    });
    navFoot();
  } else if (builderStep === 6) {
    const starters = state.mode === 'casal'
      ? ['Desde o dia em que te conheci, minha vida ganhou outro brilho.', 'Se eu pudesse escolher tudo de novo, escolheria você em todas as vidas.', 'Obrigado(a) por fazer dos meus dias comuns os mais especiais.']
      : state.mode === 'familia'
        ? ['Tudo o que sou hoje carrega um pedacinho do seu cuidado e carinho.', 'Nossas memórias em família são o maior tesouro que podemos guardar.', 'Obrigado(a) por ser meu porto seguro em todas as fases da vida.']
        : ['Amizade como a nossa é daquelas que o tempo só deixa mais forte.', 'Obrigado(a) por cada risada, conselho sincero e momento inesquecível.', 'Que a gente continue colecionando histórias absurdas por muitos anos!'];

    card.innerHTML = `<h2>6. Escreva sua carta dedicada</h2>
      <div class="cm-starter-chips">${starters.map((s) => `<button type="button" class="cm-chip">+ ${s.slice(0, 38)}…</button>`).join('')}</div>
      <label class="cm-field">Sua mensagem <textarea id="b-letter" rows="5" maxlength="2000" placeholder="Escreva com suas palavras...">${escapeHtml(state.letter)}</textarea></label>
      <div id="b-ai-mount"></div>`;
    card.querySelectorAll('.cm-chip').forEach((ch, idx) => ch.addEventListener('click', () => {
      const ta = card.querySelector('#b-letter');
      ta.value = starters[idx];
      state.letter = ta.value;
      state.message = ta.value;
      saveDraft();
    }));
    card.querySelector('#b-letter').addEventListener('input', (e) => {
      state.letter = e.target.value;
      state.message = e.target.value;
    });
    writingAssistant = initWritingAssistant({
      container: card.querySelector('#b-ai-mount'),
      getState: () => state,
      getBilling: () => billing,
      onChange: (patch) => {
        if (patch.message) state.letter = patch.message;
        if (patch.experience?.letter) state.letter = patch.experience.letter;
        card.querySelector('#b-letter').value = state.letter;
        saveDraft();
      }
    });
    navFoot('Conferir e entregar →');
  } else {
    const isRetro = state.format === 'stories' || state.productMode === 'retrospectiva';
    const eligiblePlans = isRetro ? plans : plans.filter((p) => p.id !== 'mimo');
    let selectedPlan = eligiblePlans.find((p) => p.id === state.checkoutPlan) || eligiblePlans[isRetro ? 0 : 0];
    state.checkoutPlan = selectedPlan.id;

    const th = COVER_THEMES.find((t) => t.id === state.coverTheme) || COVER_THEMES[0];
    const previewPhoto = state.photos[0]?.src || HERO_MODES[state.productMode].samplePhoto;
    const displayTitle = state.coverTitle || (state.sender && state.recipient ? `${state.sender} & ${state.recipient}` : state.recipient ? `Para ${state.recipient}` : HERO_MODES[state.productMode].sampleTitle);
    const frameRadius = state.coverFrame === 'oval' ? '50%' : state.coverFrame === 'frame' ? '14px' : state.coverFrame === 'diamond' ? '26px' : '999px 999px 14px 14px';
    const fontStyle = state.coverFont === 'bold'
      ? 'font-family:var(--cm-sans);font-weight:900;font-style:normal'
      : state.coverFont === 'italic'
        ? 'font-family:var(--cm-serif);font-style:italic;font-weight:600'
        : 'font-family:var(--cm-serif);font-weight:700;font-style:normal';

    card.innerHTML = `<h2>7. Conferir e entregar</h2>
      <div class="cm-checkout-grid">
        <div class="cm-checkout-preview">
          <div class="cm-hero-book-mockup" id="s7-live-cover" style="background:${th.bg};border-color:${th.accent};color:${th.ink};width:100%;max-width:236px;margin:0 auto">
            <span class="cb-cover-kicker" style="color:${th.accent}">${isRetro ? 'RETROSPECTIVA' : BOOK_MODES[state.mode].coverSubtitle}</span>
            <div class="cm-mockup-win" style="border-color:${th.accent};border-radius:${frameRadius}"><img src="${previewPhoto}" alt=""></div>
            <h3 style="color:${th.ink};${fontStyle}">${escapeHtml(displayTitle)}</h3>
          </div>
          <p style="margin:0;font-size:13px;color:var(--cm-muted);font-weight:700;text-align:center">${BOOK_MODES[state.mode].label} · ${state.photos.length ? `${state.photos.length} foto(s)` : 'Fotos de exemplo'}</p>
          <button type="button" class="cm-btn cobalt" id="b-full-preview" style="width:100%">${isRetro ? '▶ Assistir Retrospectiva inteira' : '📖 Folhear Álbum inteiro'}</button>
        </div>

        <div class="cm-checkout-panel">
          <div class="cm-plan-switch" role="radiogroup" aria-label="Escolha o plano para liberar">
            ${eligiblePlans.map((p) => {
              const note = p.id === 'celebrar' ? 'Álbum + Retro + RSVP' : p.id === 'historia' ? 'Recomendado · Álbum completo' : 'Retrospectiva 14 telas';
              return `<button type="button" class="cm-plan-pill ${p.id === selectedPlan.id ? 'is-selected' : ''}" data-pick-plan="${p.id}">
                <strong>${p.name} · R$ ${p.price}</strong>
                <span>${note}</span>
              </button>`;
            }).join('')}
          </div>

          <ul class="cm-trust-checks">
            <li>Link exclusivo + QR Code ativo por 12 meses</li>
            <li>Cópia HTML offline independente sua para sempre</li>
            <li>Edite fotos, capa e carta quando quiser</li>
            <li>Pix na hora ou Cartão · Garantia de 7 dias (CDC art. 49)</li>
          </ul>

          <button type="button" class="cm-btn primary" id="b-checkout-btn" style="width:100%;font-size:16px">Pagar R$ ${selectedPlan.price} e liberar agora →</button>
        </div>
      </div>
      <div class="customizer-bottom"></div>`;

    const checkoutBtn = card.querySelector('#b-checkout-btn');
    card.querySelectorAll('[data-pick-plan]').forEach((pb) => {
      pb.addEventListener('click', () => {
        const picked = eligiblePlans.find((p) => p.id === pb.dataset.pickPlan) || selectedPlan;
        selectedPlan = picked;
        state.checkoutPlan = picked.id;
        saveDraft();
        card.querySelectorAll('[data-pick-plan]').forEach((x) => x.classList.toggle('is-selected', x === pb));
        checkoutBtn.textContent = `Pagar R$ ${picked.price} e liberar agora →`;
      });
    });

    card.querySelector('#b-full-preview').addEventListener('click', () => {
      openLiveDemo(isRetro ? 'retrospectiva' : 'album', state.mode, 1, {
        ...state,
        audioUrl: audioState?.url || state.audioUrl
      });
    });

    checkoutBtn.addEventListener('click', () => {
      openOrderModal(selectedPlan.id);
    });

    // Attach existing R2 Cloud Delivery + Offline HTML Export contracts right inside Step 7
    initDigitalExport({
      getData: () => ({ ...state }),
      getAudio: () => audioState,
      toast,
      authorize: () => billing.requirePurchase(state.format, state.draftId, state.purchaseId)
    });

    document.querySelectorAll('.header-purchase-recovery, .purchase-recovery-dialog').forEach((el) => el.remove());
    cloudDelivery = initCloudDelivery({
      billing,
      getData: () => ({ ...state }),
      getAudio: () => audioState,
      getState: () => ({
        draftId: state.draftId,
        format: state.format,
        purchaseId: state.purchaseId,
        guests: state.guests
      }),
      onRestore: async (payload, record) => {
        if (payload && typeof payload === 'object') {
          state = { ...defaultState(), ...payload, purchaseId: record.id };
          saveDraft();
          renderBuilder();
        }
        return true;
      },
      onPublished: (pid) => {
        state.purchaseId = pid || state.purchaseId;
        saveDraft();
      },
      toast
    });
    const cd = card.querySelector('.cloud-delivery');
    if (cd) cd.hidden = billing.config.mode === 'offline';

    navFoot('Concluído ✓', () => { closeBuilder(); return false; });
  }
}

function escapeAttr(v) {
  return String(v || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function escapeHtml(v) {
  return escapeAttr(v);
}

// Wire Hero & Header buttons
document.querySelectorAll('[data-hero-mode]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeHeroMode = btn.dataset.heroMode;
    renderHeroShowcase();
  });
});

document.getElementById('hero-name-from')?.addEventListener('input', renderHeroShowcase);
document.getElementById('hero-name-to')?.addEventListener('input', renderHeroShowcase);
window.addEventListener('scroll', updateStickyCta, { passive: true });
document.getElementById('sticky-cta-btn')?.addEventListener('click', () => openBuilder(activeHeroMode));

document.getElementById('hero-create-btn').addEventListener('click', () => openBuilder(activeHeroMode));
document.getElementById('hero-demo-btn').addEventListener('click', () => {
  const info = HERO_MODES[activeHeroMode];
  const { from, to } = getHeroNames();
  const custom = (from || to) ? {
    mode: info.mode,
    relationship: info.mode,
    sender: from || (info.mode === 'casal' ? 'Caio' : info.mode === 'familia' ? 'Matheus' : 'Léo'),
    recipient: to || (info.mode === 'casal' ? 'Bia' : info.mode === 'familia' ? 'Família Almeida' : 'Pri'),
    specialDate: state.specialDate || '2023-06-14',
    city: state.city || 'Florianópolis, Brasil',
    coverTitle: from && to ? `${from} & ${to}` : to ? `Para ${to}` : info.sampleTitle
  } : null;
  openLiveDemo(activeHeroMode === 'retrospectiva' ? 'retrospectiva' : 'album', info.mode, 1, custom);
});

document.querySelectorAll('[data-open-builder]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const choice = btn.dataset.openBuilder;
    openBuilder(choice || null, null, choice ? null : 1);
  });
});

document.querySelectorAll('[data-exp-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeExplorerTab = btn.dataset.expTab;
    renderExplorer();
  });
});

preserveUtmAnchors();
renderHeroShowcase();
renderExplorer();
renderPricing();

// Support deep-links (?criar=1, ?ocasiao=, ?formato=, ?adminDraft=, #criar, #atelier)
const params = new URLSearchParams(location.search);
if (params.has('criar') || params.has('adminDraft') || params.has('ocasiao') || ['#criar', '#atelier'].includes(location.hash)) {
  const fmt = params.get('formato');
  const occ = params.get('ocasiao');
  let modePick = 'album-casal';
  if (fmt === 'stories') modePick = 'retrospectiva';
  else if (occ === 'amizade') modePick = 'album-amizade';
  else if (['maes', 'pais', 'natal', 'pascoa', 'familia'].includes(occ || '')) modePick = 'album-familia';
  if (params.get('adminDraft')) state.draftId = params.get('adminDraft');
  if (params.get('para')) state.recipient = params.get('para');
  queueMicrotask(() => openBuilder(modePick));
}
