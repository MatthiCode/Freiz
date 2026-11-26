(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Nav : fond au scroll + menu mobile
  const nav = $('#nav'), burger = $('#burger'), menu = $('#menu');
  const onScroll = () => nav.classList.toggle('solid', scrollY > 30);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  $$('a', menu).forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); }));

  // Apparition au scroll
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12 }) : null;
  $$('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));

  // Carrousel des saveurs (accueil)
  const slides = $$('.slide');
  if (slides.length) {
    const dots = $$('.dot'), meta = document.querySelector('meta[name=theme-color]');
    let i = 0, timer;
    const go = target => {
      i = (target + slides.length) % slides.length;
      const s = slides[i], st = document.body.style;
      const n = slides.length;
      slides.forEach((x, k) => {
        const o = ((k - i + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);
        x.style.setProperty('--o', o); x.style.setProperty('--ao', Math.abs(o));
        x.toggleAttribute('data-far', Math.abs(o) > 1);
        x.classList.toggle('on', o === 0);
      });
      dots.forEach((x, k) => x.classList.toggle('on', k === i));
      st.setProperty('--c', s.dataset.c); st.setProperty('--d', s.dataset.d);
      if (meta) meta.content = s.dataset.c;
      $('#hero-desc').textContent = s.dataset.desc;
      $('#hero-name').textContent = s.dataset.name;
      $('#hero-link').href = s.dataset.href;
    };
    const play = () => { clearInterval(timer); if (!matchMedia('(prefers-reduced-motion:reduce)').matches) timer = setInterval(() => go(i + 1), 5000); };
    slides.forEach((s, k) => s.addEventListener('click', () => { if (k !== i) { go(k); play(); } }));
    $('#next').onclick = () => { go(i + 1); play(); };
    $('#prev').onclick = () => { go(i - 1); play(); };
    dots.forEach(d => d.onclick = () => { go(+d.dataset.i); play(); });
    let x0 = null;
    const stage = $('#stage');
    stage.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
    stage.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { go(i + (dx < 0 ? 1 : -1)); play(); } x0 = null; });
    go(0); play();
  }

  // Newsletter (démo : à brancher sur votre outil d'emailing)
  $$('[data-newsletter]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    $('.form-msg', f).textContent = 'Merci ! Tu es dans la team Freiz ⚡';
    f.reset();
  }));

  // Formulaires de contact : ouvrent le client mail
  $$('[data-mailto]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(f);
    const body = [...d].map(([k, v]) => `${k} : ${v}`).join('\n');
    location.href = `mailto:${f.dataset.mailto}?subject=${encodeURIComponent(f.dataset.subject)}&body=${encodeURIComponent(body)}`;
    $('.form-msg', f).textContent = 'Merci ! Ton application mail va s\'ouvrir pour envoyer le message.';
  }));
})();
