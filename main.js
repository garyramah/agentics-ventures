/* ═══════════════════════════════════════════
   AGENTICS.VENTURES — Main JS
   ═══════════════════════════════════════════ */

// ── DARK MODE TOGGLE ──────────────────────────────────────────────
(function () {
  const toggle = document.querySelector('[data-theme-toggle]');
  const root = document.documentElement;

  // Init: use stored or system preference
  let current = (() => {
    try { return localStorage.getItem('theme'); } catch { return null; }
  })() || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  root.setAttribute('data-theme', current);
  if (toggle) updateToggleIcon(toggle, current);

  if (toggle) {
    toggle.addEventListener('click', () => {
      current = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', current);
      try { localStorage.setItem('theme', current); } catch {}
      updateToggleIcon(toggle, current);
    });
  }

  function updateToggleIcon(btn, theme) {
    btn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    btn.innerHTML = theme === 'dark'
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="5"/>
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
        </svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
        </svg>`;
  }
})();

// ── MOBILE MENU ───────────────────────────────────────────────────
(function () {
  const toggle = document.querySelector('.mobile-menu-toggle');
  const nav = document.getElementById('mobile-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav.hidden = expanded;
  });

  // Close on link click
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      nav.hidden = true;
    });
  });
})();

// ── STICKY HEADER SCROLL SHADOW ───────────────────────────────────
(function () {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const obs = new IntersectionObserver(([entry]) => {
    header.classList.toggle('scrolled', !entry.isIntersecting);
  }, { rootMargin: '-1px 0px 0px 0px', threshold: [1] });

  const sentinel = document.getElementById('top');
  if (sentinel) obs.observe(sentinel);
})();

// ── REVEAL ON SCROLL ──────────────────────────────────────────────
(function () {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        obs.unobserve(e.target);
      }
    });
  }, { rootMargin: '0px 0px -60px 0px', threshold: 0.08 });

  items.forEach(el => obs.observe(el));
})();

// ── PORTFOLIO FILTER ──────────────────────────────────────────────
(function () {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.venture-card');
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.getAttribute('data-filter');

      cards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.classList.remove('hidden');
          card.style.display = '';
        } else {
          card.classList.add('hidden');
          card.style.display = 'none';
        }
      });
    });
  });
})();

// ── NEWSLETTER FORM ───────────────────────────────────────────────
(function () {
  const form = document.getElementById('newsletter-form');
  const msg = document.getElementById('newsletter-msg');
  if (!form || !msg) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.querySelector('input[name="email"]').value.trim();
    if (!email) return;

    // Simulate subscription
    msg.textContent = '✓ You\'re subscribed. Welcome to the Agentics community.';
    msg.style.color = 'var(--color-accent)';
    form.reset();

    setTimeout(() => { msg.textContent = ''; }, 5000);
  });
})();

// ── CONTACT FORM ──────────────────────────────────────────────────
(function () {
  const form = document.getElementById('contact-form');
  const msg = document.getElementById('form-msg');
  if (!form || !msg) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    const name = form.querySelector('#cf-name').value.trim();
    const email = form.querySelector('#cf-email').value.trim();
    const type = form.querySelector('#cf-type').value;
    const message = form.querySelector('#cf-message').value.trim();

    if (!name || !email || !type || !message) {
      msg.textContent = 'Please fill in all fields.';
      msg.style.color = '#e53e3e';
      return;
    }

    // Simulate send
    btn.disabled = true;
    btn.textContent = 'Sending…';

    setTimeout(() => {
      msg.textContent = `✓ Message received, ${name}. We'll be in touch at ${email}.`;
      msg.style.color = 'var(--color-accent)';
      form.reset();
      btn.disabled = false;
      btn.textContent = 'Send Message';
      setTimeout(() => { msg.textContent = ''; }, 6000);
    }, 1200);
  });
})();

// ── SMOOTH ANCHOR SCROLL ──────────────────────────────────────────
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();

// ── NODE HOVER PARALLAX (hero) ─────────────────────────────────────
(function () {
  const hero = document.querySelector('.hero');
  const orbs = document.querySelectorAll('.hero-orb');
  if (!hero || !orbs.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const mx = (e.clientX - rect.left) / rect.width - 0.5;
    const my = (e.clientY - rect.top) / rect.height - 0.5;

    orbs.forEach((orb, i) => {
      const factor = (i + 1) * 12;
      orb.style.transform = `translate(${mx * factor}px, ${my * factor}px)`;
    });
  });

  hero.addEventListener('mouseleave', () => {
    orbs.forEach(orb => { orb.style.transform = ''; });
  });
})();
