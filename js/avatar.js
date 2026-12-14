/* Procedural 3D avatar: projects shaded surface points into a text grid.
   Rotating the geometry changes visible surfaces, not just the image angle. */
(()=>{
const el=document.querySelector('#ascii-avatar'); if(!el)return;
const pre=el.querySelector('pre'), button=el.querySelector('button');
const points=[]; const add=(x,y,z,nx,ny,nz,t)=>points.push([x,y,z,nx,ny,nz,t]);
// Ellipsoids and tapered limbs form a stylized floating character.
function ball(x,y,z,a,b,c,t,tilt=0){for(let i=0;i<=36;i++){let p=Math.PI*i/36;for(let j=0;j<72;j++){let q=j*Math.PI/36,u=Math.sin(p)*Math.cos(q),v=Math.cos(p),w=Math.sin(p)*Math.sin(q),X=a*u,Y=b*v;add(x+X*Math.cos(tilt)-Y*Math.sin(tilt),y+X*Math.sin(tilt)+Y*Math.cos(tilt),z+c*w,u*Math.cos(tilt)-v*Math.sin(tilt),u*Math.sin(tilt)+v*Math.cos(tilt),w,t);}}}
function limb(a,b,r,s,t){let d=b.map((v,i)=>v-a[i]),l=Math.hypot(...d),v=d.map(x=>x/l),u=[v[1],-v[0],0],m=Math.hypot(...u);if(m<.001)u=[1,0,0];else u=u.map(x=>x/m);let w=[v[1]*u[2]-v[2]*u[1],v[2]*u[0]-v[0]*u[2],v[0]*u[1]-v[1]*u[0]];for(let i=0;i<=Math.max(12,l*45);i++){let f=i/Math.max(12,l*45);for(let j=0;j<48;j++){let q=j*Math.PI/24,n=u.map((x,k)=>x*Math.cos(q)+w[k]*Math.sin(q)),p=a.map((x,k)=>x+d[k]*f+n[k]*(r+(s-r)*f));add(...p,...n,t);}}}
ball(0,.65,0,.48,.65,.32, .30,-.18);ball(-.06,1.13,-.12,.43,.36,.36,.27);ball(.08,1.52,.04,.29,.34,.26,.66);ball(.08,1.30,.19,.32,.20,.23,.25);
// Locks, eyes and high collar define the head silhouette.
for(let i=0;i<12;i++){let q=i*2.4,x=.08+.23*Math.cos(q),z=.04+.22*Math.sin(q);let a=[x,1.73,z],b=[x-.13-.13*Math.sin(i),1.94+.12*Math.cos(i),z-.06],c=[b[0]-.19,b[1]-.09,z-.12];limb(a,b,.055,.05,.22);limb(b,c,.05,.025,.22);}
ball(.00,1.57,.27,.048,.027,.025,.15);ball(.18,1.57,.27,.048,.027,.025,.15);
// Puffer sleeves, hands, bent knees and contrasting trouser stripes.
limb([-.36,.99,0],[-.65,.48,.09],.24,.19,.32);limb([-.65,.48,.09],[-.83,.14,.24],.19,.12,.31);ball(-.86,.07,.25,.13,.16,.11,.65);
limb([.37,.94,0],[.69,.65,.04],.22,.18,.30);limb([.69,.65,.04],[.92,1.04,.20],.18,.11,.32);ball(.94,1.15,.21,.13,.15,.09,.65);for(let i=0;i<4;i++)limb([.87+i*.045,1.22,.22],[.87+i*.045,1.36-.025*i,.24],.026,.022,.65);
ball(.03,.04,0,.39,.30,.29,.28);limb([.10,.05,.13],[.63,-.35,.32],.27,.24,.30);limb([.63,-.35,.32],[.15,-1.05,.43],.24,.17,.30);limb([.25,.03,-.16],[.66,-.29,-.29],.25,.22,.29);limb([.66,-.29,-.29],[.28,-.75,-.43],.22,.15,.29);limb([.23,.02,.36],[.66,-.35,.55],.07,.07,.85);limb([.66,-.35,.55],[.15,-1.05,.60],.07,.06,.85);ball(.08,-1.23,.48,.20,.29,.18,.23,-.25);ball(.22,-.88,-.36,.19,.24,.19,.23,-.4);
// Folded five-point star: triangular facets create a raised central ridge.
let rim=Array.from({length:10},(_,i)=>{let q=Math.PI/2+i*Math.PI/5,r=i%2?.23:.49;return [-.98+r*Math.cos(q),-.34+r*Math.sin(q),.28+.14*Math.cos(q)];});for(let side of [-1,1])for(let i=0;i<10;i++){let a=[-.98,-.34,.28+side*.16],b=rim[i],c=rim[(i+1)%10],u=b.map((v,k)=>v-a[k]),v=c.map((x,k)=>x-a[k]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],m=Math.hypot(...n);n=n.map(x=>x/m*side);for(let j=0;j<=24;j++)for(let k=0;k<=24-j;k++)add(...a.map((x,h)=>x+u[h]*j/24+v[h]*k/24),...n,.83);}
let angle=-.25,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,drag=false,last=0,visible=true;button.textContent=paused?'Play rotation':'Pause rotation';
// Depth buffer keeps only the nearest surface at each character cell.
function draw(){const W=96,H=76,depth=new Float32Array(W*H).fill(-Infinity),chars=Array(W*H).fill(' '),c=Math.cos(angle),s=Math.sin(angle),ramp='-=+*#';for(const [x,y,z,nx,ny,nz,t] of points){let X=x*c+z*s,Z=z*c-x*s,ix=Math.round(W/2+X*25),iy=Math.round(H/2-(y-.25)*19);if(ix<0||ix>=W||iy<0||iy>=H)continue;let k=iy*W+ix;if(Z<=depth[k])continue;depth[k]=Z;let light=Math.max(0,(nx*c+nz*s)*.35+ny*.65+(nz*c-nx*s)*.45),value=Math.min(4,Math.floor((.25+light*.55+t*.2)*5));chars[k]=ramp[value];}let rows=[];for(let y=0;y<H;y++)rows.push(chars.slice(y*W,(y+1)*W).join(''));pre.textContent=rows.join('\n');}
function size(){pre.style.fontSize=(el.clientWidth/58)+'px';}new ResizeObserver(size).observe(el);size();draw();
// Pointer and keyboard controls make rotation available without a mouse.
el.addEventListener('pointerdown',e=>{if(e.target===button)return;drag=true;last=e.clientX;el.setPointerCapture(e.pointerId);});el.addEventListener('pointermove',e=>{if(drag){angle+=(e.clientX-last)*.012;last=e.clientX;draw();}});for(let name of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(name,()=>drag=false);el.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();angle+=e.key==='ArrowLeft'?-.15:.15;draw();}});button.addEventListener('click',()=>{paused=!paused;button.textContent=paused?'Play rotation':'Pause rotation';});new IntersectionObserver(([entry])=>visible=entry.isIntersecting).observe(el);let time=0;function tick(t){if(t-time>65){if(!paused&&!drag&&visible){angle+=.022;draw();}time=t;}requestAnimationFrame(tick);}requestAnimationFrame(tick);
})();
