gsap.registerPlugin(ScrollTrigger);

const FLAVORS = [
  { id:'pomme',   name:'Pomme',          tag:'Croquante et fraîche',        c:'#6fcf4a', d:'#1f3a1a', ink:'#1a2e16', bg:'#3a5430', deco:'apple' },
  { id:'barbe',   name:'Barbe à papa', lines:['Barbe','à papa'],   tag:'Le goût de la fête foraine',  c:'#ea84e2', d:'#4a1f4f', ink:'#2a0f2e', bg:'#6b2f6e', deco:'cloud' },
  { id:'miel',    name:'Miel',           tag:'Doré, doux, réconfortant',    c:'#f5b01c', d:'#5a2d12', ink:'#3b1d0a', bg:'#7a4a10', deco:'drop'  },
  { id:'caramel', name:'Caramel beurre salé', lines:['Caramel','beurre salé'], tag:'Gourmand à souhait',     c:'#e07a1f', d:'#4b2410', ink:'#34170a', bg:'#6b3414', deco:'swirl' },
];

/* ---------- Poche SVG ---------- */
function pouchSVG(f){
  const decos = {
    apple:`<circle cx="175" cy="285" r="52" fill="#7fe05a"/><circle cx="160" cy="268" r="14" fill="#fff" opacity=".35"/><path d="M175 233c0-14 6-22 14-28" stroke="#3b2a14" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M182 222c14-14 30-12 36-8-6 14-22 18-36 8z" fill="#4fae34"/>`,
    cloud:`<g fill="#fbb6ee"><circle cx="165" cy="270" r="30"/><circle cx="195" cy="285" r="26"/><circle cx="150" cy="298" r="24"/><circle cx="180" cy="305" r="26"/></g><rect x="172" y="300" width="4" height="40" fill="#e9c58a"/>`,
    drop:`<path d="M180 220c22 36 48 54 48 82a48 48 0 0 1-96 0c0-28 26-46 48-82z" fill="#ffd25c"/><ellipse cx="165" cy="290" rx="9" ry="16" fill="#fff" opacity=".4"/>`,
    swirl:`<ellipse cx="180" cy="290" rx="56" ry="34" fill="#f6a24a"/><path d="M135 290c20-30 70-30 90 0" stroke="#fff" stroke-width="6" fill="none" opacity=".45" stroke-linecap="round"/><circle cx="215" cy="268" r="8" fill="#fff" opacity=".6"/>`
  };
  const nameLines = f.lines || [f.name];
  const multi = nameLines.length>1, y0 = multi?252:285, lh = 30;
  const nameSVG = nameLines.map((l,i)=>`<text x="30" y="${y0+i*lh}" font-family="Lilita One" font-size="${multi?30:38}" fill="${f.ink}">${l.toUpperCase()}</text>`).join('');
  const ny = y0 + (nameLines.length-1)*lh + 6;
  return `<svg viewBox="0 0 260 470" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Compote Freiz ${f.name}">
  <rect x="96" y="2" width="68" height="46" rx="8" fill="#f3f3f1"/>
  ${[12,24,36].map(x=>`<rect x="${96+x/1.5+2}" y="4" width="2" height="42" fill="#d8d8d4"/>`).join('')}
  <rect x="100" y="48" width="60" height="10" rx="3" fill="#e5e5e2"/><rect x="104" y="58" width="52" height="10" rx="3" fill="#d6d6d2"/>
  <path d="M18 128Q18 82 62 80L198 80Q242 82 242 128L238 398Q238 452 196 454L64 454Q22 452 22 398Z" fill="${f.c}"/>
  <path d="M22 350Q70 316 130 352T238 340L238 398Q238 452 196 454L64 454Q22 452 22 398Z" fill="${f.d}"/>
  <path d="M30 120Q34 92 64 90" stroke="#fff" stroke-width="5" fill="none" opacity=".35" stroke-linecap="round"/>
  <text x="130" y="205" text-anchor="middle" font-family="Lilita One" font-size="70" fill="${f.d}" letter-spacing="1">FREIZ</text>
  ${decos[f.deco]}
  ${nameSVG}
  <text x="30" y="${ny+20}" font-family="Lilita One" font-size="17" fill="${f.ink}">ÉNERGIES</text>
  <text x="130" y="425" text-anchor="middle" font-family="Lilita One" font-size="14" fill="#fff" opacity=".85" letter-spacing=".5">SANS SUCRES AJOUTÉS</text>
  </svg>`;
}

/* ---------- Hero carousel ---------- */
const stage = document.getElementById('stage');
const hero  = document.getElementById('hero');
const pouches = FLAVORS.map(f=>{
  const el = document.createElement('div');
  el.className='pouch'; el.innerHTML = pouchSVG(f); stage.appendChild(el); return el;
});
let active = 0, anim = false, dims;

function measure(){
  const H = stage.clientHeight, W = stage.clientWidth;
  const ph = H*.84, pw = ph*260/470;
  pouches.forEach(p=>p.style.width = pw+'px');
  const mobile = innerWidth<=900;
  const slots = mobile
    ? [{x:(W-pw)/2,s:1},{x:W*.82,s:.6},{x:W*1.2,s:.6},{x:W*1.5,s:.6}]
    : [{x:W*.04,s:1},{x:W*.43,s:.66},{x:W*.70,s:.66},{x:W*.97,s:.66}];
  dims = {slots};
}
function place(animate, wrapIdx){
  const n = FLAVORS.length;
  pouches.forEach((p,i)=>{
    const o = (i-active+n)%n, s = dims.slots[o];
    const props = {x:s.x, scale:s.s, opacity:1, zIndex:n-o};
    if(!animate){ gsap.set(p,props); return; }
    if(i===wrapIdx){ gsap.set(p,{x:s.x+120,scale:s.s*.8,opacity:0}); }
    gsap.to(p,{...props,duration:.9,ease:'power3.inOut',overwrite:true});
  });
  gsap.to(hero,{backgroundColor:FLAVORS[active].bg,duration:.9,ease:'power2.out'});
}
function next(){
  if(anim) return; anim = true;
  const wrapIdx = active; // l'élément actif passe en fin de file
  active = (active+1)%FLAVORS.length;
  place(true, wrapIdx);
  gsap.delayedCall(.95,()=>anim=false);
}
document.getElementById('next').addEventListener('click',next);
let auto;
document.getElementById('next').addEventListener('click',()=>clearInterval(auto));

measure(); place(false);
addEventListener('resize',()=>{measure();place(false);ScrollTrigger.refresh();});

/* ---------- Intro ---------- */
const h1 = document.querySelector('.hero-text h1');
h1.innerHTML = h1.textContent.split(' ').map(w=>`<span style="display:inline-block;white-space:nowrap">${w.split('').map(c=>`<span class="ch">${c}</span>`).join('')}</span>`).join(' ');
gsap.set('.ch',{yPercent:110,opacity:0});
gsap.set(pouches,{y:200,opacity:0});
gsap.set(['.lead','.badges','.cta','.arrow','.nav'],{opacity:0,y:30});

const tl = gsap.timeline({defaults:{ease:'power3.out'}});
tl.to('.loader-bar i',{scaleX:1,duration:.9,ease:'power2.inOut'})
  .to('#loader',{yPercent:-100,duration:.8,ease:'power4.inOut'})
  .to('.ch',{yPercent:0,opacity:1,duration:.7,stagger:.03},'-=.3')
  .to(pouches,{y:0,opacity:1,duration:1.1,stagger:.12},'-=.6')
  .to(['.lead','.badges','.cta','.arrow','.nav'],{opacity:1,y:0,duration:.7,stagger:.1},'-=.9')
  .add(()=>{ // flottement
    pouches.forEach((p,i)=>gsap.to(p.firstElementChild,{y:-14,rotation:i%2?1.5:-1.5,duration:2.4+i*.3,ease:'sine.inOut',yoyo:true,repeat:-1}));
  });
// opacity des poches : on remet la valeur gérée par place()
tl.eventCallback('onComplete',()=>{ place(false); auto = setInterval(next,4500); });

addEventListener('mousemove',e=>{
  if(innerWidth<=900) return;
  const dx=(e.clientX/innerWidth-.5), dy=(e.clientY/innerHeight-.5);
  gsap.to(stage,{x:dx*-24,y:dy*-14,duration:.8,ease:'power2.out'});
});

/* ---------- Nav ---------- */
ScrollTrigger.create({start:60,onUpdate:s=>document.getElementById('nav').classList.toggle('solid',s.scroll()>60)});

/* ---------- Marquee ---------- */
gsap.to('.marquee .track',{xPercent:-50,duration:22,ease:'none',repeat:-1});

/* ---------- Manifeste : mots qui s'allument ---------- */
const mp = document.querySelector('.reveal-words');
mp.innerHTML = mp.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ');
gsap.to('.reveal-words .w',{opacity:1,stagger:.1,ease:'none',
  scrollTrigger:{trigger:'.manifesto',start:'top 70%',end:'bottom 60%',scrub:true}});

/* ---------- Runner : parallax ---------- */
gsap.fromTo('.runner-bg',{yPercent:-8,scale:1.05},{yPercent:8,scale:1.15,ease:'none',
  scrollTrigger:{trigger:'.runner',start:'top bottom',end:'bottom top',scrub:true}});
gsap.from('.runner-copy > *',{y:80,opacity:0,duration:1,stagger:.2,ease:'power3.out',
  scrollTrigger:{trigger:'.runner',start:'top 40%'}});

/* ---------- Gamme : scroll horizontal ---------- */
const track = document.getElementById('rangeTrack');
track.innerHTML = FLAVORS.map(f=>`
  <article class="flavor"><div class="ph" style="background:${f.bg}">${pouchSVG(f)}</div>
  <h3>${f.name}</h3><p>${f.tag}</p></article>`).join('');
const scrollLen = ()=>track.scrollWidth - innerWidth + innerWidth*.08;
gsap.to(track,{x:()=>-scrollLen(),ease:'none',
  scrollTrigger:{trigger:'.range',start:'top top',end:()=>'+='+scrollLen(),pin:'.range-pin',scrub:.6,invalidateOnRefresh:true,anticipatePin:1}});

/* ---------- Bénéfices ---------- */
gsap.from('.card',{y:70,opacity:0,duration:.8,stagger:.12,ease:'power3.out',
  scrollTrigger:{trigger:'.cards',start:'top 80%'}});
gsap.from('.benefits .section-title',{y:50,opacity:0,duration:.8,scrollTrigger:{trigger:'.benefits',start:'top 75%'}});

/* ---------- Ingrédients ---------- */
const orbit = document.getElementById('orbit');
const fruits = [['🍏',10,10],['🍯',58,6],['🍯',28,52],['🍎',68,56],['🍬',44,30]];
orbit.innerHTML = fruits.map(([e,l,t])=>`<span class="fruit" style="left:${l}%;top:${t}%">${e}</span>`).join('');
gsap.utils.toArray('.fruit').forEach((el,i)=>{
  gsap.from(el,{scale:0,rotation:-90,duration:.9,ease:'back.out(1.7)',delay:i*.1,scrollTrigger:{trigger:'.ingredients',start:'top 65%'}});
  gsap.to(el,{y:gsap.utils.random(-120,120),rotation:gsap.utils.random(-30,30),ease:'none',
    scrollTrigger:{trigger:'.ingredients',start:'top bottom',end:'bottom top',scrub:true}});
});
gsap.from('.ing-text > *',{y:50,opacity:0,duration:.8,stagger:.15,scrollTrigger:{trigger:'.ingredients',start:'top 70%'}});

/* ---------- Où trouver ---------- */
gsap.from('.buy > *',{y:40,opacity:0,duration:.8,stagger:.12,scrollTrigger:{trigger:'.buy',start:'top 75%'}});
document.getElementById('signup').addEventListener('submit',e=>{
  e.preventDefault(); // TODO : brancher sur ton outil d'emailing
  e.target.hidden = true;
  const t = document.getElementById('thanks'); t.hidden = false;
  gsap.from(t,{scale:.8,opacity:0,duration:.6,ease:'back.out(2)'});
});
document.getElementById('y').textContent = new Date().getFullYear();
