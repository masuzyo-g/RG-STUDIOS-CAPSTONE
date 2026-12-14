const tiles = [...document.querySelectorAll('.service-tile')];
function activate(tile, on){tiles.forEach(t=>{const active=t===tile&&on;t.classList.toggle('is-active',active);t.querySelector('.tile-toggle').setAttribute('aria-expanded',String(active));});}
tiles.forEach(tile=>{tile.addEventListener('click',e=>{if(e.target.closest('a'))return;activate(tile,!tile.classList.contains('is-active'));});});
document.querySelectorAll('.services-categories a').forEach(link=>link.addEventListener('click',()=>{const tile=document.getElementById(link.hash.slice(1));if(tile)activate(tile,true);}));
