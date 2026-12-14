const greeting = document.getElementById('greeting');
const words = ['Hola','Bonjour','Hallo','Ciao','Olá','Hello','Namaste','Akwaaba'];
let i = 0;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
if (greeting) setInterval(async () => {
  if (reduced.matches) return;
  if (typeof greeting.animate === 'function') {
    await greeting.animate([{transform:'rotateX(0deg)',opacity:1},{transform:'rotateX(-90deg)',opacity:0}],{duration:220, easing:'ease-in'}).finished;
  }
  i = (i + 1) % words.length;
  greeting.textContent = words[i];
  if (typeof greeting.animate === 'function' && !reduced.matches) greeting.animate([{transform:'rotateX(90deg)',opacity:0},{transform:'rotateX(0deg)',opacity:1}],{duration:280,easing:'ease-out'});
}, 2200);
