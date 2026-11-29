export function initPortfolio() {

const REDUCE=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(REDUCE)document.documentElement.classList.add('rm');
const $=id=>document.getElementById(id),clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));

/* ---- Hero: text writes itself, then disappears ---- */
(function(){
 const P=["Full Stack Developer","React.js Developer","Node.js and Express Builder","REST API Designer"],el=$('tw');
 if(REDUCE){el.textContent=P[0];return}
 let i=0,j=0,del=false;
 (function tick(){
  const w=P[i];el.textContent=w.slice(0,j);
  let d=del?35:85;
  if(!del&&j===w.length){del=true;d=1700}
  else if(del&&j===0){del=false;i=(i+1)%P.length;d=350}
  else j+=del?-1:1;
  setTimeout(tick,d);
 })();
})();

/* ---- Cursor glow ---- */
(function(){
 const dot=$('dot');let tx=-50,ty=-50,x=tx,y=ty;
 addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;dot.style.opacity=1});
 (function f(){x+=(tx-x)*.2;y+=(ty-y)*.2;dot.style.transform='translate('+x+'px,'+y+'px)';requestAnimationFrame(f)})();
})();

/* ---- Build: about words, projects, marquee ---- */
const abp=$('abp');
abp.innerHTML=abp.textContent.split(' ').map(w=>'<span class="w">'+w+'</span>').join(' ');
const words=[...abp.querySelectorAll('.w')];

const R=(c,x,y,w,h,r=4)=>'<rect class="'+c+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'"/>';
const O=(c,x,y,r)=>'<circle class="'+c+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
const F=R('p',0,0,240,150,8)+R('c',0,0,240,18,8)+O('b',12,9,3)+O('a',22,9,3);
const MOCK=[
 F+[14,88,162].map(x=>R('c',x,30,64,70)+R('a',x,108,44,6,3)+R('b',x,121,26,12,6)).join(''),
 F+[0,1,2,3,4].map(i=>O(i%2?'b':'a',30+i*45,40,14)).join('')+R('c',14,64,212,62,6)+O('a',30,138,5)+O('b',46,138,5),
 F+R('c',14,30,110,22,11)+R('a',116,60,110,22,11)+R('c',14,90,80,22,11)+R('b',146,120,80,22,11),
 F+R('c',0,18,46,132,0)+[0,1,2,3].map(i=>R('c',58,30+i*28,168,20,5)+R('a',64,36+i*28,40,8,3)+R(i%2?'b':'a',190,36+i*28,28,8,4)).join(''),
 F+R('c',0,18,240,84,0)+O('b',180,56,16)+R('a',16,112,110,10,5)+R('c',16,130,160,8,4)+R('b',190,112,34,20,10)
];
const PROJECTS=[
 {n:"Velora",t:"Full-Stack E-Commerce Application",s:"Frontend deployed",w:0,d:"E-commerce app that connects a React frontend to a Node and Express backend.",k:["React 18","JavaScript","Tailwind CSS","Node.js","Express.js","REST API"]},
 {n:"Vibely",t:"Social Media Platform",s:"In development",w:1,d:"Instagram-inspired social platform. The login interface and Express backend are done; profiles, posts, likes, comments and the feed come next.",k:["HTML","CSS","JavaScript","Node.js","Express.js","SQLite","JWT"]},
 {n:"Elyra Chat",t:"Real-Time Chat Application",s:"Backend integration pending",w:1,d:"Real-time chat with an Angular frontend and a FastAPI backend talking over WebSocket.",k:["Angular 12","TypeScript","Python","FastAPI","WebSocket"]},
 {n:"Careera",t:"Career Portal Web Application",s:"Deployed",w:0,d:"Career web app built with Vue’s component-based architecture.",k:["Vue 3","JavaScript","Vue Router","SCSS"]},
 {n:"Lumeá Retreats",t:"Travel and Hospitality Website",s:"Deployed",w:0,d:"Luxury retreat themed website for travel and hospitality.",k:["HTML5","CSS3","JavaScript"]}
];
const track=$('htrack');
track.innerHTML=PROJECTS.map((p,i)=>
 '<article class="sc"><span class="big" aria-hidden="true">'+p.n+'</span><svg class="scr" viewBox="0 0 240 150" role="img" aria-label="Illustration of the '+p.n+' interface">'+MOCK[i]+'</svg>'+
 '<div class="info"><h3>'+p.n+'</h3><p class="ty">'+p.t+'</p><span class="st'+(p.w?' wip':'')+'">'+p.s+'</span><p class="d">'+p.d+'</p>'+
 '<ul class="chips">'+p.k.map(k=>'<li>'+k+'</li>').join('')+'</ul></div></article>').join('');
const scenes=[...track.children];
$('mq').innerHTML=Array(8).fill('<span>Let’s build something together</span>').join('');

/* ---- Orb: one glowing sphere that follows you through the page ---- */
const orb=$('orb'),SECT=['hero','about','doit','exp','work','tech','contact'].map($);
const ST=[{x:.5,y:.5,s:1,o:.55},{x:.2,y:.5,s:.8,o:.5},{x:.86,y:.2,s:.45,o:.35},{x:.93,y:.5,s:.5,o:.3},{x:.5,y:.5,s:1.1,o:0},{x:.5,y:.5,s:1,o:0},{x:.5,y:.4,s:1.3,o:.22}];
const STN=ST.slice();STN[1]={x:.5,y:.78,s:.6,o:.28};STN[2]={x:.82,y:.1,s:.35,o:.3};STN[3]={x:.9,y:.5,s:.35,o:.25};
let cur={...ST[0]},tg=ST[0];
(function f(){
 for(const k in cur)cur[k]+=(tg[k]-cur[k])*(REDUCE?1:.07);
 const ow=orb.offsetWidth;
 orb.style.opacity=cur.o;
 orb.style.transform='translate('+(cur.x*innerWidth-ow/2)+'px,'+(cur.y*innerHeight-ow/2)+'px) scale('+cur.s+')';
 requestAnimationFrame(f);
})();

/* ---- Scroll-driven scenes ---- */
const ab=$('about'),dw=$('doit'),panels=[...$('pn').children],rows=[...document.querySelectorAll('.row')],tl=$('tl'),yrs=$('yr'),wk=$('work'),stick=wk.firstElementChild,hbar=stick.querySelector('.hbar');
const prog=el=>{const r=el.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))};
function sizeWork(){
 if(REDUCE){wk.style.height='';return}
 wk.style.height=(track.scrollWidth-innerWidth+innerHeight)+'px';
}
function update(){
 const vh=innerHeight,mid=vh/2;
 /* orb target */
 let k=0;SECT.forEach((e,i)=>{const r=e.getBoundingClientRect();if(r.top<=mid&&r.bottom>mid)k=i});
 tg=(innerWidth<760?STN:ST)[k];
 /* about */
 if(!REDUCE){
  const n=Math.round(clamp(prog(ab)*1.25)*words.length);
  words.forEach((w,i)=>w.classList.toggle('lit',i<n));
  /* what I do */
  const a=Math.min(panels.length-1,Math.floor(prog(dw)*panels.length));
  panels.forEach((p,i)=>{p.classList.toggle('act',i===a);p.classList.toggle('prev',i<a)});
  /* work */
  const p=prog(wk),max=track.scrollWidth-innerWidth;
  track.style.transform='translateX('+(-p*max)+'px)';
  hbar.style.setProperty('--hp',p);
  scenes.forEach(sc=>{const r=sc.getBoundingClientRect(),off=r.left+r.width/2-innerWidth/2;sc.style.setProperty('--bx',off*.22+'px');sc.style.setProperty('--sx',off*-.07+'px')});
 }
 /* experience */
 const tr=tl.getBoundingClientRect();
 tl.style.setProperty('--p',REDUCE?1:clamp((vh*.65-tr.top)/tr.height));
 rows.forEach(r=>{
  const t=r.getBoundingClientRect().top,pr=REDUCE?1:clamp((vh*.88-t)/(vh*.28)),l=r.children[0],b=r.children[1],s=innerWidth<760?30:80;
  l.style.opacity=b.style.opacity=pr;
  l.style.transform='translateX('+(-(1-pr)*s)+'px)';b.style.transform='translateX('+((1-pr)*s)+'px)';
  r.style.setProperty('--d',pr);
 });
 yrs.textContent=REDUCE?3:Math.round(clamp((vh*.85-$('yr').getBoundingClientRect().top)/(vh*.4))*3);
}
let tk=0;
addEventListener('scroll',()=>{if(!tk){tk=1;requestAnimationFrame(()=>{tk=0;update()})}},{passive:true});
addEventListener('resize',()=>{sizeWork();update()});
addEventListener('load',()=>{sizeWork();update()});
if(document.fonts)document.fonts.ready.then(()=>{sizeWork();update()});
sizeWork();update();

/* ---- Tech balls: they fall, pile up and bounce away from your cursor ---- */
(function(){
 const NAMES=["HTML5","CSS3","JavaScript","TypeScript","React","Next.js","Vue","Angular","Tailwind","SCSS","Redux","Vite","Node.js","Express","FastAPI","Python","REST API","JWT","WebSocket","Postman","SQLite","MySQL","PostgreSQL","MongoDB","Git","GitHub","npm","Figma"];
 const COL=[['#f4ebff','#b79cff','#6a47c9'],['#fff1e9','#ffb597','#d1704a'],['#ffffff','#eadff8','#a692c6']];
 const cv=$('balls'),g=cv.getContext('2d');
 let W,H,B=[],on=false,m={x:0,y:0,a:false};
 function init(){
  const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);
  W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);
  const base=W<760?27:40;
  B=NAMES.map((n,i)=>{const rad=base+(i%3)*4+(n.length>7?6:0);
   return{n,r:rad,k:i%3,fs:Math.min(rad*.42,rad*1.7/(n.length*.6)),x:rad+Math.random()*(W-2*rad),y:REDUCE?H*Math.random():-Math.random()*H*1.4-rad,vx:0,vy:0}});
  if(REDUCE){for(let s=0;s<500;s++)step();draw()}
 }
 function step(){
  for(const b of B){
   b.vy+=.42;b.x+=b.vx;b.y+=b.vy;b.vx*=.996;
   if(b.x<b.r){b.x=b.r;b.vx*=-.5}else if(b.x>W-b.r){b.x=W-b.r;b.vx*=-.5}
   if(b.y>H-b.r){b.y=H-b.r;b.vy*=-.42;b.vx*=.97}
   if(m.a){const dx=b.x-m.x,dy=b.y-m.y,d=Math.hypot(dx,dy),Rr=b.r+80;if(d<Rr&&d>0){const f=(Rr-d)/80*1.8;b.vx+=dx/d*f;b.vy+=dy/d*f}}
  }
  for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){
   const a=B[i],b=B[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),min=a.r+b.r;
   if(d<min&&d>0){
    const nx=dx/d,ny=dy/d,o=(min-d)/2;a.x-=nx*o;a.y-=ny*o;b.x+=nx*o;b.y+=ny*o;
    const vn=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;
    if(vn<0){const j2=-1.4*vn/2;a.vx-=j2*nx;a.vy-=j2*ny;b.vx+=j2*nx;b.vy+=j2*ny}
   }
  }
 }
 function draw(){
  g.clearRect(0,0,W,H);g.textAlign='center';g.textBaseline='middle';
  for(const b of B){
   const c=COL[b.k],gr=g.createRadialGradient(b.x-b.r*.35,b.y-b.r*.4,b.r*.1,b.x,b.y,b.r);
   gr.addColorStop(0,c[0]);gr.addColorStop(.55,c[1]);gr.addColorStop(1,c[2]);
   g.fillStyle=gr;g.beginPath();g.arc(b.x,b.y,b.r,0,6.3);g.fill();
   g.fillStyle='#2a1340';g.font='700 '+b.fs+'px Manrope,system-ui,sans-serif';g.fillText(b.n,b.x,b.y+1);
  }
 }
 function loop(){if(!on)return;step();step();draw();requestAnimationFrame(loop)}
 cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top;m.a=true});
 cv.addEventListener('pointerleave',()=>{m.a=false});
 let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(init,200)});
 init();
 if(!REDUCE)new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on){on=true;loop()}else if(!v)on=false},{threshold:.15}).observe(cv);
})();

}
