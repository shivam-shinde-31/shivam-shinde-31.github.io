(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = $('#site-header');

  /* 1. Mobile menu */
  const toggle = $('button[aria-label="Open menu"]');
  const menu = document.createElement('nav');
  menu.id = 'mobile-menu';
  menu.hidden = true;
  $$('nav[aria-label="Main"] a').forEach(a => menu.append(a.cloneNode(true)));
  $$('a', menu).forEach(a => a.classList.remove('ml-3'));
  header.append(menu);
  const setMenu = open => { menu.hidden = !open; toggle.setAttribute('aria-expanded', open); };
  toggle.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

  /* 2. Header hide/show, active link, journey timeline */
  const sections = $$('main section[id]');
  const progress = $('#journey-progress');
  let lastY = scrollY;
  function onScroll() {
    header.classList.toggle('hide', scrollY > lastY && scrollY > 200 && menu.hidden);
    lastY = scrollY;
    let current = 'top';
    sections.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s.id; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = 'contact';
    $$('nav a[href^="#"]').forEach(a => a.getAttribute('href') === '#' + current
      ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    const box = progress.parentElement.getBoundingClientRect();
    progress.style.transform = `scaleY(${Math.min(1, Math.max(0, (innerHeight * 0.7 - box.top) / box.height))})`;
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 3. Reveal on scroll */
  if ('IntersectionObserver' in window && !calm) {
    document.documentElement.classList.add('js');
    const io = new IntersectionObserver(list => list.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.1 });
    $$('[data-reveal]').forEach(el => io.observe(el));
  }

  /* 4. Typing effect in the hero */
  const typed = $('.caret');
  if (typed && !calm) {
    const text = typed.getAttribute('aria-label');
    let i = 0;
    typed.textContent = '';
    const type = () => { typed.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(type, 45); };
    setTimeout(type, 500);
  }

  /* 5. Photo viewer */
  const photoBtn = $('button[aria-label="View my photo larger"]');
  const box = document.createElement('div');
  box.id = 'lightbox';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Photo of Shivam Shinde');
  box.innerHTML = '<button type="button" aria-label="Close">&times;</button><img src="assets/shivam.jpg" alt="Portrait of Shivam Shinde">';
  document.body.append(box);
  const closeBox = () => { if (!box.hidden) { box.hidden = true; photoBtn.focus(); } };
  photoBtn.addEventListener('click', () => { box.hidden = false; $('button', box).focus(); });
  box.addEventListener('click', closeBox);
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeBox(); setMenu(false); } });

  /* 6. Card tilt and cursor glow (mouse only) */
  if (!calm && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('.tilt').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
      });
      card.addEventListener('pointerleave', () => card.style.transform = '');
    });
    const dot = $('#cursor-dot');
    addEventListener('pointermove', e => {
      dot.style.opacity = 1;
      dot.style.transform = `translate3d(${e.clientX - 18}px, ${e.clientY - 18}px, 0)`;
    });
  }

  /* 7. Background particles and rings around the photo */
  const [bg, orbit] = $$('canvas');
  const css = getComputedStyle(document.documentElement);
  const cyan = css.getPropertyValue('--color-primary').trim();
  const amber = css.getPropertyValue('--color-secondary').trim();
  const dots = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), v: 0.2 + Math.random() }));
  function fit(c) {
    const w = c.clientWidth, h = c.clientHeight;
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    const g = c.getContext('2d');
    g.clearRect(0, 0, w, h);
    return [g, w, h];
  }
  function draw(t) {
    let [g, w, h] = fit(bg);
    g.fillStyle = cyan;
    dots.forEach(d => g.fillRect(d.x * w, (d.y * h + t * 0.01 * d.v) % h, 2, 2));
    [g, w, h] = fit(orbit);
    [[0.24, 1, cyan], [0.34, -0.7, amber], [0.44, 0.45, cyan]].forEach(([size, speed, color], n) => {
      const r = w * size, angle = t * 0.0005 * speed + n * 2;
      g.strokeStyle = g.fillStyle = color;
      g.globalAlpha = 0.25;
      g.beginPath(); g.arc(w / 2, h / 2, r, 0, Math.PI * 2); g.stroke();
      g.globalAlpha = 1;
      g.beginPath(); g.arc(w / 2 + r * Math.cos(angle), h / 2 + r * Math.sin(angle), 4, 0, Math.PI * 2); g.fill();
    });
    if (!calm) requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();
