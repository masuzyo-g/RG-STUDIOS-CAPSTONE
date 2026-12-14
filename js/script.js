// Shared navigation: controls the header on every page so navigation is consistent.
(()=>{
// Find the menu button; it receives clicks so visitors can open navigation.
const menuButton=document.querySelector('.menu-toggle');
// Find the drawer; its hidden state controls whether links are visible.
const menu=document.querySelector('#site-nav');
// Find the newsletter toggle; it opens the newsletter note.
const plus=document.querySelector('.plus');
// Find the note; hiding it keeps the header uncluttered.
const note=document.querySelector('.newsletter-note');
// Set menu state; update the body class and visibility so CSS and assistive technology agree.
function setMenu(open){document.body.classList.toggle('menu-open',open);menu.hidden=!open;menuButton.setAttribute('aria-expanded',String(open));menuButton.innerHTML=open?'<svg class="rg-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6 12 12M18 6 6 18"/></svg> Close':'<svg class="rg-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg> Menu';}
// Set newsletter state; update visibility and aria-expanded so its state is announced.
function setNewsletter(open){note.hidden=!open;plus.setAttribute('aria-expanded',String(open));}
// Handle menu clicks; toggle the drawer and close the note to avoid overlapping panels.
menuButton.addEventListener('click',()=>{setNewsletter(false);setMenu(menu.hidden);});
// Handle navigation links; close the drawer so the destination is unobstructed.
menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setMenu(false)));
// Handle newsletter clicks; close the drawer and toggle the note to keep one panel open.
plus.addEventListener('click',()=>{setMenu(false);setNewsletter(note.hidden);});
// Handle outside clicks; dismiss open panels so visitors can return to content.
document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!menuButton.contains(e.target))setMenu(false);if(!note.contains(e.target)&&!plus.contains(e.target))setNewsletter(false);});
// Handle Escape; close the open panel and restore focus so keyboard users can exit.
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!menu.hidden){setMenu(false);menuButton.focus();}else if(!note.hidden){setNewsletter(false);plus.focus();}}});
})();
// Home interactions: run only on Home so other pages do not query missing elements.
if(document.querySelector(".project-track")){
// Version 2: carousel navigation, testimonials, and interactive services.
const track=document.querySelector('.project-track');
const cards=[...track.querySelectorAll('.project-card')];
const prev=document.querySelector('.gallery-prev');
const next=document.querySelector('.gallery-next');
const counter=document.querySelector('#gallery-count');
const progress=document.querySelector('#gallery-progress-fill');
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const cardLeft=card=>card.offsetLeft-cards[0].offsetLeft;
function currentProject(){const x=track.scrollLeft;let closest=0;cards.forEach((card,i)=>{if(Math.abs(cardLeft(card)-x)<Math.abs(cardLeft(cards[closest])-x))closest=i;});return closest;}
function updateGallery(){const index=currentProject();counter.textContent=`${String(index+1).padStart(2,'0')} / ${String(cards.length).padStart(2,'0')}`;progress.style.width=`${((index+1)/cards.length)*100}%`;prev.disabled=index===0;next.disabled=index===cards.length-1;}
function goToProject(index){const target=cards[Math.max(0,Math.min(cards.length-1,index))];track.scrollTo({left:cardLeft(target),behavior:reducedMotion.matches?'instant':'smooth'});}
prev.addEventListener('click',()=>goToProject(currentProject()-1));
next.addEventListener('click',()=>goToProject(currentProject()+1));
track.addEventListener('scroll',updateGallery,{passive:true});
track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();goToProject(currentProject()+(e.key==='ArrowRight'?1:-1));}});
window.addEventListener('resize',updateGallery);
// Native horizontal touch scrolling remains enabled; mouse drag adds desktop swiping.
let drag=null;let suppressClick=false;
track.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;drag={x:e.clientX,scroll:track.scrollLeft,moved:false};});
track.addEventListener('pointermove',e=>{if(!drag)return;const delta=e.clientX-drag.x;if(Math.abs(delta)>5){drag.moved=true;track.classList.add('is-dragging');track.scrollLeft=drag.scroll-delta;}});
function endDrag(){if(!drag)return;suppressClick=drag.moved;drag=null;track.classList.remove('is-dragging');if(suppressClick)requestAnimationFrame(()=>setTimeout(()=>{suppressClick=false},0));}
track.addEventListener('pointerup',endDrag);track.addEventListener('pointercancel',endDrag);track.addEventListener('pointerleave',endDrag);
track.addEventListener('click',e=>{if(suppressClick){e.preventDefault();e.stopPropagation();}},{capture:true});
updateGallery();
const galleryObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');galleryObserver.unobserve(entry.target);}});},{threshold:.12});
cards.forEach(card=>galleryObserver.observe(card));
const testimonials=[{"quote": "“Turning ideas into visible, tangible creations.”", "name": "Creative approach", "place": "MASUZYO.G · Design"}, {"quote": "“Connecting visual design with digital technology.”", "name": "Creative direction", "place": "MASUZYO.G · Web design"}, {"quote": "“Exploring new ways to bring imagination into reality.”", "name": "Creative exploration", "place": "MASUZYO.G · Portfolio"}];
let quoteIndex=0;document.querySelector('#next-quote').addEventListener('click',()=>{quoteIndex=(quoteIndex+1)%testimonials.length;const t=testimonials[quoteIndex];document.querySelector('#quote-text').textContent=t.quote;document.querySelector('#quote-name').textContent=t.name;document.querySelector('#quote-place').textContent=t.place;});
const serviceDescriptions=["My name is Masuzyo WKC Gbordzi. Born and raised primarily in Virginia, I have developed a passion for creative expression and design. My interests extend across fashion, graphic design, photography and digital experiences.", "My approach to design is centered around transforming ideas into visible, tangible creations. From clothing, keychains and posters to furniture and digital experiences, my goal is to bring imagination into reality through creative exploration.", "Currently pursuing an associate degree with a specialization in Graphic Design, alongside a Web Design and Development certificate. Working with Adobe Dreamweaver, Visual Studio Code and various web-building platforms to develop my creative and technical abilities.", "Exploring e-commerce, digital marketing and brand development to connect creative work with its intended audience. Combining visual design and digital technology to build meaningful brand identities and online experiences."];
document.querySelectorAll('.service-tab').forEach(tab=>tab.addEventListener('click',()=>{document.querySelectorAll('.service-tab').forEach(other=>{other.classList.remove('active');other.setAttribute('aria-selected','false');other.tabIndex=-1;});tab.classList.add('active');tab.setAttribute('aria-selected','true');tab.tabIndex=0;document.querySelector('#service-description').textContent=serviceDescriptions[Number(tab.dataset.service)];}));

// V6: sliding editorial service tabs. All four tabs update copy, two images,
// project destinations, and oval category links. No dependencies required.
const showcaseData = [
  { paragraphs:["My name is Masuzyo WKC Gbordzi. Born and raised primarily in Virginia, I have developed a passion for creative expression and design.", "My interests extend across fashion, graphic design, photography and digital experiences."], projects:[
    {name:'Pilgrim',category:'Apparel',image:'assets/images/services/service-1.jpg'},
    {name:'Graza',category:'Food & Drink',image:'assets/images/services/service-2.jpg'}
  ]},
  { paragraphs:["My approach to design is centered around transforming ideas into visible, tangible creations.", "From clothing, keychains and posters to furniture and digital experiences, my goal is to bring imagination into reality through creative exploration."], projects:[
    {name:'Comme Si',category:'Apparel',image:'assets/images/services/service-3.jpg'},
    {name:'Faccia Brutto',category:'Food & Drink',image:'assets/images/services/service-4.jpg'}
  ]},
  { paragraphs:["Currently pursuing an associate degree with a specialization in Graphic Design, alongside a Web Design and Development certificate.", "Working with Adobe Dreamweaver, Visual Studio Code and various web-building platforms to develop my creative and technical abilities."], projects:[
    {name:'Baggu',category:'Apparel',image:'assets/images/services/service-5.jpg'},
    {name:'Prounis',category:'Jewelry',image:'assets/images/services/service-6.jpg'}
  ]},
  { paragraphs:["Exploring e-commerce, digital marketing and brand development to connect creative work with its intended audience.", "Combining visual design and digital technology to build meaningful brand identities and online experiences."], projects:[
    {name:'Noma Projects',category:'Food & Drink',image:'assets/images/services/service-7.jpg'},
    {name:'Vacation®',category:'Skincare',image:'assets/images/services/service-8.jpg'}
  ]}
];
const showcaseTabs=[...document.querySelectorAll('.showcase-tab')];
const showcasePanel=document.querySelector('#showcase-panel');
let activeShowcase=2;
let changeTimer;
function renderShowcase(index){
 const data=showcaseData[index];
 const copy=document.querySelector('#showcase-copy');
 copy.replaceChildren(...data.paragraphs.map(t=>{const p=document.createElement('p');p.textContent=t;return p;}));
 data.projects.forEach((project,i)=>{
  const n=i+1,link=document.querySelector('#showcase-project-'+n),img=document.querySelector('#showcase-img-'+n);
  img.src=project.image;img.alt=project.name+' project photograph';
  document.querySelector('#showcase-name-'+n).textContent=project.name;
  document.querySelector('#showcase-category-'+n).textContent=project.category;
 });
}
function setShowcase(index,instant=false){
 if(index===activeShowcase&&!instant)return;
 const direction=index>activeShowcase?1:-1;
 activeShowcase=index;
 showcaseTabs.forEach((tab,i)=>{const active=i===index;tab.classList.toggle('is-active',active);tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;});
 showcasePanel.setAttribute('aria-labelledby',showcaseTabs[index].id);
 clearTimeout(changeTimer);
 showcasePanel.classList.remove('slide-out','slide-in');
 if(instant||reducedMotion.matches){renderShowcase(index);return;}
 showcasePanel.style.setProperty('--slide-direction',String(direction));
 // A short outgoing slide, then new text/images slide into the same layout.
 void showcasePanel.offsetWidth;
 showcasePanel.classList.add('slide-out');
 changeTimer=setTimeout(()=>{
  renderShowcase(index);
  showcasePanel.classList.remove('slide-out');
  void showcasePanel.offsetWidth;
  showcasePanel.classList.add('slide-in');
 },170);
}
showcaseTabs.forEach((tab,i)=>{
 tab.addEventListener('click',()=>setShowcase(i));
 tab.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();
  const target=e.key==='Home'?0:e.key==='End'?showcaseTabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+showcaseTabs.length)%showcaseTabs.length;
  setShowcase(target);showcaseTabs[target].focus();
 });
});
renderShowcase(2);


// V8: city clocks, continuously moving banner, and interactive image thumbnails.
const journalImages=[
 {src:'assets/images/editorial/editorial-1.jpg',alt:'Pink and red Rock Gallagher hoodies on a staircase'},
 {src:'assets/images/editorial/editorial-2.jpg',alt:'Rock Gallagher hoodies and flame caps beside a railing'},
 {src:'assets/images/editorial/editorial-3.jpg',alt:'Pink and red Rock Gallagher hoodies against a garage door'}
];
const journalButtons=[...document.querySelectorAll('.journal-thumb')];
const journalMain=document.querySelector('#journal-feature-image');
let journalCurrent=0;let journalSwapTimer;
function selectJournalImage(index){
 if(index===journalCurrent)return;
 journalCurrent=index;
 journalButtons.forEach((button,i)=>{button.classList.toggle('is-active',i===index);button.setAttribute('aria-pressed',String(i===index));});
 clearTimeout(journalSwapTimer);
 if(reducedMotion.matches){journalMain.classList.remove('is-switching');journalMain.src=journalImages[index].src;journalMain.alt=journalImages[index].alt;return;}
 journalMain.classList.add('is-switching');
 journalSwapTimer=setTimeout(()=>{journalMain.src=journalImages[index].src;journalMain.alt=journalImages[index].alt;journalMain.classList.remove('is-switching');},220);
}
journalButtons.forEach((button,i)=>{
 button.addEventListener('click',()=>selectJournalImage(i));
 button.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')selectJournalImage(i);});
 button.addEventListener('keydown',event=>{if(event.key==='ArrowDown'||event.key==='ArrowRight'||event.key==='ArrowUp'||event.key==='ArrowLeft'){event.preventDefault();const delta=(event.key==='ArrowDown'||event.key==='ArrowRight')?1:-1;const next=(i+delta+journalButtons.length)%journalButtons.length;selectJournalImage(next);journalButtons[next].focus();}});
});
document.querySelector('.journal-main-image').addEventListener('click',()=>selectJournalImage((journalCurrent+1)%journalImages.length));
document.querySelector('.journal-article-link').addEventListener('click',event=>{event.preventDefault();const detail=document.querySelector('#journal-detail');detail.hidden=!detail.hidden;if(!detail.hidden)detail.scrollIntoView({behavior:reducedMotion.matches?'instant':'smooth',block:'nearest'});});
function updateCityClocks(){document.querySelectorAll('[data-zone]').forEach(el=>{try{el.textContent='('+new Intl.DateTimeFormat('en-GB',{timeZone:el.dataset.zone,hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).format(new Date())+')';}catch(error){el.textContent='';}});}
updateCityClocks();setInterval(updateCityClocks,1000);


// V9: Follow Us slideshow. Native touch swiping + desktop arrows + keyboard.
const socialTrack=document.querySelector('#social-track');
const socialSlides=[...socialTrack.querySelectorAll('.social-slide')];
const socialPrev=document.querySelector('.social-prev');
const socialNext=document.querySelector('.social-next');
const socialCount=document.querySelector('#social-count');
function socialIndex(){const left=socialTrack.scrollLeft;let closest=0;socialSlides.forEach((slide,i)=>{if(Math.abs(slide.offsetLeft-socialSlides[0].offsetLeft-left)<Math.abs(socialSlides[closest].offsetLeft-socialSlides[0].offsetLeft-left))closest=i;});return closest;}
function socialUpdate(){const index=socialIndex();socialCount.textContent=String(index+1).padStart(2,'0')+' / '+String(socialSlides.length).padStart(2,'0');socialPrev.disabled=socialTrack.scrollLeft<2;socialNext.disabled=socialTrack.scrollLeft+socialTrack.clientWidth>=socialTrack.scrollWidth-2;}
function socialGo(delta){const index=Math.max(0,Math.min(socialSlides.length-1,socialIndex()+delta));socialTrack.scrollTo({left:socialSlides[index].offsetLeft-socialSlides[0].offsetLeft,behavior:reducedMotion.matches?'instant':'smooth'});}
socialPrev.addEventListener('click',()=>socialGo(-1));
socialNext.addEventListener('click',()=>socialGo(1));
socialTrack.addEventListener('scroll',socialUpdate,{passive:true});
socialTrack.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();socialGo(e.key==='ArrowRight'?1:-1);}});
window.addEventListener('resize',socialUpdate);
socialUpdate();

}
