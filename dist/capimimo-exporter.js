/* Capimimo Self-Contained Offline & R2 CSP-Safe Gift Exporter */
import { compressGiftPhotos } from './media-compression.js';
import { COVER_THEMES, BOOK_MODES } from './capimimo-book-engine.js';

const asDataURL = (blob) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = reject;
  reader.readAsDataURL(blob);
});

async function fetchText(path) {
  const r = await fetch(path);
  if (!r.ok) throw Error('Arquivo indisponível: ' + path);
  return r.text();
}

async function fetchDataURL(path) {
  const r = await fetch(path);
  if (!r.ok) return '';
  return asDataURL(await r.blob());
}

function stripModule(source) {
  return source
    .replace(/^import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*/gm, '')
    .replace(/\bexport\s+(?=(?:async\s+)?function|const|let|var|class)/g, '');
}

export async function buildGiftArchive(data = {}, audio = null) {
  const compressed = await compressGiftPhotos(data);
  const isRetro = compressed.format === 'stories' || compressed.productMode === 'retrospectiva';
  const modeKey = BOOK_MODES[compressed.mode] ? compressed.mode : (BOOK_MODES[compressed.relationship] ? compressed.relationship : 'casal');
  const mode = BOOK_MODES[modeKey];
  const coverTheme = COVER_THEMES.find((t) => t.id === compressed.coverTheme) || COVER_THEMES[0];

  const [fontsCssRaw, bookCss, retroCss, bookJs, retroJs] = await Promise.all([
    fetchText('/fonts.css'),
    fetchText('/capimimo-book.css'),
    fetchText('/capimimo-retrospectiva.css'),
    fetchText('/capimimo-book-engine.js'),
    fetchText('/capimimo-retrospectiva.js')
  ]);

  // Inline local fonts as data URLs for sandboxed CSP (font-src data:)
  const fontMatches = [...fontsCssRaw.matchAll(/url\(([^)]+)\)/g)];
  const fontRepls = await Promise.all(fontMatches.map(async (m) => {
    const cleanUrl = m[1].replace(/^['"]|['"]$/g, '');
    const resolved = cleanUrl.startsWith('/') ? cleanUrl : '/' + cleanUrl;
    const dataUrl = await fetchDataURL(resolved);
    return [m[0], dataUrl ? `url(${dataUrl})` : m[0]];
  }));
  let fontCSS = fontsCssRaw;
  for (const [from, to] of fontRepls) fontCSS = fontCSS.replace(from, to);

  // Inline diorama, texture, sprite, and icon assets so CSP (img-src data: blob:) works 100%
  const neededAssets = new Set(['/assets/favicon.webp']);
  if (!isRetro) {
    [
      '/assets/capi-letter-sprite.webp',
      coverTheme.texture,
      '/assets/dioramas/varanda-twilight.webp',
      '/assets/dioramas/clock-dawn.webp',
      '/assets/dioramas/celestial-night.webp',
      '/assets/dioramas/cafe-atelier.webp',
      '/assets/dioramas/lantern-river.webp',
      '/assets/dioramas/hearth-parlor.webp',
      '/assets/dioramas/carnival-capivara.webp',
      '/assets/dioramas/oak-sunset.webp'
    ].forEach((p) => neededAssets.add(p));
  }

  // Ensure any fallback sample photos are also embedded if user uploaded fewer than 4
  const userPhotos = Array.isArray(compressed.photos) ? compressed.photos.filter((p) => p && p.src) : [];
  if (userPhotos.length < 4) {
    mode.samplePhotos.slice(0, 4).forEach((p) => neededAssets.add(p));
  }

  const embeddedAssets = {};
  await Promise.all([...neededAssets].map(async (rel) => {
    const url = await fetchDataURL(rel);
    if (url) embeddedAssets[rel] = url;
  }));

  const resolvedPhotos = await Promise.all(userPhotos.map(async (p) => {
    if (p.src.startsWith('data:')) return p;
    const dUrl = await fetchDataURL(p.src.startsWith('/') ? p.src : '/' + p.src);
    return { ...p, src: dUrl || p.src };
  }));

  let coverPhoto = compressed.coverPhoto || '';
  if (coverPhoto && !coverPhoto.startsWith('data:')) {
    coverPhoto = (await fetchDataURL(coverPhoto.startsWith('/') ? coverPhoto : '/' + coverPhoto)) || coverPhoto;
  }

  const audioUrl = audio?.blob ? await asDataURL(audio.blob) : (compressed.audioUrl || '');

  const payload = {
    draftId: compressed.draftId || '',
    format: compressed.format || (isRetro ? 'stories' : 'livro'),
    productMode: compressed.productMode || (isRetro ? 'retrospectiva' : `album-${modeKey}`),
    mode: modeKey,
    relationship: modeKey,
    sender: compressed.sender || 'Caio',
    recipient: compressed.recipient || 'Bia',
    specialDate: compressed.specialDate || '2023-06-14',
    city: compressed.city || 'Florianópolis, Brasil',
    letter: compressed.letter || compressed.message || '',
    message: compressed.message || compressed.letter || '',
    coverTitle: compressed.coverTitle || '',
    coverTheme: coverTheme.id,
    coverFrame: compressed.coverFrame || 'arch',
    coverFont: compressed.coverFont || 'serif',
    coverPhoto,
    photos: resolvedPhotos,
    audioName: compressed.audioName || '',
    audioUrl,
    embeddedAssets
  };

  const json = JSON.stringify(payload)
    .replaceAll('<', '\\u003c')
    .replaceAll('\u2028', '\\u2028')
    .replaceAll('\u2029', '\\u2029');

  const runtime = [stripModule(bookJs), stripModule(retroJs)]
    .join('\n')
    .replace(/<\/script/gi, '<\\/script');

  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Um mimo para ${String(payload.recipient).replace(/[<>&"]/g, '')} · Capimimo</title><style>html,body,#capimimo-mount{margin:0;padding:0;width:100%;height:100%;min-height:100vh;background:#181116;overflow:hidden}${fontCSS}\n${isRetro ? retroCss : bookCss}</style></head><body><div id="capimimo-mount"></div><script type="application/json" id="capimimo-payload">${json}</script><script>(function(){${runtime}
const gift=JSON.parse(document.getElementById('capimimo-payload').textContent);
const mount=document.getElementById('capimimo-mount');
const isRetro=gift.format==='stories'||gift.productMode==='retrospectiva';
if(isRetro){mountCapimimoRetrospectiva(mount,gift,{});}else{mountCapimimoBook(mount,gift,{});}
if(window.parent!==window){window.parent.postMessage({type:'capimimo:ready'},'*');}
})();</script></body></html>`;

  return new Blob([html], { type: 'text/html;charset=utf-8' });
}
