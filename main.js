gsap.registerPlugin(ScrollTrigger);

const FLAVORS = [
  { id:'pomme',    name:'Pomme',                 tag:'Croquante et fraîche',       bg:'#3a5430', img:'assets/pomme.png' },
  { id:'fraise',   name:'Fraise',                tag:'Fruitée et pleine de peps',  bg:'#8c1f24', img:'assets/fraise.png' },
  { id:'miel',     name:'Miel',                  tag:'Doré, doux, réconfortant',   bg:'#7a4a10', img:'assets/miel.png' },
  { id:'speculos', name:'Spéculos',              tag:'Le biscuit en version boost',bg:'#7d5a12', img:'assets/speculos.png' },
  { id:'caramel',  name:'Caramel au beurre salé',tag:'Gourmand à souhait',         bg:'#6b3414', img:'assets/caramel.png' },
];

function pouchSVG(f){ return `<img src="${f.img}" alt="Compote Freiz ${f.name}" draggable="false">`; }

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
  const ph = H*.84, pw = ph*.57;
  pouches.forEach(p=>p.style.width = pw+'px');
  const mobile = innerWidth<=900;
  const slots = mobile
    ? [{x:(W-pw)/2,s:1},{x:W*.82,s:.6},{x:W*1.2,s:.6},{x:W*1.5,s:.6},{x:W*1.8,s:.6}]
    : [{x:W*.04,s:1},{x:W*.43,s:.66},{x:W*.70,s:.66},{x:W*.97,s:.66},{x:W*1.2,s:.66}];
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
const fruits = [['🍏',10,10],['🍯',58,6],['🍓',28,52],['🍪',68,56],['🍮',44,30]];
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
