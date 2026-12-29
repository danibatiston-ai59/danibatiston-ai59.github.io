const root = document.documentElement, btn = document.getElementById('lang');
function setLang(en) {
  root.lang = en ? 'en' : 'pt-BR';
  btn.textContent = en ? 'PT' : 'EN';
  document.title = 'Daniela Batiston · ' + (en ? 'Portfolio' : 'Portfólio');
  try { localStorage.setItem('lang', en ? 'en' : 'pt'); } catch (e) {}
}
let saved;
try { saved = localStorage.getItem('lang'); } catch (e) {}
const q = new URLSearchParams(location.search).get('lang');
setLang((q || saved || (navigator.language.startsWith('pt') ? 'pt' : 'en')) === 'en');
btn.addEventListener('click', () => setLang(root.lang !== 'en'));

// escolha entre versão celular e computador (sem escolha, segue o tamanho da tela)
(() => {
  const views = document.querySelector('.views');
  // dentro da moldura de celular não há escolha
  if (new URLSearchParams(location.search).has('frame')) { views.hidden = true; return; }
  const options = views.querySelectorAll('[data-view]');
  const meta = document.querySelector('meta[name=viewport]');
  const phone = Math.min(screen.width, screen.height) <= 820;
  let frame;
  const apply = view => {
    const mobile = view ? view === 'mobile' : phone;
    // no computador, "celular" abre o próprio site numa tela estreita
    const framed = mobile && !phone;
    if (framed && !frame) {
      frame = document.createElement('iframe');
      frame.className = 'phone-frame';
      frame.title = 'Versão celular';
      frame.src = location.pathname + '?frame=1&lang=' + (root.lang === 'en' ? 'en' : 'pt');
      document.body.append(frame);
    } else if (!framed && frame) { frame.remove(); frame = null; }
    root.classList.toggle('phone-mode', framed);
    // no celular, "computador" abre a página larga
    meta.content = phone && !mobile ? 'width=1200' : 'width=device-width,initial-scale=1';
    options.forEach(o => o.setAttribute('aria-pressed', o.dataset.view === (mobile ? 'mobile' : 'desktop')));
  };
  let choice = null;
  try { choice = sessionStorage.getItem('view'); } catch (e) {}
  apply(choice);
  options.forEach(o => o.addEventListener('click', () => {
    try { sessionStorage.setItem('view', o.dataset.view); } catch (e) {}
    apply(o.dataset.view);
  }));
})();

// o LinkedIn recusa o vídeo incorporado quando o site é aberto direto do arquivo
if (location.protocol === 'file:') {
  const video = document.querySelector('.video iframe');
  if (video) video.outerHTML = '<a class="play" href="https://www.linkedin.com/feed/update/urn:li:ugcPost:7494079077600030720/" target="_blank" rel="noopener"><b>▶</b><span class="pt">Assistir no LinkedIn</span><span class="en" lang="en">Watch on LinkedIn</span></a>';
}
