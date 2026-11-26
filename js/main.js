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

  // Carrousel 3D des saveurs (accueil)
  const ribbon = $('#ribbon');
  if (ribbon) {
    const F = JSON.parse(ribbon.dataset.flavors), n = F.length, COPIES = 3, N = n * COPIES;
    const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const items = [];
    const mod = (a, m) => ((a % m) + m) % m;
    const step = () => Math.min(Math.max(ribbon.clientWidth * 0.16, 100), 230);
    let pos = 0, target = 0, cur = -1, moved = false, timer;
    const nearest = k => target + mod(k - target + n / 2, n) - n / 2;
    const restart = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => { target += 1; }, 5200); };
    const goTo = v => { target = Math.round(v); restart(); };

    for (let j = 0; j < N; j++) {
      const f = F[j % n], el = document.createElement('div');
      el.className = 'pouch';
      el.innerHTML = `<img src="${f.img}" alt="${j < n ? 'Poche Freiz ' + f.name : ''}" draggable="false">`;
      if (j >= n) el.setAttribute('aria-hidden', 'true');
      el.addEventListener('click', () => { if (!moved) goTo(nearest(j % n)); });
      ribbon.appendChild(el); items.push(el);
    }
    const knob = $('#knob'), bar = $('#bar'), glow = $('#glow');

    const render = () => {
      const sp = step(), half = N / 2;
      items.forEach((el, j) => {
        const t = mod(j - pos + half, N) - half, a = Math.abs(t);
        if (a >= 4.6) { el.style.display = 'none'; return; }
        el.style.display = '';
        const sc = 1.28 - Math.min(a, 3) * 0.16;
        el.style.transform = `translate(-50%,-50%) translate3d(${t * sp}px,${t * -26 + t * t * 9}px,${-a * 60}px) rotateZ(${t * 7}deg) rotateY(${t * -11}deg) scale(${sc})`;
        el.style.opacity = Math.max(0, 1 - Math.max(0, a - 2.6) * 0.55);
        el.style.zIndex = 100 - Math.round(a * 10);
        el.style.filter = `brightness(${1 - Math.min(a, 3) * 0.14})`;
      });
      const k = mod(Math.round(pos), n);
      if (k !== cur) {
        cur = k; const f = F[k];
        document.body.style.setProperty('--c', f.c); document.body.style.setProperty('--d', f.d);
        glow.style.setProperty('--g', f.c);
        $('#hero-name').textContent = f.name; $('#hero-tag').textContent = f.tag;
        const l = $('#hero-link'); l.href = 'produit-' + f.id + '.html'; l.textContent = 'Découvrir ' + f.name.replace(' Énergies', '');
        const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = f.c;
        $$('.hero-name,.hero-tag').forEach(e => { e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop'); });
      }
      knob.style.left = (mod(pos, n) + 0.5) / n * 100 + '%';
    };
    const tick = () => {
      pos += (target - pos) * 0.09;
      if (Math.abs(target - pos) < 0.0005) pos = target;
      render(); requestAnimationFrame(tick);
    };

    // Glisser sur le carrousel
    let sx = null, sp0 = 0;
    ribbon.addEventListener('pointerdown', e => { sx = e.clientX; sp0 = target; moved = false; clearInterval(timer); });
    ribbon.addEventListener('pointermove', e => {
      if (sx === null) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 6) { moved = true; ribbon.setPointerCapture(e.pointerId); }
      if (moved) target = sp0 - dx / step();
    });
    const end = () => { if (sx === null) return; sx = null; target = Math.round(target); setTimeout(() => { moved = false; }, 0); restart(); };
    ribbon.addEventListener('pointerup', end); ribbon.addEventListener('pointercancel', end);
    ribbon.addEventListener('wheel', e => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault(); target += Math.sign(e.deltaX) * 0.25;
        clearTimeout(ribbon._w); ribbon._w = setTimeout(() => goTo(target), 120);
      }
    }, { passive: false });
    ribbon.addEventListener('keydown', e => { if (e.key === 'ArrowRight') goTo(target + 1); if (e.key === 'ArrowLeft') goTo(target - 1); });
    $('#next').onclick = () => goTo(target + 1); $('#prev').onclick = () => goTo(target - 1);

    // Curseur de la barre dégradée
    const scrubTo = e => { const r = bar.getBoundingClientRect(); const f = Math.min(0.999, Math.max(0, (e.clientX - r.left) / r.width)); target = nearest(Math.floor(f * n)); };
    let sd = false;
    bar.addEventListener('pointerdown', e => { sd = true; bar.setPointerCapture(e.pointerId); clearInterval(timer); scrubTo(e); });
    bar.addEventListener('pointermove', e => { if (sd) scrubTo(e); });
    bar.addEventListener('pointerup', () => { sd = false; restart(); });

    restart(); tick();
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
