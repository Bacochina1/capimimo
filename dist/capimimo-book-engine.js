/* Capimimo Flagship Interactive Animated Book Engine (Casal · Família · Amizade) */

export const BOOK_MODES = {
  casal: {
    id: 'casal',
    label: 'Álbum de Casal',
    kicker: 'EDIÇÃO ROMÂNTICA',
    counterLabel: 'Juntos há',
    introSub: 'Cada página guarda uma lembrança, um jogo e um pedacinho da nossa história.',
    coverSubtitle: 'NOSSA HISTÓRIA DE AMOR',
    boothSign: 'CABINE DO AMOR · 4 POSES POR 1 BEIJO',
    reasonsTitle: 'Pote dos Motivos',
    reasonsSub: '12 razões pelas quais eu escolheria você de novo',
    reasons: [
      'O jeito que seu sorriso muda meu dia inteiro em segundos.',
      'A paz que eu sinto quando estamos juntos sem precisar dizer nada.',
      'As nossas risadas pelas coisas mais bobas do mundo.',
      'Como você me apoia mesmo nos dias mais difíceis.',
      'Cada plano maluco que ainda vamos viver lado a lado.',
      'O conforto do seu abraço quando o mundo lá fora cansa.',
      'A forma como você lembra dos meus pequenos detalhes.',
      'Os nossos cafés, conversas longas e músicas no carro.',
      'Porque até a rotina fica especial quando é com você.',
      'O brilho nos seus olhos quando você conta algo que ama.',
      'Cada fotografia que ainda falta a gente tirar juntos.',
      'Porque amar você é a parte mais fácil e bonita da minha vida.'
    ],
    openWhen: [
      { title: 'Quando bater saudade', body: 'Feche os olhos e lembre da última vez que demos risada juntos. Estou sempre a uma mensagem ou abraço de distância.' },
      { title: 'Num dia difícil', body: 'Você é mais forte do que imagina, e nunca precisa carregar nada sozinha(o). Hoje e sempre, eu sou seu porto seguro.' },
      { title: 'Pra dar risada', body: 'Lembra daquela vez que tudo saiu fora do plano e mesmo assim foi perfeito? A nossa vida juntos é minha comédia romântica favorita.' },
      { title: 'Quando estivermos longe', body: 'A distância é só espaço no mapa; em pensamento e cuidado, a gente divide o mesmo céu todos os dias.' },
      { title: 'Antes de dormir', body: 'Que sua noite seja leve como o nosso melhor abraço. Amanhã tem mais um capítulo esperando pela gente.' },
      { title: 'Pra lembrar do começo', body: 'Se eu voltasse no dia em que tudo começou, eu faria exatamente o mesmo caminho só pra encontrar você de novo.' }
    ],
    scratchPrizes: [
      'Vale: Jantar especial escolhido por você',
      'Vale: Massagem relaxante sem pressa',
      'Vale: Filme com pipoca e zero celular',
      'Vale: Passeio surpresa no fim de semana'
    ],
    darkSecrets: [
      'Segredo #1: Eu ainda sorrio toda vez que seu nome aparece na tela.',
      'Segredo #2: Guardo na memória cada detalhe do nosso primeiro encontro.',
      'Segredo #3: Você é minha pessoa favorita no universo inteiro.'
    ],
    vouchers: [
      { cost: 2, label: 'Café na cama' },
      { cost: 3, label: 'Piquenique a dois' },
      { cost: 4, label: 'Noite de cinema' },
      { cost: 5, label: 'Desejo surpresa' }
    ],
    capsulePrompts: ['Onde estaremos morando?', 'Qual será nossa próxima viagem?', 'O que nunca vamos deixar mudar?'],
    trivia: [
      { q: 'O que nunca pode faltar nos nossos finais de semana?', opts: ['Comida boa e risada', 'Ficar sem se falar', 'Esquecer a música'], a: 0 },
      { q: 'Qual é o melhor remédio depois de um dia cansativo?', opts: ['Ficar longe', 'Um abraço bem demorado', 'Trânsito na chuva'], a: 1 },
      { q: 'Quanto tempo esse sentimento tem validade?', opts: ['Só hoje', 'Alguns meses', 'Pra toda a vida'], a: 2 }
    ],
    proposalQ: 'Aceita continuar escrevendo essa história comigo todos os dias?',
    proposalYesMsg: 'Sabia! Cada capítulo com você fica ainda mais bonito.',
    contractTitle: 'Contrato Oficial de Amor',
    clauses: [
      'Dividir sempre a última batata frita sem discussão.',
      'Direito garantido a 60% do cobertor nas noites frias.',
      'Proibido assistir ao próximo episódio da nossa série escondido.',
      'Prazo máximo de 5 segundos para entregar um abraço pendente.',
      'Renovação automática e vitalícia sem taxa de cancelamento.'
    ],
    lockText: 'Cadeado do Amor · Chave guardada no coração',
    samplePhotos: [
      '/assets/photo-young-couple-park.webp',
      '/assets/photo-young-couple-cafe.webp',
      '/assets/photo-young-couple-city.webp',
      '/assets/photo-young-couple-sea.webp',
      '/assets/photo-couple.webp',
      '/assets/photo-life-wedding.webp',
      '/assets/photo-life-anniversary.webp'
    ]
  },
  familia: {
    id: 'familia',
    label: 'Álbum de Família',
    kicker: 'EDIÇÃO FAMÍLIA',
    counterLabel: 'Celebrando nossa história há',
    introSub: 'Cada página guarda nossas raízes, risadas de mesa cheia e o carinho que passa de geração em geração.',
    coverSubtitle: 'NOSSAS RAÍZES E MEMÓRIAS',
    boothSign: 'CABINE DA FAMÍLIA · 4 SORRISOS GUARDADOS',
    reasonsTitle: 'Pote da Gratidão',
    reasonsSub: '12 motivos pelos quais nossa família é o melhor lugar do mundo',
    reasons: [
      'O abraço que acolhe antes mesmo de qualquer palavra.',
      'As histórias antigas contadas ao redor da mesa.',
      'O cheirinho de comida caseira que vira memória para sempre.',
      'A força que encontramos quando nos unimos nos momentos difíceis.',
      'As risadas de domingo que ecoam pela casa inteira.',
      'Cada ensinamento passado com paciência, exemplo e carinho.',
      'O orgulho de ver cada passo e conquista de quem amamos.',
      'Os álbuns antigos que nos lembram de onde viemos.',
      'A torcida sincera em todas as fases da vida.',
      'O cuidado silencioso nos pequenos gestos do dia a dia.',
      'As datas comemoradas juntos, perto ou à distância.',
      'Porque família é o lar que a gente carrega no coração.'
    ],
    openWhen: [
      { title: 'Quando bater saudade de casa', body: 'Você sempre tem um lugar reservado à nossa mesa e um abraço esperando sem hora marcada.' },
      { title: 'Num dia cansativo', body: 'Respire fundo: tudo passa, e nossa família está aqui segurando a sua mão em qualquer tempestade.' },
      { title: 'Pra dar uma boa risada', body: 'Lembra dos nossos almoços de domingo que terminavam em histórias repetidas e gargalhadas? Que nunca faltem!' },
      { title: 'Quando estivermos longe', body: 'Mesmo em cidades diferentes, cada conquista sua é comemorada aqui como nossa também.' },
      { title: 'Num dia de gratidão', body: 'Obrigado(a) por tudo o que você faz, ensina e constrói pela nossa história todos os dias.' },
      { title: 'Pra lembrar das origens', body: 'Olhe essas fotos: tudo o que somos hoje nasceu desse cuidado e dessa união.' }
    ],
    scratchPrizes: [
      'Vale: Almoço especial em família sem pressa',
      'Vale: Tarde de café, bolo e fotos antigas',
      'Vale: Passeio de domingo escolhido por você',
      'Vale: Ligação longa ou visita surpresa'
    ],
    darkSecrets: [
      'Segredo #1: Nossas melhores lembranças sempre têm mesa cheia e risada.',
      'Segredo #2: Você é um dos maiores orgulhos da nossa família.',
      'Segredo #3: Onde estivermos, nosso laço é para sempre.'
    ],
    vouchers: [
      { cost: 2, label: 'Café com bolo' },
      { cost: 3, label: 'Almoço especial' },
      { cost: 4, label: 'Passeio em família' },
      { cost: 5, label: 'Dia de folga total' }
    ],
    capsulePrompts: ['Qual tradição queremos manter?', 'Para onde viajaremos juntos?', 'Que conquista celebraremos em breve?'],
    trivia: [
      { q: 'Qual é o segredo das nossas reuniões de família?', opts: ['Silêncio absoluto', 'Mesa farta e muita história', 'Sair correndo cedo'], a: 1 },
      { q: 'O que nunca sai de moda na nossa casa?', opts: ['Carinho e cuidado', 'Esquecer aniversários', 'Comer sem conversar'], a: 0 },
      { q: 'Por quanto tempo guardamos essas memórias?', opts: ['Só este ano', 'Por um mês', 'Por todas as gerações'], a: 2 }
    ],
    proposalQ: 'Promete guardar essas memórias com a gente para sempre?',
    proposalYesMsg: 'Combinado! Nossa história só fica mais bonita com o tempo.',
    contractTitle: 'Pacto Oficial da Família',
    clauses: [
      'Nunca recusar um café passado na hora ou um abraço demorado.',
      'Manter viva a tradição de rir das mesmas histórias de família.',
      'Celebrar cada pequena vitória de quem amamos como festa grande.',
      'Responder no grupo da família pelo menos com um coração.',
      'Cuidado mútuo vitalício em todas as estações do ano.'
    ],
    lockText: 'Laço de Família · Raízes firmes para sempre',
    samplePhotos: [
      '/assets/photo-family.webp',
      '/assets/photo-mother.webp',
      '/assets/photo-father.webp',
      '/assets/photo-grandmother.webp',
      '/assets/photo-life-mother.webp',
      '/assets/photo-life-father.webp',
      '/assets/photo-life-natal.webp',
      '/assets/photo-life-easter.webp'
    ]
  },
  amizade: {
    id: 'amizade',
    label: 'Álbum de Amizade',
    kicker: 'EDIÇÃO AMIZADE',
    counterLabel: 'Amizade verdadeira há',
    introSub: 'Cada página guarda nossas histórias absurdas, planos de última hora e a parceria que o tempo não muda.',
    coverSubtitle: 'PARCERIA PRA VIDA TODA',
    boothSign: 'CABINE DA AMIZADE · 4 CARETAS OFICIAIS',
    reasonsTitle: 'Pote das Histórias',
    reasonsSub: '12 motivos pelos quais sua amizade vale ouro',
    reasons: [
      'A gente pode ficar dias sem se falar que continua exatamente igual.',
      'Você entende minhas piadas internas só com um olhar.',
      'Os áudios gigantes de desabafo que viram podcast particular.',
      'Porque você fala a verdade quando eu realmente preciso ouvir.',
      'Todas as viagens e rolês aleatórios que viraram lenda.',
      'Sua risada contagiosa que melhora qualquer humor ruim.',
      'A certeza de ter alguém torcendo de verdade pelo meu sucesso.',
      'Os conselhos sinceros no meio da madrugada.',
      'Nossas fotos tremidas que valem mais que ensaio profissional.',
      'A parceria automática para qualquer ideia maluca.',
      'Porque amizade assim é família que a gente escolhe.',
      'E ainda temos mil capítulos inéditos pra viver!'
    ],
    openWhen: [
      { title: 'Quando precisar desabafar', body: 'Pode mandar áudio de 10 minutos, ligar ou aparecer aqui. Sem julgamento, sempre do seu lado.' },
      { title: 'Num dia estressante', body: 'Larga tudo um pouco! A vida é curta demais para não rir com quem conhece suas melhores histórias.' },
      { title: 'Pra morrer de rir', body: 'Se alguém visse nossas conversas e fotos sem contexto, nunca acreditaria que somos adultos responsáveis.' },
      { title: 'Quando bater saudade', body: 'Bora marcar o próximo café ou rolê ainda esta semana — amizade boa merece tempo junto.' },
      { title: 'Antes de uma grande conquista', body: 'Eu sei o quanto você lutou por isso e já estou aqui na primeira fila aplaudindo.' },
      { title: 'Pra lembrar da nossa parceria', body: 'Passam os anos, mudam os planos, mas nossa amizade segue firme como no começo.' }
    ],
    scratchPrizes: [
      'Vale: Café, açaí ou lanche por minha conta',
      'Vale: Sessão de fofoca e atualização da vida',
      'Vale: Rolê improvisado sem olhar o relógio',
      'Vale: Apoio incondicional 24h no WhatsApp'
    ],
    darkSecrets: [
      'Segredo #1: Metade dos meus melhores momentos tem você na história.',
      'Segredo #2: Eu conto com você de olhos fechados, sempre.',
      'Segredo #3: Nossa amizade é patrimônio protegido contra o tempo.'
    ],
    vouchers: [
      { cost: 2, label: 'Café por minha conta' },
      { cost: 3, label: 'Açaí / Sorvete' },
      { cost: 4, label: 'Noite de jogos/filme' },
      { cost: 5, label: 'Viagem / Rolê VIP' }
    ],
    capsulePrompts: ['Qual viagem vamos fazer?', 'Que meta vamos comemorar?', 'Qual história ainda vamos contar rindo?'],
    trivia: [
      { q: 'O que acontece quando a gente se encontra depois de semanas?', opts: ['Assunto infinito e zero silêncio', 'Fica sem ter o que falar', 'Vai embora em 5 minutos'], a: 0 },
      { q: 'Qual é o tamanho médio de um áudio importante nosso?', opts: ['2 segundos', 'Praticamente um episódio de podcast', 'Só um ponto final'], a: 1 },
      { q: 'Até quando essa parceria está garantida?', opts: ['Até sexta', 'Só nas férias', 'Pra vida inteira'], a: 2 }
    ],
    proposalQ: 'Fechado nessa amizade para todos os próximos anos?',
    proposalYesMsg: 'Fechadíssimo! Que venham ainda mais histórias lendárias.',
    contractTitle: 'Pacto Oficial de Amizade',
    clauses: [
      'Ouvir áudios longos na velocidade 1x quando o assunto for sério.',
      'Defender o amigo em público e dar bronca sincera no privado.',
      'Tirar sempre mais uma foto mesmo quando todos já estão rindo.',
      'Topar pelo menos um plano improvisado por semestre.',
      'Renovação automática vitalícia com zero burocracia.'
    ],
    lockText: 'Parceria Selada · Amizade sem prazo de validade',
    samplePhotos: [
      '/assets/photo-friends.webp',
      '/assets/photo-life-friends.webp',
      '/assets/photo-life-graduation.webp',
      '/assets/photo-life-birthday.webp',
      '/assets/photo-young-couple-city.webp',
      '/assets/photo-young-couple-sea.webp'
    ]
  }
};

export const COVER_THEMES = [
  { id: 'cereja', name: 'Veludo Cereja', bg: '#7a1f36', accent: '#f3c46b', ink: '#fff8ee', texture: '/assets/book-linen-albedo.webp' },
  { id: 'noite', name: 'Noite Estrelada', bg: '#1e2c54', accent: '#f6d27a', ink: '#fffaf0', texture: '/assets/book-buckram-albedo.webp' },
  { id: 'cacau', name: 'Cacau Clássico', bg: '#3c251d', accent: '#ecc06b', ink: '#fff7ec', texture: '/assets/book-leather-albedo.webp' },
  { id: 'cobalto', name: 'Azul Cobalto', bg: '#1d4ed8', accent: '#fde08d', ink: '#ffffff', texture: '/assets/book-cotton-albedo.webp' },
  { id: 'floresta', name: 'Verde Botânico', bg: '#1f4b3e', accent: '#f2c872', ink: '#fffaf0', texture: '/assets/book-linen-albedo.webp' },
  { id: 'avela', name: 'Creme & Dourado', bg: '#d4a373', accent: '#3d251a', ink: '#241914', texture: '/assets/book-cotton-albedo.webp' }
];

export const COVER_FRAMES = [
  { id: 'arch', name: 'Arco' },
  { id: 'oval', name: 'Medalhão' },
  { id: 'frame', name: 'Moldura' },
  { id: 'diamond', name: 'Retrato' }
];

export const COVER_FONTS = [
  { id: 'serif', name: 'Clássica' },
  { id: 'italic', name: 'Caligrafia' },
  { id: 'bold', name: 'Moderna' }
];

export const BOOK_SPREADS = [
  { id: 1, roman: 'I', pages: '1–2', title: 'Ex-Libris & Sumário', desc: 'Abertura de colecionador e índice clicável' },
  { id: 2, roman: 'II', pages: '3–4', title: 'O Tempo & Carta Lacrada', desc: 'Placar mecânico ao vivo e envelope com selo' },
  { id: 3, roman: 'III', pages: '5–6', title: 'O Céu Daquele Dia', desc: 'Fase real da lua, constelações e estrelas cadentes' },
  { id: 4, roman: 'IV', pages: '7–8', title: 'Mural 3D & Cabine de Fotos', desc: 'Polaroids que giram e cabine com tiras impressas' },
  { id: 5, roman: 'V', pages: '9–10', title: 'Festival de Lanternas & Mesa de Luz', desc: 'Lanternas que sobem ao céu e slides iluminados' },
  { id: 6, roman: 'VI', pages: '11–12', title: 'Pote dos Motivos & Caixinha Musical', desc: 'Bilhetes sorteados e engrenagens com som real' },
  { id: 7, roman: 'VII', pages: '13–14', title: 'Abra Quando… & Retrato Aquarela', desc: '6 cartas lacradas e pintura interativa no canvas' },
  { id: 8, roman: 'VIII', pages: '15–16', title: 'Raspadinha Dourada & Lanterna', desc: 'Prêmios raspáveis e sala escura com foco de luz' },
  { id: 9, roman: 'IX', pages: '17–18', title: 'Baralho & Parque da Capivara', desc: 'Cartas embaralháveis e mini-game com vales' },
  { id: 10, roman: 'X', pages: '19–20', title: 'Mapa & Cápsula do Tempo', desc: 'Destinos marcados e desejos guardados sob o carvalho' },
  { id: 11, roman: 'XI', pages: '21–22', title: 'Quiz & Pergunta Especial', desc: 'Jogo de perguntas e botão fujão com confetes' },
  { id: 12, roman: 'XII', pages: '23–24', title: 'Contrato Assinável & Cadeado', desc: 'Assinatura na tela e cadeado eterno' }
];

export function computeMoonPhase(dateStr) {
  const valid = typeof dateStr === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateStr);
  const instant = valid ? Date.parse(dateStr + 'T21:00:00Z') : Date.now();
  const period = 29.530588853;
  const age = (((instant - Date.UTC(2000, 0, 6, 18, 14)) / 86400000) % period + period) % period;
  const names = ['Lua Nova', 'Lua Crescente', 'Quarto Crescente', 'Crescente Gibosa', 'Lua Cheia', 'Minguante Gibosa', 'Quarto Minguante', 'Lua Minguante'];
  const ratio = age / period;
  return {
    phase: ratio,
    name: names[Math.floor((ratio * 8 + 0.5) % 8)],
    illumination: Math.round(((1 - Math.cos(2 * Math.PI * ratio)) / 2) * 100)
  };
}

export function computeSpan(dateStr, now = new Date()) {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return { years: 2, months: 6, days: 14, hours: now.getHours(), minutes: now.getMinutes(), seconds: now.getSeconds(), fallback: true };
  }
  const [y, m, d] = dateStr.split('-').map(Number);
  const startMs = new Date(y, m - 1, d).getTime();
  const diff = Math.max(0, now.getTime() - startMs);
  const todayUTC = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const addMonths = (count) => {
    const mm = m - 1 + count;
    const yr = y + Math.floor(mm / 12);
    const norm = ((mm % 12) + 12) % 12;
    return Date.UTC(yr, norm, Math.min(d, new Date(Date.UTC(yr, norm + 1, 0)).getUTCDate()));
  };
  let totalMonths = (now.getFullYear() - y) * 12 + now.getMonth() - (m - 1);
  if (addMonths(totalMonths) > todayUTC) totalMonths--;
  totalMonths = Math.max(0, totalMonths);
  const days = Math.max(0, Math.round((todayUTC - addMonths(totalMonths)) / 86400000));
  const sec = Math.floor(diff / 1000);
  return {
    years: Math.floor(totalMonths / 12),
    months: totalMonths % 12,
    days,
    hours: Math.floor(sec / 3600) % 24,
    minutes: Math.floor(sec / 60) % 60,
    seconds: sec % 60,
    fallback: false
  };
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/* Lightweight procedural Web Audio SFX engine */
function createAudioRig(audioSrc) {
  let ctx = null;
  let muted = false;
  let bgAudio = null;
  let musicPlaying = false;

  if (audioSrc) {
    try {
      bgAudio = new Audio(audioSrc);
      bgAudio.loop = true;
      bgAudio.volume = 0.45;
    } catch {}
  }

  function ensureCtx() {
    if (muted) return null;
    if (!ctx && typeof (window.AudioContext || window.webkitAudioContext) === 'function') {
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, dur = 0.14, type = 'sine', gainVal = 0.08, delay = 0) {
    const c = ensureCtx();
    if (!c || muted) return;
    const t0 = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gainVal, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  return {
    unlock() {
      ensureCtx();
      if (bgAudio && !muted && !musicPlaying) {
        bgAudio.play().then(() => { musicPlaying = true; }).catch(() => {});
      }
    },
    toggleMute() {
      muted = !muted;
      if (bgAudio) {
        if (muted) { bgAudio.pause(); }
        else { bgAudio.play().then(() => { musicPlaying = true; }).catch(() => {}); }
      }
      return muted;
    },
    isMuted: () => muted,
    playPage() {
      tone(330, 0.09, 'triangle', 0.05, 0);
      tone(440, 0.11, 'sine', 0.04, 0.04);
    },
    playPop() {
      tone(520, 0.08, 'sine', 0.07, 0);
      tone(780, 0.12, 'sine', 0.06, 0.04);
    },
    playShutter() {
      tone(180, 0.04, 'square', 0.06, 0);
      tone(95, 0.05, 'triangle', 0.06, 0.05);
    },
    playSparkle() {
      [587.3, 739.99, 880, 1174.6].forEach((f, i) => tone(f, 0.16, 'sine', 0.05, i * 0.05));
    },
    playMusicBox() {
      // Pachelbel-inspired gentle chime sequence
      [659.25, 587.33, 523.25, 493.88, 440, 392, 440, 493.88].forEach((f, i) => {
        tone(f, 0.34, 'sine', 0.065, i * 0.19);
      });
    },
    playSuccess() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.28, 'triangle', 0.07, i * 0.07));
    },
    destroy() {
      if (bgAudio) { try { bgAudio.pause(); bgAudio.src = ''; } catch {} }
      if (ctx) { try { ctx.close(); } catch {} }
    }
  };
}

export function mountCapimimoBook(container, rawData = {}, options = {}) {
  const modeKey = BOOK_MODES[rawData.mode] ? rawData.mode : (BOOK_MODES[rawData.relationship] ? rawData.relationship : 'casal');
  const mode = BOOK_MODES[modeKey];
  const sender = (rawData.sender || 'Caio').trim() || 'Caio';
  const recipient = (rawData.recipient || 'Bia').trim() || 'Bia';
  const specialDate = rawData.specialDate || '2023-06-14';
  const city = (rawData.city || 'Florianópolis, Brasil').trim();
  const letterText = (rawData.letter || rawData.message || (
    modeKey === 'casal'
      ? `Para ${recipient}, cada foto deste álbum guarda um instante em que eu tive certeza de que queria caminhar ao seu lado. Obrigado(a) por transformar dias comuns nas minhas memórias favoritas.`
      : modeKey === 'familia'
        ? `Para ${recipient}, nossa família é feita de pequenos cuidados, abraços apertados e histórias que atravessam o tempo. Que este álbum lembre sempre o quanto você é amado(a).`
        : `Para ${recipient}, obrigado(a) por ser parceria em todas as fases, das risadas sem motivo aos conselhos sinceros. Este álbum é só uma amostra da sorte que tenho por ter sua amizade.`
  )).trim();

  const coverTheme = COVER_THEMES.find((t) => t.id === rawData.coverTheme) || COVER_THEMES[0];
  const coverFrame = COVER_FRAMES.find((f) => f.id === rawData.coverFrame)?.id || 'arch';
  const coverFont = COVER_FONTS.find((f) => f.id === rawData.coverFont)?.id || 'serif';
  const coverTitle = (rawData.coverTitle || `${sender} & ${recipient}`).trim();
  const assetBase = options.assetBase || '';
  const embedded = rawData.embeddedAssets || {};
  const asset = (rel) => embedded[rel] || embedded[rel.replace(/^\//, '')] || (assetBase + rel);

  const rawPhotos = (Array.isArray(rawData.photos) ? rawData.photos : [])
    .map((p) => (typeof p === 'string' ? { src: p, caption: '' } : p))
    .filter((p) => p && p.src);
  if (rawData.coverPhoto && !rawPhotos.some((p) => p.src === rawData.coverPhoto)) {
    rawPhotos.unshift({ src: rawData.coverPhoto, caption: 'Nossa capa favorita' });
  }
  const photoPool = [];
  const sampleFallback = mode.samplePhotos.map((src, i) => ({
    src: asset(src),
    caption: ['Um momento inesquecível', 'Risada espontânea', 'Dia que virou memória', 'Olhar que diz tudo', 'Lugar especial', 'Capítulo favorito'][i % 6]
  }));
  const sourceList = rawPhotos.length ? rawPhotos : sampleFallback;
  for (let i = 0; i < 16; i++) {
    const item = sourceList[i % sourceList.length];
    photoPool.push({
      src: item.src.startsWith('data:') || item.src.startsWith('blob:') || item.src.startsWith('http') ? item.src : asset(item.src),
      caption: item.caption || sampleFallback[i % sampleFallback.length].caption
    });
  }

  const audio = createAudioRig(rawData.audioUrl || '');

  // Shared interactive state persisted across spread re-renders
  const state = {
    view: options.startAt === 'cover' ? 'cover' : options.startAt === 'spread' ? 'spread' : 'intro',
    spreadIndex: Math.max(0, Math.min(11, (options.startSpread || 1) - 1)),
    mobileSide: 0, // 0 = left page, 1 = right page
    turning: '',
    sumarioOpen: false,
    letterOpen: false,
    litConstellations: new Set(),
    moonRevealed: false,
    flippedPolaroids: new Set(),
    boothStrips: 0,
    activeSlide: 0,
    reasonIndex: -1,
    musicBoxPlaying: false,
    openedEnvelopes: new Set(),
    openedEnvText: '',
    easelPainted: false,
    scratchedCells: new Set(),
    shuffling: false,
    arcadeScore: 0,
    arcadeActive: false,
    arcadeTime: 10,
    redeemedVouchers: new Set(),
    activePin: 0,
    capsuleSaved: false,
    capsuleWishes: [...mode.capsulePrompts.map(() => '')],
    triviaIdx: 0,
    triviaAnswers: {},
    noDodges: 0,
    proposalAccepted: false,
    contractSigned: false,
    padlockLocked: false,
    secretsFound: new Set()
  };

  let isMobile = () => window.innerWidth < 820;
  let cleanups = [];
  let clockTimer = null;
  let arcadeTimer = null;
  let starTimer = null;

  const root = el('div', 'cb-root');
  root.style.setProperty('--cb-cover-bg', coverTheme.bg);
  root.style.setProperty('--cb-cover-accent', coverTheme.accent);
  root.style.setProperty('--cb-cover-ink', coverTheme.ink);

  // Top bar
  const topbar = el('header', 'cb-topbar');
  const brand = el('div', 'cb-brand-chip');
  const brandImg = el('img');
  brandImg.src = asset('/assets/favicon.webp');
  brandImg.alt = '';
  brand.append(brandImg, el('span', '', `${mode.label} · ${recipient}`));

  const topControls = el('div', 'cb-top-controls');
  const secretChip = el('span', 'cb-secret-chip', '✨ 0/10');
  secretChip.title = 'Segredos interativos descobertos neste álbum';
  const sumarioBtn = el('button', 'cb-icon-btn', 'Sumário');
  sumarioBtn.type = 'button';
  const muteBtn = el('button', 'cb-icon-btn', 'Som: ligado');
  muteBtn.type = 'button';
  muteBtn.setAttribute('aria-pressed', 'false');
  const fsBtn = el('button', 'cb-icon-btn', 'Tela cheia');
  fsBtn.type = 'button';
  topControls.append(secretChip, sumarioBtn, muteBtn, fsBtn);
  if (typeof options.onClose === 'function') {
    const closeBtn = el('button', 'cb-icon-btn', 'Fechar ×');
    closeBtn.type = 'button';
    closeBtn.addEventListener('click', () => options.onClose());
    topControls.append(closeBtn);
  }
  topbar.append(brand, topControls);

  const stage = el('div', 'cb-stage');
  const bottomNav = el('nav', 'cb-bottom-nav');
  bottomNav.setAttribute('aria-label', 'Navegação do álbum');
  const prevBtn = el('button', 'cb-nav-arrow', '← Página anterior');
  prevBtn.type = 'button';
  const indicator = el('span', 'cb-page-indicator');
  const nextBtn = el('button', 'cb-nav-arrow', 'Próxima página →');
  nextBtn.type = 'button';
  bottomNav.append(prevBtn, indicator, nextBtn);

  root.append(topbar, stage, bottomNav);
  container.replaceChildren(root);

  muteBtn.addEventListener('click', () => {
    const m = audio.toggleMute();
    muteBtn.textContent = m ? 'Som: mudo' : 'Som: ligado';
    muteBtn.setAttribute('aria-pressed', String(m));
  });

  fsBtn.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await root.requestFullscreen();
    } catch {}
  });

  sumarioBtn.addEventListener('click', () => {
    state.sumarioOpen = true;
    renderSumarioModal();
  });

  function clearStepTimers() {
    if (clockTimer) { clearInterval(clockTimer); clockTimer = null; }
    if (arcadeTimer) { clearInterval(arcadeTimer); arcadeTimer = null; }
    if (starTimer) { clearInterval(starTimer); starTimer = null; }
    cleanups.forEach((fn) => { try { fn(); } catch {} });
    cleanups = [];
  }

  function renderSumarioModal() {
    const old = root.querySelector('.cb-modal');
    if (old) old.remove();
    if (!state.sumarioOpen) return;
    const modal = el('div', 'cb-modal');
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-label', 'Sumário do álbum');
    const card = el('div', 'cb-modal-card');
    const head = el('div', 'cb-modal-head');
    head.append(el('h3', '', 'Sumário das 24 Páginas'));
    const close = el('button', 'cb-btn', 'Fechar ×');
    close.type = 'button';
    close.addEventListener('click', () => { state.sumarioOpen = false; modal.remove(); });
    head.append(close);

    const list = el('div', 'cb-sumario-list');
    const coverJump = el('button', 'cb-sumario-item');
    coverJump.type = 'button';
    coverJump.append(el('span', 'cb-sumario-roman', '★'), el('span', '', 'Capa 3D do Álbum'));
    coverJump.addEventListener('click', () => { state.sumarioOpen = false; state.view = 'cover'; render(); });
    list.append(coverJump);

    BOOK_SPREADS.forEach((sp, idx) => {
      const btn = el('button', 'cb-sumario-item');
      btn.type = 'button';
      btn.append(el('span', 'cb-sumario-roman', sp.roman), el('span', '', `${sp.title} (${sp.pages})`));
      btn.addEventListener('click', () => {
        audio.unlock();
        audio.playPage();
        state.sumarioOpen = false;
        state.view = 'spread';
        state.spreadIndex = idx;
        state.mobileSide = 0;
        render();
      });
      list.append(btn);
    });

    const backJump = el('button', 'cb-sumario-item');
    backJump.type = 'button';
    backJump.append(el('span', 'cb-sumario-roman', '♥'), el('span', '', 'Contracapa & Final'));
    backJump.addEventListener('click', () => { state.sumarioOpen = false; state.view = 'back'; render(); });
    list.append(backJump);

    card.append(head, list);
    modal.append(card);
    modal.addEventListener('click', (e) => { if (e.target === modal) { state.sumarioOpen = false; modal.remove(); } });
    root.append(modal);
  }

  function makePageShell(side, dark, numLabel, bgAsset) {
    const page = el('section', `cb-page cb-page-${side}${dark ? ' is-dark' : ''}`);
    if (isMobile() && ((side === 'left' && state.mobileSide !== 0) || (side === 'right' && state.mobileSide !== 1))) {
      page.classList.add('is-mobile-hidden');
    }
    if (bgAsset) {
      const bg = el('img', 'cb-page-bg');
      bg.src = asset(bgAsset);
      bg.alt = '';
      page.append(bg, el('div', `cb-page-scrim ${dark ? 'dark' : 'light'}`));
    }
    const inner = el('div', 'cb-page-inner');
    page.append(inner, el('span', 'cb-page-num', numLabel));
    return { page, inner };
  }

  function makeHead(eyebrow, title, sub) {
    const h = el('div', 'cb-page-head');
    h.append(el('p', 'cb-eyebrow', eyebrow), el('h2', 'cb-h2', title));
    if (sub) h.append(el('p', 'cb-sub', sub));
    return h;
  }

  function burstParticles(host, kind = 'gold') {
    if (!host || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const glyphs = kind === 'hearts' ? ['♥', '♥', '✦', '♡']
      : kind === 'stars' ? ['✦', '★', '✧', '✦']
      : kind === 'confetti' ? ['✦', '◆', '●', '★']
      : ['✦', '✧', '✨', '•'];
    const palette = kind === 'hearts' ? ['#ff5d87', '#ffd36b', '#ff8fab', '#ffffff']
      : kind === 'confetti' ? ['#ffd36b', '#d92d58', '#3b82f6', '#34d399']
      : ['#ffe596', '#ffd15c', '#ffffff', '#ff9fba'];
    const layer = el('div', 'cb-burst-layer');
    for (let i = 0; i < 14; i++) {
      const p = el('span', 'cb-particle', glyphs[i % glyphs.length]);
      const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.3;
      const dist = 36 + Math.random() * 68;
      p.style.setProperty('--dx', `${Math.round(Math.cos(angle) * dist)}px`);
      p.style.setProperty('--dy', `${Math.round(Math.sin(angle) * dist - 14)}px`);
      p.style.setProperty('--rot', `${Math.round((Math.random() - 0.5) * 240)}deg`);
      p.style.color = palette[i % palette.length];
      layer.append(p);
    }
    host.append(layer);
    setTimeout(() => layer.remove(), 860);
  }

  function unlockSecret(key, hostEl, kind = 'gold') {
    const isNew = !state.secretsFound.has(key);
    state.secretsFound.add(key);
    secretChip.textContent = `✨ ${state.secretsFound.size}/10`;
    if (isNew) {
      secretChip.classList.remove('is-bumped');
      void secretChip.offsetWidth;
      secretChip.classList.add('is-bumped');
    }
    burstParticles(hostEl, kind);
  }

  function downloadAlbumStoryCard() {
    const cv = document.createElement('canvas');
    cv.width = 1080;
    cv.height = 1920;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const grad = ctx.createLinearGradient(0, 0, 0, 1920);
    grad.addColorStop(0, coverTheme.bg);
    grad.addColorStop(1, '#140c11');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1920);

    ctx.strokeStyle = coverTheme.accent;
    ctx.lineWidth = 6;
    ctx.strokeRect(52, 52, 976, 1816);

    const finish = (img) => {
      if (img) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(170, 310, 740, 820, 44);
        ctx.clip();
        const scale = Math.max(740 / img.width, 820 / img.height);
        const w = img.width * scale;
        const h = img.height * scale;
        ctx.drawImage(img, 540 - w / 2, 720 - h / 2, w, h);
        ctx.restore();
        ctx.strokeStyle = coverTheme.accent;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.roundRect(170, 310, 740, 820, 44);
        ctx.stroke();
      }
      ctx.fillStyle = coverTheme.accent;
      ctx.font = 'bold 34px Nunito, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(mode.coverSubtitle, 540, 210);
      ctx.fillStyle = coverTheme.ink;
      ctx.font = 'bold 76px Fraunces, Georgia, serif';
      ctx.fillText(coverTitle.slice(0, 26), 540, 1280);
      ctx.font = 'bold 38px Nunito, Arial, sans-serif';
      ctx.fillStyle = '#ffe9b8';
      ctx.fillText(`De ${sender} para ${recipient}`, 540, 1370);
      ctx.font = 'bold 32px Nunito, Arial, sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`✨ ${state.secretsFound.size}/10 segredos descobertos · 24 páginas`, 540, 1480);
      ctx.fillStyle = 'rgba(255,248,238,0.68)';
      ctx.font = 'bold 30px Nunito, Arial, sans-serif';
      ctx.fillText('capimimo.com.br', 540, 1760);

      const a = document.createElement('a');
      const slug = recipient.toLowerCase().replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'album';
      a.download = `capimimo-album-${slug}.png`;
      a.href = cv.toDataURL('image/png');
      a.click();
    };

    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => finish(im);
    im.onerror = () => finish(null);
    im.src = photoPool[0].src;
  }

  function renderIntro() {
    bottomNav.style.visibility = 'hidden';
    sumarioBtn.hidden = true;
    secretChip.hidden = true;
    const box = el('div', 'cb-intro');
    const bg = el('img', 'cb-intro-bg');
    bg.src = asset('/assets/dioramas/varanda-twilight.webp');
    bg.alt = '';
    const canvas = el('canvas', 'cb-intro-canvas');
    const content = el('div', 'cb-intro-content');
    content.append(
      el('span', 'cb-intro-kicker', `${mode.kicker} · DE ${sender.toUpperCase()}`),
      el('h1', 'cb-intro-title', `Para ${recipient}, algumas histórias merecem virar livro.`),
      el('p', 'cb-intro-sub', mode.introSub)
    );
    const openBtn = el('button', 'cb-cta-glow', 'Abrir o álbum →');
    openBtn.type = 'button';
    openBtn.addEventListener('click', () => {
      audio.unlock();
      audio.playSparkle();
      state.view = 'cover';
      render();
    });
    content.append(openBtn);
    box.append(bg, el('div', 'cb-intro-vignette'), canvas, content);
    stage.replaceChildren(box);

    // Animated fireflies on intro canvas
    const ctx = canvas.getContext('2d');
    if (ctx && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      canvas.width = 900;
      canvas.height = 540;
      const motes = Array.from({ length: 28 }, (_, i) => ({
        x: (i * 97) % 900,
        y: (i * 67) % 540,
        r: 1.4 + (i % 3) * 0.9,
        vx: ((i % 5) - 2) * 0.25,
        vy: -0.25 - (i % 4) * 0.12,
        a: 0.35 + (i % 4) * 0.15
      }));
      let raf = 0;
      const draw = () => {
        ctx.clearRect(0, 0, 900, 540);
        for (const m of motes) {
          m.x = (m.x + m.vx + 900) % 900;
          m.y = (m.y + m.vy + 540) % 540;
          ctx.fillStyle = `rgba(255, 228, 152, ${m.a})`;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fill();
        }
        raf = requestAnimationFrame(draw);
      };
      raf = requestAnimationFrame(draw);
      cleanups.push(() => cancelAnimationFrame(raf));
    }
  }

  function renderCover(isBack = false) {
    bottomNav.style.visibility = 'visible';
    sumarioBtn.hidden = false;
    secretChip.hidden = false;
    secretChip.textContent = `✨ ${state.secretsFound.size}/10`;
    prevBtn.disabled = false;
    nextBtn.disabled = isBack;
    indicator.textContent = isBack ? 'Contracapa · Fim do Álbum' : 'Capa 3D · Toque para abrir';

    const wrap = el('div', 'cb-cover-wrap');
    const book = el('div', 'cb-hardcover');
    const tex = el('img', 'cb-hardcover-texture');
    tex.src = asset(coverTheme.texture);
    tex.alt = '';
    book.append(tex, el('div', 'cb-cover-spine'), el('div', 'cb-hardcover-border'), el('div', 'cb-hardcover-sheen'));

    if (!isBack) {
      book.append(el('span', 'cb-cover-kicker', mode.coverSubtitle));
      const win = el('div', `cb-cover-window shape-${coverFrame}`);
      const img = el('img');
      img.src = photoPool[0].src;
      img.alt = coverTitle;
      win.append(img);
      const title = el('h2', `cb-cover-title font-${coverFont}`, coverTitle);
      const plaque = el('span', 'cb-cover-plaque', `DESDE ${specialDate.split('-').reverse().join(' · ')}`);
      book.append(win, title, plaque);

      book.addEventListener('pointermove', (e) => {
        if (book.classList.contains('is-opening') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const r = book.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        book.style.setProperty('--ry', `${((px - 0.5) * 18).toFixed(2)}deg`);
        book.style.setProperty('--rx', `${((0.5 - py) * 14).toFixed(2)}deg`);
        book.style.setProperty('--gx', `${Math.round(px * 100)}%`);
        book.style.setProperty('--gy', `${Math.round(py * 100)}%`);
      });
      book.addEventListener('pointerleave', () => {
        book.style.setProperty('--ry', '-4deg');
        book.style.setProperty('--rx', '0deg');
      });

      book.addEventListener('click', () => {
        if (book.dataset.opening) return;
        book.dataset.opening = '1';
        audio.unlock();
        audio.playPage();
        book.classList.add('is-opening');
        setTimeout(() => {
          state.view = 'spread';
          state.spreadIndex = 0;
          state.mobileSide = 0;
          render();
        }, 310);
      });
      wrap.append(book, el('p', 'cb-cover-hint', 'Passe o dedo/mouse para girar em 3D ou toque para abrir'));
    } else {
      const seal = el('div', 'cb-exlibris-seal');
      const sealImg = el('img');
      sealImg.src = asset('/assets/favicon.webp');
      sealImg.alt = '';
      seal.append(sealImg);
      const msg = el('h2', `cb-cover-title font-${coverFont}`, 'Feito com carinho no Capimimo');
      const backSub = el('p', 'cb-sub', `${sender} & ${recipient} · ✨ ${state.secretsFound.size}/10 segredos descobertos`);
      const storyBtn = el('button', 'cb-btn', 'Baixar Lembrança para Stories');
      storyBtn.type = 'button';
      storyBtn.addEventListener('click', () => {
        audio.playPop();
        downloadAlbumStoryCard();
      });
      const viralBtn = el('a', 'cb-btn gold', `Criar um álbum de volta para ${sender} →`);
      viralBtn.href = `https://capimimo.com.br/?criar=1&para=${encodeURIComponent(sender)}`;
      viralBtn.target = '_blank';
      viralBtn.rel = 'noopener noreferrer';
      book.append(el('span', 'cb-cover-kicker', 'CONTRACAPA'), seal, msg, backSub, storyBtn, viralBtn);
      wrap.append(book);
    }
    stage.replaceChildren(wrap);
  }

  function renderSpread() {
    bottomNav.style.visibility = 'visible';
    sumarioBtn.hidden = false;
    secretChip.hidden = false;
    secretChip.textContent = `✨ ${state.secretsFound.size}/10`;
    const sp = BOOK_SPREADS[state.spreadIndex];
    const mob = isMobile();
    prevBtn.disabled = false;
    nextBtn.disabled = false;
    indicator.textContent = mob
      ? `Página ${state.spreadIndex * 2 + state.mobileSide + 1} de 24 · ${sp.title}`
      : `Páginas ${sp.pages} / 24 · ${sp.title}`;

    const shell = el('div', 'cb-book-shell');
    if (state.turning) shell.classList.add(`is-turning-${state.turning}`);

    let left, right;
    const idx = state.spreadIndex;

    if (idx === 0) {
      // SPREAD 1: Ex-Libris & Sumário
      left = makePageShell('left', false, '01');
      const card = el('div', 'cb-exlibris-card');
      const seal = el('div', 'cb-exlibris-seal');
      const sImg = el('img'); sImg.src = asset('/assets/favicon.webp'); sImg.alt = '';
      seal.append(sImg);
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 220 26');
      svg.setAttribute('width', '180');
      svg.setAttribute('height', '22');
      svg.classList.add('cb-svg-draw');
      svg.innerHTML = '<path d="M10 13 Q60 2 110 13 T210 13" fill="none" stroke="#d92d58" stroke-width="2.2" stroke-linecap="round"/>';
      card.append(
        el('p', 'cb-eyebrow', 'EX-LIBRIS · EXEMPLAR ÚNICO'),
        seal,
        el('h2', 'cb-h2', recipient),
        svg,
        el('p', 'cb-sub', `Um presente exclusivo preparado por ${sender}`),
        el('strong', '', `${mode.label} · Nº 001`)
      );
      left.inner.append(card);

      right = makePageShell('right', false, '02');
      right.inner.append(makeHead('CAPÍTULOS', 'Sumário do Álbum', 'Toque em qualquer capítulo para saltar direto'));
      const sumGrid = el('div', 'cb-sumario-list');
      BOOK_SPREADS.forEach((item, sIdx) => {
        const b = el('button', 'cb-sumario-item');
        b.type = 'button';
        b.append(el('span', 'cb-sumario-roman', item.roman), el('span', '', item.title));
        b.addEventListener('click', () => {
          audio.playPage();
          state.spreadIndex = sIdx;
          state.mobileSide = 0;
          render();
        });
        sumGrid.append(b);
      });
      right.inner.append(sumGrid);
    } else if (idx === 1) {
      // SPREAD 2: Split-Flap Counter & Wax Envelope
      left = makePageShell('left', false, '03', '/assets/dioramas/clock-dawn.webp');
      left.inner.append(makeHead('TEMPO EM MOVIMENTO', mode.counterLabel, `Desde ${specialDate.split('-').reverse().join('/')}`));
      const clockSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      clockSvg.setAttribute('viewBox', '0 0 80 80');
      clockSvg.classList.add('cb-clock-svg');
      clockSvg.innerHTML = '<circle cx="40" cy="40" r="34" fill="#fffaf0" stroke="#9e7540" stroke-width="3"/><circle cx="40" cy="40" r="28" fill="none" stroke="#e6a832" stroke-dasharray="2 5" stroke-width="1.5"/><line x1="40" y1="40" x2="40" y2="22" stroke="#241914" stroke-width="2.8" stroke-linecap="round"/><line class="cb-sec-hand" x1="40" y1="40" x2="58" y2="40" stroke="#d92d58" stroke-width="2" stroke-linecap="round"/><circle cx="40" cy="40" r="3.5" fill="#d92d58"/>';
      const flapGrid = el('div', 'cb-splitflap-grid');
      const units = ['years', 'months', 'days', 'hours', 'minutes', 'seconds'];
      const labels = ['ANOS', 'MESES', 'DIAS', 'HORAS', 'MIN', 'SEG'];
      const valEls = {};
      units.forEach((u, i) => {
        const box = el('div', 'cb-flap-unit');
        const v = el('span', 'cb-flap-val', '00');
        valEls[u] = v;
        box.append(v, el('span', 'cb-flap-lbl', labels[i]));
        flapGrid.append(box);
      });
      const updateClock = () => {
        const span = computeSpan(specialDate);
        units.forEach((u) => {
          const next = String(span[u]).padStart(2, '0');
          if (valEls[u].textContent !== next) {
            valEls[u].textContent = next;
            valEls[u].classList.remove('tick');
            void valEls[u].offsetWidth;
            valEls[u].classList.add('tick');
          }
        });
        const secHand = clockSvg.querySelector('.cb-sec-hand');
        if (secHand) {
          const deg = span.seconds * 6 - 90;
          const rad = (deg * Math.PI) / 180;
          secHand.setAttribute('x2', String(40 + Math.cos(rad) * 24));
          secHand.setAttribute('y2', String(40 + Math.sin(rad) * 24));
        }
      };
      updateClock();
      clockTimer = setInterval(updateClock, 1000);
      left.inner.append(clockSvg, flapGrid, el('p', 'cb-sub', 'Cada segundo confirma o quanto essa história vale a pena.'));

      right = makePageShell('right', false, '04');
      right.inner.append(makeHead('CORREIO DA CAPIVARA', 'Uma carta pra você', 'Toque no lacre vermelho para abrir'));
      const envStage = el('div', 'cb-envelope-stage');
      const capiMail = el('div', `cb-capi-mail${state.letterOpen ? ' is-open' : ''}`);
      capiMail.style.backgroundImage = `url("${asset('/assets/capi-letter-sprite.webp')}")`;
      const env = el('div', `cb-wax-envelope${state.letterOpen ? ' is-open' : ''}`);
      const sealBtn = el('button', 'cb-wax-seal', '♥');
      sealBtn.type = 'button';
      sealBtn.setAttribute('aria-label', 'Abrir envelope lacrado');
      env.append(sealBtn, el('div', '', `De ${sender} para ${recipient}`));
      if (state.letterOpen) {
        env.append(el('div', 'cb-letter-scroll', letterText));
      } else {
        env.append(el('p', 'cb-sub', 'Toque para romper o lacre de cera'));
      }
      env.addEventListener('click', () => {
        audio.playPop();
        state.letterOpen = !state.letterOpen;
        if (state.letterOpen) unlockSecret('letter', right.page, 'gold');
        render();
      });
      envStage.append(capiMail, env);
      right.inner.append(envStage);
    } else if (idx === 2) {
      // SPREAD 3: Star Map & Moon
      left = makePageShell('left', true, '05', '/assets/dioramas/celestial-night.webp');
      left.inner.append(makeHead('ASTRONOMIA AFETIVA', 'O céu daquele dia', `${city} · Toque numa constelação ou no céu`));
      const skyStage = el('div', 'cb-sky-stage');
      const astrolabe = el('div', 'cb-astrolabe');
      const wheel = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      wheel.setAttribute('viewBox', '0 0 260 260');
      wheel.classList.add('cb-sky-wheel');
      const constData = [
        { id: 'c1', name: 'Constelação do Encontro', d: 'M55 95 L90 72 L122 105 L95 135 Z' },
        { id: 'c2', name: 'Constelação do Carinho', d: 'M145 62 L185 84 L170 122 L205 148' },
        { id: 'c3', name: 'Constelação da Promessa', d: 'M72 178 L112 162 L146 196 L188 182' }
      ];
      wheel.innerHTML = `<circle cx="130" cy="130" r="118" fill="none" stroke="rgba(255,224,150,0.22)" stroke-dasharray="3 5"/>` +
        constData.map((c) => `<path data-cid="${c.id}" class="cb-constellation-line${state.litConstellations.has(c.id) ? ' is-lit' : ''}" d="${c.d}"/>`).join('') +
        Array.from({ length: 32 }, (_, i) => `<circle cx="${20 + (i * 53) % 220}" cy="${20 + (i * 71) % 220}" r="${0.9 + (i % 3) * 0.6}" fill="#fff7d8" opacity="${0.45 + (i % 4) * 0.14}"/>`).join('');
      astrolabe.append(wheel);
      const infoPill = el('div', 'cb-info-pill', state.litConstellations.size ? `Constelações acesas: ${state.litConstellations.size}/3 · Toque no céu para estrelas cadentes` : 'Toque para acender constelações e lançar estrelas cadentes');
      astrolabe.addEventListener('click', (e) => {
        audio.playSparkle();
        const rect = astrolabe.getBoundingClientRect();
        const star = el('span', 'cb-shooting-star');
        star.style.left = `${e.clientX - rect.left - 30}px`;
        star.style.top = `${e.clientY - rect.top}px`;
        astrolabe.append(star);
        setTimeout(() => star.remove(), 800);
        const nextUnlit = constData.find((c) => !state.litConstellations.has(c.id));
        if (nextUnlit) {
          state.litConstellations.add(nextUnlit.id);
          wheel.querySelector(`[data-cid="${nextUnlit.id}"]`)?.classList.add('is-lit');
          infoPill.textContent = `${nextUnlit.name} iluminada! (${state.litConstellations.size}/3)`;
          unlockSecret('sky', astrolabe, 'stars');
          if (state.litConstellations.size === 3) {
            [120, 260].forEach((delay, si) => setTimeout(() => {
              const m = el('span', 'cb-shooting-star');
              m.style.left = `${40 + si * 70}px`;
              m.style.top = `${55 + si * 40}px`;
              astrolabe.append(m);
              setTimeout(() => m.remove(), 800);
            }, delay));
          }
        }
      });
      skyStage.append(astrolabe, infoPill);
      left.inner.append(skyStage);

      right = makePageShell('right', true, '06', '/assets/dioramas/celestial-night.webp');
      const moon = computeMoonPhase(specialDate);
      right.inner.append(makeHead('FASE LUNAR REAL', 'A lua naquela noite', 'Calculada automaticamente pela sua data'));
      const moonWrap = el('div', 'cb-sky-stage');
      const moonBtn = el('button', 'cb-moon-disc');
      moonBtn.type = 'button';
      moonBtn.setAttribute('aria-label', 'Revelar fase da lua');
      const shadow = el('div', 'cb-moon-shadow');
      const shiftPct = Math.round((moon.illumination / 100) * 86);
      shadow.style.transform = `translateX(${moon.phase < 0.5 ? -shiftPct : shiftPct}%)`;
      moonBtn.append(shadow);
      const moonInfo = el('div', 'cb-info-pill', state.moonRevealed ? `${moon.name} · ${moon.illumination}% iluminada em ${specialDate.split('-').reverse().join('/')}` : 'Toque na lua para revelar a iluminação exata dessa noite');
      moonBtn.addEventListener('click', () => {
        audio.playPop();
        state.moonRevealed = true;
        moonInfo.textContent = `${moon.name} · ${moon.illumination}% iluminada em ${specialDate.split('-').reverse().join('/')}`;
      });
      moonWrap.append(moonBtn, moonInfo);
      right.inner.append(moonWrap);
    } else if (idx === 3) {
      // SPREAD 4: 3D Polaroid Mural & Photo Booth
      left = makePageShell('left', false, '07', '/assets/dioramas/cafe-atelier.webp');
      left.inner.append(makeHead('ATELIÊ DO CAFÉ', 'O nosso mural', 'Toque em qualquer polaroid para ler o verso'));
      const mural = el('div', 'cb-mural-grid');
      for (let i = 0; i < 4; i++) {
        const p = photoPool[i];
        const card = el('div', `cb-polaroid-flip${state.flippedPolaroids.has(i) ? ' is-flipped' : ''}`);
        const inner = el('div', 'cb-polaroid-inner');
        const front = el('div', 'cb-polaroid-face');
        const img = el('img'); img.src = p.src; img.alt = p.caption;
        front.append(img);
        const back = el('div', 'cb-polaroid-face cb-polaroid-back');
        back.append(el('strong', '', `#${i + 1} · ${p.caption}`), el('small', '', `Guardado por ${sender}`));
        inner.append(front, back);
        card.append(inner);
        card.addEventListener('click', () => {
          audio.playPage();
          if (state.flippedPolaroids.has(i)) state.flippedPolaroids.delete(i);
          else state.flippedPolaroids.add(i);
          card.classList.toggle('is-flipped');
        });
        mural.append(card);
      }
      left.inner.append(mural);

      right = makePageShell('right', false, '08');
      right.inner.append(makeHead('LEMBRANÇA INSTANTÂNEA', 'Cabine de Fotos', 'Toque no botão para revelar as tiras'));
      const booth = el('div', 'cb-booth-box');
      booth.append(el('span', 'cb-booth-marquee', mode.boothSign));
      const strips = el('div', 'cb-booth-strips');
      const renderStrips = () => {
        strips.replaceChildren();
        if (!state.boothStrips) {
          strips.append(el('p', 'cb-sub', 'Clique abaixo para disparar o flash e imprimir suas 2 tiras'));
          return;
        }
        for (let s = 0; s < 2; s++) {
          const strip = el('div', 'cb-photo-strip');
          for (let k = 0; k < 4; k++) {
            const img = el('img');
            img.src = photoPool[(s * 4 + k) % photoPool.length].src;
            img.alt = '';
            strip.append(img);
          }
          strip.append(el('span', '', s === 0 ? `${sender} & ${recipient}` : 'CAPIMIMO'));
          strips.append(strip);
        }
      };
      renderStrips();
      const snapBtn = el('button', 'cb-btn gold', state.boothStrips ? 'Tirar novas fotos' : 'Bater fotos na cabine');
      snapBtn.type = 'button';
      snapBtn.addEventListener('click', () => {
        audio.playShutter();
        const flash = el('div', 'cb-flash-overlay');
        right.page.append(flash);
        setTimeout(() => flash.remove(), 460);
        state.boothStrips++;
        snapBtn.textContent = 'Tirar novas fotos';
        renderStrips();
        unlockSecret('booth', right.page, 'hearts');
      });
      booth.append(strips, snapBtn);
      right.inner.append(booth);
    } else if (idx === 4) {
      // SPREAD 5: Lantern River & Light Table
      left = makePageShell('left', true, '09', '/assets/dioramas/lantern-river.webp');
      left.inner.append(makeHead('FESTIVAL DE LUZ', 'Mil lanternas no céu', 'Toque no rio para soltar lanternas de desejo'));
      const sky = el('div', 'cb-lantern-sky cb-river-stage');
      const spawnLantern = (xPct, startBottom = null) => {
        const l = el('span', 'cb-sky-lantern');
        l.style.left = `${xPct}%`;
        if (startBottom !== null) l.style.setProperty('--start-b', `${startBottom}%`);
        sky.append(l);
        setTimeout(() => l.remove(), 6600);
      };
      spawnLantern(32);
      spawnLantern(68);
      const lBtn = el('button', 'cb-btn gold', 'Acender e soltar lanterna');
      lBtn.type = 'button';
      const triggerLantern = (e) => {
        audio.playSparkle();
        let xPct = 18 + Math.random() * 64;
        let bPct = null;
        if (e && e.currentTarget === sky) {
          const r = sky.getBoundingClientRect();
          if (r.width && r.height) {
            xPct = Math.max(10, Math.min(90, ((e.clientX - r.left) / r.width) * 100));
            bPct = Math.max(6, Math.min(62, ((r.bottom - e.clientY) / r.height) * 100));
          }
        }
        spawnLantern(xPct, bPct);
        unlockSecret('lantern', left.page, 'gold');
      };
      sky.addEventListener('click', triggerLantern);
      lBtn.addEventListener('click', () => triggerLantern(null));
      left.inner.append(sky, el('div', 'cb-center-row', '').appendChild(lBtn).parentElement || lBtn);

      right = makePageShell('right', false, '10');
      right.inner.append(makeHead('ESTÚDIO DE LUZ', 'Mesa de Slides 35mm', 'Toque em qualquer slide para ampliar contra a luz'));
      const ltGrid = el('div', 'cb-lighttable-grid');
      const capBox = el('div', 'cb-slide-caption-box', `Slide #${state.activeSlide + 1}: ${photoPool[state.activeSlide].caption}`);
      for (let i = 0; i < 6; i++) {
        const m = el('button', `cb-slide-mount${state.activeSlide === i ? ' is-active' : ''}`);
        m.type = 'button';
        const im = el('img'); im.src = photoPool[i + 2].src; im.alt = photoPool[i + 2].caption;
        m.append(im);
        m.addEventListener('click', () => {
          audio.playPop();
          state.activeSlide = i;
          ltGrid.querySelectorAll('.cb-slide-mount').forEach((n, ni) => n.classList.toggle('is-active', ni === i));
          capBox.textContent = `Slide #${i + 1}: ${photoPool[i + 2].caption}`;
        });
        ltGrid.append(m);
      }
      right.inner.append(ltGrid, capBox);
    } else if (idx === 5) {
      // SPREAD 6: Reason Jar & Music Box
      left = makePageShell('left', false, '11');
      left.inner.append(makeHead('DOSES DIÁRIAS', mode.reasonsTitle, mode.reasonsSub));
      const jarWrap = el('div', 'cb-jar-wrap');
      const jarBtn = el('button', 'cb-jar-btn');
      jarBtn.type = 'button';
      jarBtn.setAttribute('aria-label', 'Sacudir o pote para sortear um motivo');
      jarBtn.append(el('span', 'cb-jar-cork'));
      for (let i = 0; i < 10; i++) jarBtn.append(el('span', 'cb-jar-scroll'));
      const note = el('div', 'cb-reason-note', state.reasonIndex >= 0 ? `#${state.reasonIndex + 1}/12 — "${mode.reasons[state.reasonIndex]}"` : 'Toque no pote de vidro para tirar um bilhetinho');
      const pullReason = () => {
        audio.playPop();
        jarBtn.classList.remove('shake');
        void jarBtn.offsetWidth;
        jarBtn.classList.add('shake');
        state.reasonIndex = (state.reasonIndex + 1) % mode.reasons.length;
        note.textContent = `#${state.reasonIndex + 1}/12 — "${mode.reasons[state.reasonIndex]}"`;
      };
      jarBtn.addEventListener('click', pullReason);
      const drawBtn = el('button', 'cb-btn primary', 'Sortear próximo motivo');
      drawBtn.type = 'button';
      drawBtn.addEventListener('click', pullReason);
      jarWrap.append(jarBtn, note, drawBtn);
      left.inner.append(jarWrap);

      right = makePageShell('right', false, '12');
      right.inner.append(makeHead('MELODIA DE RELÍQUIA', 'Caixinha de Música', 'Gire a manivela para ouvir o carrilhão'));
      const mb = el('div', `cb-musicbox-card${state.musicBoxPlaying ? ' is-playing' : ''}`);
      const gears = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      gears.setAttribute('viewBox', '0 0 120 82');
      gears.classList.add('cb-gears-svg');
      gears.innerHTML = '<g class="cb-gear-1"><circle cx="42" cy="41" r="24" fill="#e6a832" stroke="#fff3cf" stroke-width="3" stroke-dasharray="8 4"/><circle cx="42" cy="41" r="8" fill="#3c2113"/></g><g class="cb-gear-2"><circle cx="82" cy="41" r="18" fill="#f3c46b" stroke="#fff3cf" stroke-width="2.5" stroke-dasharray="6 4"/><circle cx="82" cy="41" r="6" fill="#3c2113"/></g>';
      const crankBtn = el('button', 'cb-btn gold', 'Girar manivela e tocar');
      crankBtn.type = 'button';
      crankBtn.addEventListener('click', () => {
        audio.unlock();
        audio.playMusicBox();
        state.musicBoxPlaying = true;
        mb.classList.add('is-playing');
        unlockSecret('musicbox', right.page, 'stars');
        setTimeout(() => {
          state.musicBoxPlaying = false;
          mb.classList.remove('is-playing');
        }, 1800);
      });
      mb.append(gears, el('strong', '', `${sender} & ${recipient}`), el('small', '', 'Notas cristalinas sintetizadas ao vivo'), crankBtn);
      right.inner.append(mb);
    } else if (idx === 6) {
      // SPREAD 7: Abra Quando & Watercolor Canvas
      left = makePageShell('left', true, '13', '/assets/dioramas/hearth-parlor.webp');
      const envHead = makeHead('EMERGÊNCIA DO CORAÇÃO', 'Abra quando…', `Cartinhas preparadas (${state.openedEnvelopes.size}/6 abertas)`);
      const envSub = envHead.querySelector('.cb-sub');
      left.inner.append(envHead);
      const envGrid = el('div', 'cb-openwhen-grid');
      const envRead = el('div', 'cb-info-pill', state.openedEnvText || 'Escolha um dos 6 envelopes acima para ler');
      mode.openWhen.forEach((item, eIdx) => {
        const b = el('button', `cb-mini-env${state.openedEnvelopes.has(eIdx) ? ' is-opened' : ''}`, `✉ ${item.title}`);
        b.type = 'button';
        b.addEventListener('click', () => {
          audio.playPop();
          state.openedEnvelopes.add(eIdx);
          b.classList.add('is-opened');
          state.openedEnvText = `${item.title}: "${item.body}"`;
          envRead.textContent = state.openedEnvText;
          if (envSub) envSub.textContent = `Cartinhas preparadas (${state.openedEnvelopes.size}/6 abertas)`;
          unlockSecret('openwhen', left.page, 'hearts');
        });
        envGrid.append(b);
      });
      left.inner.append(envGrid, envRead);

      right = makePageShell('right', true, '14', '/assets/dioramas/hearth-parlor.webp');
      right.inner.append(makeHead('ATELIÊ DE AQUARELA', 'O Nosso Retrato', 'Passe o dedo ou mouse para revelar a pintura'));
      const easel = el('div', 'cb-easel-wrap');
      const photo = el('img', 'cb-easel-photo');
      photo.src = photoPool[1].src;
      photo.alt = 'Retrato pintado';
      const canvas = el('canvas', 'cb-easel-canvas');
      canvas.width = 400;
      canvas.height = 300;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#efe2cd';
        ctx.fillRect(0, 0, 400, 300);
        ctx.fillStyle = '#9e7540';
        ctx.font = 'bold 16px Nunito, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Pinte aqui para revelar o retrato', 200, 152);
        let drawing = false;
        const paintAt = (clientX, clientY) => {
          const r = canvas.getBoundingClientRect();
          const x = ((clientX - r.left) / r.width) * 400;
          const y = ((clientY - r.top) / r.height) * 300;
          ctx.globalCompositeOperation = 'destination-out';
          ctx.beginPath();
          ctx.arc(x, y, 28, 0, Math.PI * 2);
          ctx.fill();
        };
        canvas.addEventListener('pointerdown', (e) => { e.stopPropagation(); drawing = true; paintAt(e.clientX, e.clientY); });
        canvas.addEventListener('pointermove', (e) => { if (drawing) { e.stopPropagation(); paintAt(e.clientX, e.clientY); } });
        canvas.addEventListener('pointerup', () => { drawing = false; });
        canvas.addEventListener('pointerleave', () => { drawing = false; });
      }
      const revealPaintBtn = el('button', 'cb-btn gold', 'Pintar tudo com pincel mágico');
      revealPaintBtn.type = 'button';
      revealPaintBtn.addEventListener('click', () => {
        audio.playSparkle();
        if (ctx) ctx.clearRect(0, 0, 400, 300);
      });
      easel.append(photo, canvas);
      right.inner.append(easel, revealPaintBtn);
    } else if (idx === 7) {
      // SPREAD 8: Scratch Card & Dark Room Flashlight
      left = makePageShell('left', false, '15');
      left.inner.append(makeHead('SURPRESAS OCULTAS', 'Raspadinha Capimimo', 'Raspe as 4 caixinhas douradas para resgatar'));
      const sGrid = el('div', 'cb-scratch-grid');
      const canvases = [];
      mode.scratchPrizes.forEach((prize, pIdx) => {
        const cell = el('div', 'cb-scratch-cell', prize);
        const cv = el('canvas', 'cb-scratch-canvas');
        cv.width = 220;
        cv.height = 110;
        const ctx = cv.getContext('2d');
        if (ctx && !state.scratchedCells.has(pIdx)) {
          const grad = ctx.createLinearGradient(0, 0, 220, 110);
          grad.addColorStop(0, '#f7d57a');
          grad.addColorStop(0.5, '#d89b2b');
          grad.addColorStop(1, '#f7d57a');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 220, 110);
          ctx.fillStyle = '#3c2113';
          ctx.font = 'bold 14px Nunito, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('★ RASPE AQUI ★', 110, 60);
          let scratching = false;
          const scratchAt = (cx, cy) => {
            const r = cv.getBoundingClientRect();
            const x = ((cx - r.left) / r.width) * 220;
            const y = ((cy - r.top) / r.height) * 110;
            ctx.globalCompositeOperation = 'destination-out';
            ctx.beginPath();
            ctx.arc(x, y, 22, 0, Math.PI * 2);
            ctx.fill();
            const firstCell = !state.scratchedCells.has(pIdx);
            state.scratchedCells.add(pIdx);
            if (firstCell) unlockSecret('scratch', left.page, 'confetti');
          };
          cv.addEventListener('pointerdown', (e) => { e.stopPropagation(); audio.playPop(); scratching = true; scratchAt(e.clientX, e.clientY); });
          cv.addEventListener('pointermove', (e) => { if (scratching) { e.stopPropagation(); scratchAt(e.clientX, e.clientY); } });
          cv.addEventListener('pointerup', () => { scratching = false; });
        }
        canvases.push(cv);
        cell.append(cv);
        sGrid.append(cell);
      });
      const scratchAll = el('button', 'cb-btn primary', 'Raspar todos os prêmios');
      scratchAll.type = 'button';
      scratchAll.addEventListener('click', () => {
        audio.playSuccess();
        canvases.forEach((cv, i) => {
          state.scratchedCells.add(i);
          cv.getContext('2d')?.clearRect(0, 0, cv.width, cv.height);
        });
        unlockSecret('scratch', left.page, 'confetti');
      });
      left.inner.append(sGrid, scratchAll);

      right = makePageShell('right', true, '16');
      right.inner.append(makeHead('REVELAÇÃO NO ESCURO', 'Lanterna dos Segredos', 'Mova o dedo ou mouse para iluminar os bilhetes'));
      const darkroom = el('div', 'cb-darkroom');
      mode.darkSecrets.forEach((sec) => darkroom.append(el('div', 'cb-darkroom-note', sec)));
      const mask = el('div', 'cb-darkroom-mask');
      darkroom.append(mask);
      const moveLight = (e) => {
        const r = darkroom.getBoundingClientRect();
        mask.style.setProperty('--fx', `${((e.clientX - r.left) / r.width) * 100}%`);
        mask.style.setProperty('--fy', `${((e.clientY - r.top) / r.height) * 100}%`);
      };
      darkroom.addEventListener('pointermove', moveLight);
      darkroom.addEventListener('pointerdown', (e) => { e.stopPropagation(); moveLight(e); });
      right.inner.append(darkroom);
    } else if (idx === 8) {
      // SPREAD 9: Playing Cards & Capivara Arcade
      left = makePageShell('left', false, '17');
      left.inner.append(makeHead('SORTE NA VIDA', 'Baralho das Memórias', 'Toque em embaralhar para misturar suas cartas'));
      const felt = el('div', 'cb-cards-felt');
      const cardLabels = ['A ♥', 'K ♥', 'Q ♥', 'J ♥', '10 ♥', '7 ♥'];
      let order = [0, 1, 2, 3, 4, 5];
      const paintCards = () => {
        felt.replaceChildren();
        order.forEach((idxPhoto, pos) => {
          const c = el('div', `cb-play-card${state.shuffling ? ' is-shuffling' : ''}`);
          const im = el('img'); im.src = photoPool[idxPhoto + 4].src; im.alt = '';
          c.append(im, el('span', '', cardLabels[pos]));
          felt.append(c);
        });
      };
      paintCards();
      const shufBtn = el('button', 'cb-btn primary', 'Embaralhar cartas');
      shufBtn.type = 'button';
      shufBtn.addEventListener('click', () => {
        audio.playPage();
        state.shuffling = true;
        order = [...order].sort(() => Math.random() - 0.5);
        paintCards();
        setTimeout(() => { state.shuffling = false; paintCards(); }, 260);
      });
      left.inner.append(felt, shufBtn);

      right = makePageShell('right', true, '18', '/assets/dioramas/carnival-capivara.webp');
      right.inner.append(makeHead('PARQUE CAPIMIMO', 'Lojinha & Mini-Game', 'Capture corações em 10s e troque por vales reais'));
      const arc = el('div', 'cb-arcade-stage');
      const hud = el('div', 'cb-center-row');
      const scoreBadge = el('span', 'cb-info-pill', `Tíquetes: ${state.arcadeScore} · Tempo: ${state.arcadeTime}s`);
      hud.append(scoreBadge);
      const arena = el('div', 'cb-arcade-arena');
      const startArcBtn = el('button', 'cb-btn gold', state.arcadeActive ? 'Jogando…' : 'Jogar 10s (ganhar tíquetes)');
      startArcBtn.type = 'button';
      const vRow = el('div', 'cb-vouchers-row');
      const paintVouchers = () => {
        vRow.replaceChildren();
        mode.vouchers.forEach((v, vi) => {
          const got = state.redeemedVouchers.has(vi);
          const vb = el('button', `cb-voucher-chip${got ? ' is-redeemed' : ''}`, got ? `✓ ${v.label}` : `${v.label} (${v.cost}🎟)`);
          vb.type = 'button';
          vb.addEventListener('click', () => {
            if (!got && state.arcadeScore >= v.cost) {
              audio.playSuccess();
              state.arcadeScore -= v.cost;
              state.redeemedVouchers.add(vi);
              scoreBadge.textContent = `Tíquetes: ${state.arcadeScore} · Tempo: ${state.arcadeTime}s`;
              paintVouchers();
            } else if (!got) {
              audio.playPop();
              scoreBadge.textContent = `Faltam tíquetes (${state.arcadeScore}/${v.cost}) — jogue acima!`;
            }
          });
          vRow.append(vb);
        });
      };
      paintVouchers();
      startArcBtn.addEventListener('click', () => {
        if (state.arcadeActive) return;
        audio.unlock();
        state.arcadeActive = true;
        state.arcadeTime = 10;
        startArcBtn.disabled = true;
        startArcBtn.textContent = 'Toque nos ♥ que aparecem!';
        unlockSecret('arcade', right.page, 'gold');
        const spawnTarget = () => {
          arena.replaceChildren();
          const t = el('button', 'cb-arcade-target', '♥');
          t.type = 'button';
          t.style.left = `${16 + Math.random() * 68}%`;
          t.style.top = `${22 + Math.random() * 56}%`;
          t.addEventListener('click', () => {
            audio.playPop();
            state.arcadeScore += 2;
            scoreBadge.textContent = `Tíquetes: ${state.arcadeScore} · Tempo: ${state.arcadeTime}s`;
            unlockSecret('arcade', arena, 'gold');
            paintVouchers();
            spawnTarget();
          });
          arena.append(t);
        };
        spawnTarget();
        arcadeTimer = setInterval(() => {
          state.arcadeTime--;
          scoreBadge.textContent = `Tíquetes: ${state.arcadeScore} · Tempo: ${state.arcadeTime}s`;
          if (state.arcadeTime <= 0) {
            clearInterval(arcadeTimer);
            arcadeTimer = null;
            state.arcadeActive = false;
            arena.replaceChildren(el('p', 'cb-sub', `Fim de rodada! Você acumulou ${state.arcadeScore} tíquetes.`));
            startArcBtn.disabled = false;
            startArcBtn.textContent = 'Jogar novamente';
          }
        }, 1000);
      });
      arc.append(hud, arena, startArcBtn, vRow);
      right.inner.append(arc);
    } else if (idx === 9) {
      // SPREAD 10: Adventure Globe & Time Capsule
      left = makePageShell('left', false, '19', '/assets/dioramas/oak-sunset.webp');
      left.inner.append(makeHead('NOSSOS CAMINHOS', 'Onde já fomos & próximos destinos', 'Toque nos pinos numerados do mapa'));
      const gBox = el('div', 'cb-globe-box');
      const pins = [
        { title: '1 · Onde tudo começou', note: `${city} — o ponto de partida da nossa história.` },
        { title: '2 · Nosso lugar favorito', note: 'Onde a conversa flui e o tempo passa sem a gente perceber.' },
        { title: '3 · A viagem inesquecível', note: 'Fotos tremidas, risadas no caminho e vontade de voltar.' },
        { title: '4 · Próximo destino', note: 'Mala pronta para a próxima aventura juntos!' }
      ];
      const pinNote = el('p', 'cb-sub', pins[state.activePin].note);
      const pinsRow = el('div', 'cb-pins-row');
      pins.forEach((p, pi) => {
        const pb = el('button', `cb-btn${state.activePin === pi ? ' primary' : ''}`, p.title);
        pb.type = 'button';
        pb.addEventListener('click', () => {
          audio.playPop();
          state.activePin = pi;
          pinsRow.querySelectorAll('.cb-btn').forEach((n, ni) => n.classList.toggle('primary', ni === pi));
          pinNote.textContent = p.note;
        });
        pinsRow.append(pb);
      });
      gBox.append(el('strong', '', pins[state.activePin].title), pinNote, pinsRow);
      left.inner.append(gBox);

      right = makePageShell('right', false, '20', '/assets/dioramas/oak-sunset.webp');
      right.inner.append(makeHead('PARA O FUTURO', 'Cápsula do Tempo', 'Escreva 3 desejos e guarde sob o carvalho'));
      const cap = el('div', 'cb-capsule-box');
      mode.capsulePrompts.forEach((pr, ci) => {
        const inp = el('input');
        inp.placeholder = pr;
        inp.value = state.capsuleWishes[ci] || '';
        inp.addEventListener('input', () => { state.capsuleWishes[ci] = inp.value; });
        cap.append(inp);
      });
      const capBtn = el('button', 'cb-btn primary', state.capsuleSaved ? '✓ Cápsula selada sob o carvalho' : 'Selar cápsula do tempo');
      capBtn.type = 'button';
      capBtn.addEventListener('click', () => {
        audio.playSuccess();
        state.capsuleSaved = true;
        capBtn.textContent = '✓ Cápsula selada sob o carvalho';
        unlockSecret('capsule', right.page, 'stars');
      });
      cap.append(capBtn);
      right.inner.append(cap);
    } else if (idx === 10) {
      // SPREAD 11: Trivia & Evasive Proposal Question
      left = makePageShell('left', true, '21', '/assets/dioramas/hearth-parlor.webp');
      left.inner.append(makeHead('DESAFIO DO ÁLBUM', 'Vocês se conhecem?', `Pergunta ${state.triviaIdx + 1} de ${mode.trivia.length}`));
      const tCard = el('div', 'cb-trivia-card');
      const paintTrivia = () => {
        tCard.replaceChildren();
        const item = mode.trivia[state.triviaIdx];
        tCard.append(el('strong', '', item.q));
        const chosen = state.triviaAnswers[state.triviaIdx];
        item.opts.forEach((opt, oi) => {
          const ob = el('button', 'cb-trivia-opt', opt);
          ob.type = 'button';
          if (chosen !== undefined) {
            if (oi === item.a) ob.classList.add('is-right');
            else if (oi === chosen) ob.classList.add('is-wrong');
          }
          ob.addEventListener('click', () => {
            audio.playPop();
            state.triviaAnswers[state.triviaIdx] = oi;
            paintTrivia();
          });
          tCard.append(ob);
        });
        const nextQ = el('button', 'cb-btn primary', state.triviaIdx < mode.trivia.length - 1 ? 'Próxima pergunta →' : 'Voltar à primeira');
        nextQ.type = 'button';
        nextQ.addEventListener('click', () => {
          state.triviaIdx = (state.triviaIdx + 1) % mode.trivia.length;
          paintTrivia();
        });
        tCard.append(nextQ);
      };
      paintTrivia();
      left.inner.append(tCard);

      right = makePageShell('right', true, '22', '/assets/dioramas/hearth-parlor.webp');
      right.inner.append(makeHead('PERGUNTA OFICIAL', 'Momento decisivo', 'Responda com o coração'));
      const prop = el('div', 'cb-proposal-stage');
      const pTitle = el('h3', 'cb-h2', state.proposalAccepted ? mode.proposalYesMsg : mode.proposalQ);
      const row = el('div', 'cb-center-row');
      const yesBtn = el('button', 'cb-btn primary', 'Sim, com certeza! ♥');
      yesBtn.type = 'button';
      const noBtn = el('button', 'cb-btn cb-no-btn', 'Não');
      noBtn.type = 'button';
      noBtn.hidden = state.proposalAccepted;
      const dodge = () => {
        audio.playPop();
        state.noDodges++;
        const dx = (Math.random() - 0.5) * 140;
        const dy = (Math.random() - 0.5) * 80;
        noBtn.style.transform = `translate(${dx}px, ${dy}px)`;
      };
      noBtn.addEventListener('pointerenter', dodge);
      noBtn.addEventListener('click', dodge);
      yesBtn.addEventListener('click', () => {
        audio.playSuccess();
        state.proposalAccepted = true;
        pTitle.textContent = mode.proposalYesMsg;
        noBtn.hidden = true;
      });
      row.append(yesBtn, noBtn);
      prop.append(pTitle, row);
      right.inner.append(prop);
    } else {
      // SPREAD 12: Contract Signature & Padlock
      left = makePageShell('left', false, '23');
      left.inner.append(makeHead('CARTÓRIO AFETIVO', mode.contractTitle, 'Leia as cláusulas e assine abaixo'));
      const sheet = el('div', 'cb-contract-sheet');
      const ol = el('ol');
      mode.clauses.forEach((c) => ol.append(el('li', '', c)));
      const pad = el('canvas', 'cb-sign-pad');
      pad.width = 340;
      pad.height = 84;
      const pCtx = pad.getContext('2d');
      if (pCtx) {
        pCtx.strokeStyle = '#241914';
        pCtx.lineWidth = 2.4;
        pCtx.lineCap = 'round';
        let signing = false;
        const pos = (e) => {
          const r = pad.getBoundingClientRect();
          return { x: ((e.clientX - r.left) / r.width) * 340, y: ((e.clientY - r.top) / r.height) * 84 };
        };
        pad.addEventListener('pointerdown', (e) => { e.stopPropagation(); signing = true; const p = pos(e); pCtx.beginPath(); pCtx.moveTo(p.x, p.y); state.contractSigned = true; });
        pad.addEventListener('pointermove', (e) => { if (signing) { e.stopPropagation(); const p = pos(e); pCtx.lineTo(p.x, p.y); pCtx.stroke(); } });
        pad.addEventListener('pointerup', () => { signing = false; });
      }
      const clr = el('button', 'cb-btn', 'Limpar assinatura');
      clr.type = 'button';
      clr.addEventListener('click', () => { pCtx?.clearRect(0, 0, 340, 84); state.contractSigned = false; });
      sheet.append(ol, el('small', '', `Assinatura de ${recipient}:`), pad, clr);
      left.inner.append(sheet);

      right = makePageShell('right', true, '24', '/assets/dioramas/oak-sunset.webp');
      right.inner.append(makeHead('CAPÍTULO FINAL', 'Cadeado Eterno', 'Feche o cadeado para selar este álbum'));
      const lockBox = el('div', `cb-padlock-stage${state.padlockLocked ? ' is-locked' : ''}`);
      const icon = el('div', 'cb-padlock-icon');
      const lockRing = el('span', 'cb-lock-ring');
      const lockSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      lockSvg.setAttribute('viewBox', '0 0 88 96');
      lockSvg.classList.add('cb-padlock-svg');
      lockSvg.innerHTML = `<defs><linearGradient id="cbBrass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe7a3"/><stop offset="50%" stop-color="#e5a32a"/><stop offset="100%" stop-color="#9b6412"/></linearGradient></defs><path class="cb-shackle" d="M26 42 V27 A18 18 0 0 1 62 27 V42" fill="none" stroke="url(#cbBrass)" stroke-width="8" stroke-linecap="round"/><rect x="16" y="40" width="56" height="46" rx="12" fill="url(#cbBrass)" stroke="#fff2c2" stroke-width="2"/><circle cx="44" cy="59" r="5.5" fill="#2b170b"/><path d="M41.5 62 L46.5 62 L48 73 L40 73 Z" fill="#2b170b"/>`;
      icon.append(lockRing, lockSvg);
      const lockTxt = el('p', 'cb-sub', state.padlockLocked ? mode.lockText : 'Toque abaixo para trancar o cadeado e guardar a chave');
      const lockBtn = el('button', 'cb-btn gold', state.padlockLocked ? 'Cadeado fechado ♥' : 'Fechar cadeado e selar');
      lockBtn.type = 'button';
      lockBtn.addEventListener('click', () => {
        audio.playSuccess();
        state.padlockLocked = true;
        lockBox.classList.add('is-locked');
        lockTxt.textContent = mode.lockText;
        lockBtn.textContent = 'Cadeado fechado ♥';
        unlockSecret('padlock', right.page, 'hearts');
      });
      lockBox.append(icon, el('strong', '', `${sender} & ${recipient}`), lockTxt, lockBtn);
      right.inner.append(lockBox);
    }

    shell.append(left.page, el('div', 'cb-spine-crease'), right.page);
    stage.replaceChildren(shell);
  }

  function stepNext() {
    audio.unlock();
    if (state.view === 'intro') { state.view = 'cover'; audio.playPage(); render(); return; }
    if (state.view === 'cover') { state.view = 'spread'; state.spreadIndex = 0; state.mobileSide = 0; audio.playPage(); render(); return; }
    if (state.view === 'back') return;

    if (isMobile() && state.mobileSide === 0) {
      state.mobileSide = 1;
      audio.playPage();
      render();
      return;
    }
    if (state.spreadIndex < BOOK_SPREADS.length - 1) {
      state.turning = 'next';
      audio.playPage();
      state.spreadIndex++;
      state.mobileSide = 0;
      render();
      setTimeout(() => { state.turning = ''; stage.querySelector('.cb-book-shell')?.classList.remove('is-turning-next'); }, 540);
    } else {
      state.view = 'back';
      audio.playSuccess();
      render();
    }
  }

  function stepPrev() {
    audio.unlock();
    if (state.view === 'intro') return;
    if (state.view === 'cover') { state.view = 'intro'; render(); return; }
    if (state.view === 'back') {
      state.view = 'spread';
      state.spreadIndex = BOOK_SPREADS.length - 1;
      state.mobileSide = isMobile() ? 1 : 0;
      audio.playPage();
      render();
      return;
    }
    if (isMobile() && state.mobileSide === 1) {
      state.mobileSide = 0;
      audio.playPage();
      render();
      return;
    }
    if (state.spreadIndex > 0) {
      state.turning = 'prev';
      audio.playPage();
      state.spreadIndex--;
      state.mobileSide = isMobile() ? 1 : 0;
      render();
      setTimeout(() => { state.turning = ''; stage.querySelector('.cb-book-shell')?.classList.remove('is-turning-prev'); }, 540);
    } else {
      state.view = 'cover';
      audio.playPage();
      render();
    }
  }

  prevBtn.addEventListener('click', stepPrev);
  nextBtn.addEventListener('click', stepNext);

  // Touch swipe navigation on mobile (ignores interactive canvas/input areas)
  let touchX = 0;
  let touchY = 0;
  stage.addEventListener('touchstart', (e) => {
    if (e.target.closest('canvas, input, textarea, .cb-darkroom')) return;
    touchX = e.touches[0].clientX;
    touchY = e.touches[0].clientY;
  }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    if (!touchX) return;
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    touchX = 0;
    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) stepNext();
      else stepPrev();
    }
  }, { passive: true });

  const onKey = (e) => {
    if (e.target.closest('input, textarea')) return;
    if (e.key === 'ArrowRight') stepNext();
    else if (e.key === 'ArrowLeft') stepPrev();
  };
  document.addEventListener('keydown', onKey);

  let resizeLock = isMobile();
  const onResize = () => {
    if (isMobile() !== resizeLock) {
      resizeLock = isMobile();
      render();
    }
  };
  window.addEventListener('resize', onResize);

  function render() {
    clearStepTimers();
    if (state.view === 'intro') renderIntro();
    else if (state.view === 'cover') renderCover(false);
    else if (state.view === 'back') renderCover(true);
    else renderSpread();
    renderSumarioModal();
  }

  render();

  return {
    destroy() {
      clearStepTimers();
      audio.destroy();
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    },
    jumpToSpread(oneBased) {
      state.view = 'spread';
      state.spreadIndex = Math.max(0, Math.min(BOOK_SPREADS.length - 1, oneBased - 1));
      state.mobileSide = 0;
      render();
    }
  };
}
