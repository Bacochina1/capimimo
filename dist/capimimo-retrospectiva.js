/* Capimimo Cinematic 14-Screen Interactive Retrospectiva Engine */
import { BOOK_MODES, computeMoonPhase, computeSpan } from './capimimo-book-engine.js';

export const RETRO_SCREENS = [
  'Capa cinemática & vinil',
  'Quiz de abertura',
  'Contador gigante',
  'Trilha sonora ao vivo',
  'O dia no calendário',
  'A lua daquela data',
  'Pilha de memórias',
  'Mapa das estrelas',
  'Palavra secreta',
  'Roleta de planos',
  '3 presentes surpresa',
  'Painel de embarque futuro',
  'Carta dedicada',
  'Créditos & Cartão Stories'
];

const MODE_RETRO = {
  casal: {
    subtitle: 'Nossa Retrospectiva de Amor',
    secretWord: 'AMORZ',
    secretHint: '5 letras · O que resume nós dois',
    roulette: ['Cinema + pipoca', 'Jantar japonês', 'Pôr do sol juntos', 'Passeio no parque', 'Cozinhar em casa', 'Viagem surpresa'],
    gifts: ['Um abraço demorado hoje', 'Sobremesa escolhida por você', 'Dia sem pressa nem alarme'],
    departures: ['01 · MAIS VIAGENS JUNTOS', '02 · NOSSO CANTINHO', '03 · DOMINGOS DE PREGUIÇA', '04 · MIL NOVAS FOTOS']
  },
  familia: {
    subtitle: 'Nossa Retrospectiva em Família',
    secretWord: 'CASAR',
    secretHint: '5 letras · Nosso lar e união (dica: C A S A R / UNIAO)',
    roulette: ['Almoço de domingo', 'Café com bolo', 'Ver fotos antigas', 'Passeio no parque', 'Noite de jogos', 'Churrasco em família'],
    gifts: ['Almoço caprichado em família', 'Tarde de histórias e café', 'Passeio escolhido por você'],
    departures: ['01 · MAIS DOMINGOS JUNTOS', '02 · VIAGEM EM FAMÍLIA', '03 · NOVAS TRADIÇÕES', '04 · MESA SEMPRE CHEIA']
  },
  amizade: {
    subtitle: 'Nossa Retrospectiva de Amizade',
    secretWord: 'RISOS',
    secretHint: '5 letras · O que nunca falta quando estamos juntos',
    roulette: ['Café + fofoca', 'Açaí sem culpa', 'Noite de filmes', 'Rolê surpresa', 'Viagem de fim de semana', 'Jogos e risadas'],
    gifts: ['Café ou lanche por minha conta', 'Áudio sem limite de minutos', 'Rolê combinado essa semana'],
    departures: ['01 · VIAGEM DO GRUPO', '02 · MAIS CAFÉS DA TARDE', '03 · SHOW AO VIVO', '04 · HISTÓRIAS LENDÁRIAS']
  }
};
MODE_RETRO.familia.secretWord = 'UNIAO';
MODE_RETRO.familia.secretHint = '5 letras · A força da nossa família';

function el(tag, className, text) {
  const n = document.createElement(tag);
  if (className) n.className = className;
  if (text !== undefined) n.textContent = text;
  return n;
}

export function mountCapimimoRetrospectiva(container, rawData = {}, options = {}) {
  const modeKey = BOOK_MODES[rawData.mode] ? rawData.mode : (BOOK_MODES[rawData.relationship] ? rawData.relationship : 'casal');
  const mode = BOOK_MODES[modeKey];
  const retroMeta = MODE_RETRO[modeKey];
  const sender = (rawData.sender || 'Caio').trim() || 'Caio';
  const recipient = (rawData.recipient || 'Bia').trim() || 'Bia';
  const specialDate = rawData.specialDate || '2023-06-14';
  const city = (rawData.city || 'Florianópolis, Brasil').trim();
  const letterText = (rawData.letter || rawData.message || `Cada momento com você merece ser lembrado com carinho, ${recipient}.`).trim();
  const assetBase = options.assetBase || '';
  const embedded = rawData.embeddedAssets || {};
  const asset = (rel) => embedded[rel] || embedded[rel.replace(/^\//, '')] || (assetBase + rel);

  const rawPhotos = (Array.isArray(rawData.photos) ? rawData.photos : [])
    .map((p) => (typeof p === 'string' ? { src: p, caption: '' } : p))
    .filter((p) => p && p.src);
  const sampleFallback = mode.samplePhotos.map((src, i) => ({
    src: asset(src),
    caption: ['Capítulo especial', 'Momento único', 'Sorriso guardado', 'Memória favorita'][i % 4]
  }));
  const srcPool = rawPhotos.length ? rawPhotos : sampleFallback;
  const photos = Array.from({ length: 8 }, (_, i) => {
    const item = srcPool[i % srcPool.length];
    return {
      src: item.src.startsWith('data:') || item.src.startsWith('blob:') || item.src.startsWith('http') ? item.src : asset(item.src),
      caption: item.caption || sampleFallback[i % sampleFallback.length].caption
    };
  });

  let bgAudio = null;
  if (rawData.audioUrl) {
    try { bgAudio = new Audio(rawData.audioUrl); bgAudio.loop = true; bgAudio.volume = 0.5; } catch {}
  }

  const state = {
    view: options.startInStories ? 'stories' : 'hub',
    screen: 0,
    muted: false,
    paused: false,
    quizAnswer: null,
    photoIdx: 0,
    guessedWord: '',
    wheelAngle: 0,
    wheelResult: '',
    openedGifts: new Set()
  };

  let timer = null;

  const root = el('div', 'cr-root');
  const shell = el('div', 'cr-shell');
  root.append(shell);
  container.replaceChildren(root);

  function clearTimers() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  function renderHub() {
    clearTimers();
    const hub = el('div', 'cr-hub');
    const top = el('div', 'cr-hub-top');
    top.append(el('span', '', `${mode.label} · Retrospectiva`));
    if (typeof options.onClose === 'function') {
      const cls = el('button', 'cr-mini-btn', 'Fechar ×');
      cls.type = 'button';
      cls.addEventListener('click', () => options.onClose());
      top.append(cls);
    }

    const col = el('div', 'cr-collage-cover');
    for (let i = 0; i < 4; i++) {
      const im = el('img'); im.src = photos[i].src; im.alt = '';
      col.append(im);
    }

    const title = el('div', 'cr-player-title');
    title.append(
      el('h2', '', `${sender} & ${recipient}`),
      el('p', '', `${retroMeta.subtitle} · 14 telas animadas`)
    );

    const playBtn = el('button', 'cr-play-cta', '▶ Tocar e abrir a Retrospectiva');
    playBtn.type = 'button';
    playBtn.addEventListener('click', () => {
      if (bgAudio && !state.muted) bgAudio.play().catch(() => {});
      state.view = 'stories';
      state.screen = 0;
      render();
    });

    const span = computeSpan(specialDate);
    const c1 = el('div', 'cr-hub-card');
    c1.append(el('h3', '', mode.counterLabel), el('p', '', `${span.years} anos, ${span.months} meses e ${span.days} dias de história juntos.`));

    const c2 = el('div', 'cr-hub-card');
    c2.append(el('h3', '', 'Dedicatória'), el('p', '', letterText));

    const c3 = el('div', 'cr-hub-card');
    c3.append(el('h3', '', 'Conquistas desbloqueadas'));
    const bRow = el('div', 'cr-badges-row');
    [`Desde ${specialDate.split('-').reverse().join('/')}`, city, `${photos.length} memórias`, '14 cenas'].forEach((b) => bRow.append(el('span', 'cr-badge', b)));
    c3.append(bRow);

    hub.append(top, col, title, playBtn, c1, c2, c3);
    shell.replaceChildren(hub);
  }

  function exportStoryPoster() {
    const cv = document.createElement('canvas');
    cv.width = 1080;
    cv.height = 1920;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const g = ctx.createLinearGradient(0, 0, 1080, 1920);
    g.addColorStop(0, '#7a1f36');
    g.addColorStop(0.55, '#2b1523');
    g.addColorStop(1, '#140c12');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1080, 1920);
    ctx.fillStyle = '#f5b942';
    ctx.font = 'bold 42px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('CAPIMIMO · RETROSPECTIVA', 540, 220);
    ctx.fillStyle = '#fff8ee';
    ctx.font = 'bold 92px Georgia, serif';
    ctx.fillText(`${sender} & ${recipient}`, 540, 380);
    const span = computeSpan(specialDate);
    ctx.fillStyle = '#fde7ad';
    ctx.font = 'bold 54px sans-serif';
    ctx.fillText(`${span.years} anos · ${span.months} meses · ${span.days} dias`, 540, 520);
    ctx.fillStyle = '#fff8ee';
    ctx.font = '38px sans-serif';
    ctx.fillText(retroMeta.subtitle, 540, 1660);
    ctx.fillStyle = '#f5b942';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText('capimimo.com.br', 540, 1760);
    const imgEl = new Image();
    imgEl.crossOrigin = 'anonymous';
    imgEl.onload = () => {
      try {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(180, 620, 720, 860, 48);
        ctx.clip();
        ctx.drawImage(imgEl, 180, 620, 720, 860);
        ctx.restore();
      } catch {}
      const a = document.createElement('a');
      a.href = cv.toDataURL('image/png');
      a.download = `capimimo-retrospectiva-${recipient.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
      a.click();
    };
    imgEl.onerror = () => {
      const a = document.createElement('a');
      a.href = cv.toDataURL('image/png');
      a.download = 'capimimo-retrospectiva.png';
      a.click();
    };
    imgEl.src = photos[0].src;
  }

  function renderStories() {
    clearTimers();
    const head = el('div', 'cr-story-head');
    const bars = el('div', 'cr-progress-bars');
    for (let i = 0; i < 14; i++) {
      const b = el('div', `cr-bar${i < state.screen ? ' is-done' : i === state.screen ? ' is-active' : ''}`);
      b.append(el('span'));
      bars.append(b);
    }
    const ctrl = el('div', 'cr-story-controls');
    ctrl.append(el('span', '', `${state.screen + 1}/14 · ${RETRO_SCREENS[state.screen]}`));
    const btns = el('div', 'cr-story-btns');
    const muteBtn = el('button', 'cr-mini-btn', state.muted ? 'Mudo' : 'Som');
    muteBtn.type = 'button';
    muteBtn.addEventListener('click', () => {
      state.muted = !state.muted;
      muteBtn.textContent = state.muted ? 'Mudo' : 'Som';
      if (bgAudio) state.muted ? bgAudio.pause() : bgAudio.play().catch(() => {});
    });
    const backHub = el('button', 'cr-mini-btn', 'Resumo');
    backHub.type = 'button';
    backHub.addEventListener('click', () => { state.view = 'hub'; render(); });
    btns.append(muteBtn, backHub);
    if (typeof options.onClose === 'function') {
      const cls = el('button', 'cr-mini-btn', '×');
      cls.type = 'button';
      cls.addEventListener('click', () => options.onClose());
      btns.append(cls);
    }
    ctrl.append(btns);
    head.append(bars, ctrl);

    const stage = el('div', 'cr-screen-stage');
    const s = state.screen;
    const span = computeSpan(specialDate);
    const totalDays = Math.max(1, span.years * 365 + span.months * 30 + span.days);

    if (s === 0) {
      const vinyl = el('div', 'cr-vinyl');
      const vImg = el('img'); vImg.src = photos[0].src; vImg.alt = '';
      vinyl.append(vImg);
      stage.append(el('span', 'cr-kicker', 'CAPIMIMO · RETROSPECTIVA'), vinyl, el('h2', 'cr-big-title', `${sender} & ${recipient}`), el('p', '', retroMeta.subtitle));
    } else if (s === 1) {
      stage.append(el('span', 'cr-kicker', 'QUIZ DE ABERTURA'), el('h2', 'cr-big-title', 'Quando essa história começou?'));
      const tickets = el('div', 'cr-tickets');
      const rightStr = specialDate.split('-').reverse().join('/');
      const fake1 = '15/06/2022';
      const fake2 = '04/10/2023';
      [fake1, rightStr, fake2].forEach((lbl, idx) => {
        const b = el('button', 'cr-ticket', lbl);
        b.type = 'button';
        if (state.quizAnswer !== null) {
          if (idx === 1) b.classList.add('is-right');
          else if (state.quizAnswer === idx) b.classList.add('is-wrong');
        }
        b.addEventListener('click', () => { state.quizAnswer = idx; renderStories(); });
        tickets.append(b);
      });
      stage.append(tickets, el('p', '', state.quizAnswer === 1 ? 'Acertou! Essa data mudou tudo.' : state.quizAnswer !== null ? `Quase! A data certa é ${rightStr}.` : 'Toque no ingresso certo para continuar'));
    } else if (s === 2) {
      stage.append(el('span', 'cr-kicker', 'CONTADOR GIGANTE'), el('div', 'cr-giant-num', String(totalDays)), el('h2', 'cr-big-title', 'dias colecionando memórias'), el('p', '', `Mais de ${(totalDays * 24).toLocaleString('pt-BR')} horas que valeram cada segundo.`));
    } else if (s === 3) {
      const eq = el('div', 'cr-eq-bars');
      for (let i = 0; i < 5; i++) eq.append(el('span'));
      stage.append(el('span', 'cr-kicker', 'TRILHA SONORA'), eq, el('h2', 'cr-big-title', 'O som que marca vocês'), el('p', '', rawData.audioName ? `Tocando: ${rawData.audioName}` : 'Uma melodia pensada para acompanhar cada lembrança.'));
    } else if (s === 4) {
      stage.append(el('span', 'cr-kicker', 'NO CALENDÁRIO'), el('div', 'cr-giant-num', specialDate.split('-')[2] || '12'), el('h2', 'cr-big-title', specialDate.split('-').reverse().join('/')), el('p', '', `Em ${city}, esse dia ficou marcado para sempre.`));
    } else if (s === 5) {
      const moon = computeMoonPhase(specialDate);
      stage.append(el('span', 'cr-kicker', 'CÉU DAQUELA NOITE'), el('div', 'cr-giant-num', `${moon.illumination}%`), el('h2', 'cr-big-title', moon.name), el('p', '', 'A iluminação exata da lua na data especial de vocês.'));
    } else if (s === 6) {
      const card = el('div', 'cr-photo-card');
      const im = el('img'); im.src = photos[state.photoIdx % photos.length].src; im.alt = '';
      card.append(im, el('span', '', photos[state.photoIdx % photos.length].caption));
      const nxtP = el('button', 'cr-btn gold', `Ver próxima foto (${(state.photoIdx % photos.length) + 1}/${photos.length})`);
      nxtP.type = 'button';
      nxtP.addEventListener('click', () => { state.photoIdx = (state.photoIdx + 1) % photos.length; renderStories(); });
      stage.append(el('span', 'cr-kicker', 'MEMÓRIAS EM DESTAQUE'), card, nxtP);
    } else if (s === 7) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 220 150');
      svg.setAttribute('width', '220');
      svg.setAttribute('height', '150');
      svg.innerHTML = '<circle cx="110" cy="75" r="66" fill="rgba(36,56,108,0.65)" stroke="#f5b942" stroke-width="2"/><path d="M70 95 L98 55 L134 86 L160 52" fill="none" stroke="#ffe49e" stroke-width="2.2"/><circle cx="70" cy="95" r="3.5" fill="#fff"/><circle cx="98" cy="55" r="4" fill="#fff"/><circle cx="134" cy="86" r="3.5" fill="#fff"/><circle cx="160" cy="52" r="4" fill="#fff"/>';
      stage.append(el('span', 'cr-kicker', 'MAPA DAS ESTRELAS'), svg, el('h2', 'cr-big-title', city), el('p', '', 'Constelação alinhada à história de vocês.'));
    } else if (s === 8) {
      stage.append(el('span', 'cr-kicker', 'DESAFIO DE 5 LETRAS'), el('h2', 'cr-big-title', 'Palavra Secreta'), el('p', '', retroMeta.secretHint));
      const slots = el('div', 'cr-word-slots');
      for (let i = 0; i < 5; i++) slots.append(el('span', 'cr-slot', state.guessedWord[i] || ''));
      const kbd = el('div', 'cr-kbd');
      const letters = Array.from(new Set([...retroMeta.secretWord.split(''), 'E', 'L', 'P', 'T', 'V', 'C'])).sort();
      letters.forEach((ch) => {
        const kb = el('button', 'cr-key', ch);
        kb.type = 'button';
        kb.addEventListener('click', () => {
          if (state.guessedWord.length < 5) { state.guessedWord += ch; renderStories(); }
        });
        kbd.append(kb);
      });
      const clr = el('button', 'cr-key', '⌫');
      clr.type = 'button';
      clr.addEventListener('click', () => { state.guessedWord = state.guessedWord.slice(0, -1); renderStories(); });
      kbd.append(clr);
      const msg = state.guessedWord.length === 5
        ? (state.guessedWord === retroMeta.secretWord ? 'Acertou em cheio! ♥' : `Dica: comece com "${retroMeta.secretWord[0]}"`)
        : 'Monte a palavra usando o teclado abaixo';
      stage.append(slots, kbd, el('small', '', msg));
    } else if (s === 9) {
      stage.append(el('span', 'cr-kicker', 'ROLETA DO PRÓXIMO ENCONTRO'), el('h2', 'cr-big-title', 'O que vamos fazer hoje?'));
      const res = el('p', '', state.wheelResult ? `Sorteado: ${state.wheelResult}` : 'Gire a roleta para sortear um plano');
      const spinBtn = el('button', 'cr-btn gold', 'Girar roleta!');
      spinBtn.type = 'button';
      spinBtn.addEventListener('click', () => {
        state.wheelResult = retroMeta.roulette[Math.floor(Math.random() * retroMeta.roulette.length)];
        res.textContent = `Sorteado: ${state.wheelResult}`;
      });
      stage.append(el('div', 'cr-hub-card', retroMeta.roulette.join(' · ')), res, spinBtn);
    } else if (s === 10) {
      stage.append(el('span', 'cr-kicker', 'PRESENTES PARA VOCÊ'), el('h2', 'cr-big-title', 'Toque para abrir os 3 pacotes'));
      const row = el('div', 'cr-gifts-row');
      retroMeta.gifts.forEach((gTxt, gi) => {
        const open = state.openedGifts.has(gi);
        const gb = el('button', `cr-gift-box${open ? ' is-open' : ''}`, open ? gTxt : `🎁 Pacote #${gi + 1}`);
        gb.type = 'button';
        gb.addEventListener('click', () => { state.openedGifts.add(gi); renderStories(); });
        row.append(gb);
      });
      stage.append(row);
    } else if (s === 11) {
      stage.append(el('span', 'cr-kicker', 'PAINEL DE PARTIDAS'), el('h2', 'cr-big-title', 'Próximos Capítulos'));
      const board = el('div', 'cr-board');
      retroMeta.departures.forEach((d) => {
        const r = el('div', 'cr-board-row');
        r.append(el('span', '', d), el('span', '', 'CONFIRMADO'));
        board.append(r);
      });
      stage.append(board);
    } else if (s === 12) {
      const bar = el('div', 'cr-letter-progress');
      bar.append(el('span'));
      stage.append(el('span', 'cr-kicker', `${sender.toUpperCase()} ESCREVEU PARA ${recipient.toUpperCase()}`), bar, el('div', 'cr-hub-card', letterText));
    } else {
      const credits = el('div', 'cr-hub-card');
      credits.append(
        el('h3', '', 'CRÉDITOS FINAIS'),
        el('p', '', `Estrelando: ${sender} & ${recipient}`),
        el('p', '', `Duração: ${span.years} anos, ${span.months} meses e ${span.days} dias`),
        el('p', '', 'Nenhum momento importante foi cortado.')
      );
      const dl = el('button', 'cr-btn gold', 'Baixar Cartão para Stories (PNG)');
      dl.type = 'button';
      dl.addEventListener('click', exportStoryPoster);
      const replay = el('button', 'cr-btn primary', 'Ver retrospectiva de novo');
      replay.type = 'button';
      replay.addEventListener('click', () => { state.screen = 0; renderStories(); });
      stage.append(el('span', 'cr-kicker', 'FIM DA RETROSPECTIVA'), el('h2', 'cr-big-title', 'Leve para os Stories'), credits, dl, replay);
    }

    const foot = el('div', 'cr-story-foot');
    const prev = el('button', 'cr-btn', '← Voltar');
    prev.type = 'button';
    prev.disabled = state.screen === 0;
    prev.addEventListener('click', () => { if (state.screen > 0) { state.screen--; renderStories(); } });
    const next = el('button', 'cr-btn primary', state.screen < 13 ? 'Próxima →' : 'Ir ao resumo');
    next.type = 'button';
    next.addEventListener('click', () => {
      if (state.screen < 13) { state.screen++; renderStories(); }
      else { state.view = 'hub'; render(); }
    });
    foot.append(prev, next);

    shell.replaceChildren(head, stage, foot);
  }

  function render() {
    if (state.view === 'hub') renderHub();
    else renderStories();
  }

  render();

  return {
    destroy() {
      clearTimers();
      if (bgAudio) { try { bgAudio.pause(); bgAudio.src = ''; } catch {} }
    }
  };
}
