import { buildGiftArchive } from './capimimo-exporter.js';
import { downloadFile, node } from './experience.js';

export async function makeDigitalGift(data, audio) {
  return buildGiftArchive(data, audio);
}

export function initDigitalExport({ getData, getAudio, toast, authorize = async () => true }) {
  const panel = node('section', 'digital-delivery');
  panel.innerHTML = '<h3>Guarde uma cópia para abrir mesmo sem internet.</h3><p>Baixe o presente completo com fotos, páginas animadas e áudio dentro do arquivo. Você pode enviar por arquivo ou publicar por link acima.</p><button class="button primary" type="button">Baixar presente digital</button><p class="digital-export-status" role="status"></p><small>O arquivo abre em qualquer navegador.</small>';
  const bottom = document.querySelector('.customizer-bottom');
  if (bottom) bottom.before(panel);
  else document.body.append(panel);
  const button = panel.querySelector('button');
  const status = panel.querySelector('[role=status]');
  let busy = false;
  button.addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    button.disabled = true;
    status.textContent = 'Conferindo acesso e preparando suas mídias…';
    try {
      if (!await authorize()) {
        status.textContent = 'Download não realizado. Confira o acesso à compra para baixar este presente.';
        return;
      }
      status.textContent = 'Preparando fotos, páginas animadas e áudio…';
      const data = getData();
      const file = await makeDigitalGift(data, getAudio());
      downloadFile('capimimo-presente.html', file);
      status.textContent = 'Presente baixado! Envie o arquivo para abrir no navegador.';
      toast?.('Seu presente digital está pronto para guardar.');
    } catch {
      status.textContent = 'Não foi possível preparar o arquivo. Suas fotos e seu rascunho continuam aqui.';
    } finally {
      busy = false;
      button.disabled = false;
    }
  });
}
