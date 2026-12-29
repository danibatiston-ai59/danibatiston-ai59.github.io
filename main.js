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
