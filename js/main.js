/* ═══════════════════════════════════════════════════
   PROJECT CARDS — RENDERED FROM projects/data.js
═══════════════════════════════════════════════════ */
(function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid || !window.PROJECTS) return;

  const GITHUB_ICON = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></svg>`;
  const LINK_ICON  = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`;

  grid.innerHTML = window.PROJECTS.map(p => {
    const detailUrl = `projects/${p.id}/index.html`;

    // Overlay button: prefer live → github → category label
    const overlayBtn = p.live
      ? `<a href="${p.live}" target="_blank" rel="noopener" class="project-link-btn">View Live →</a>`
      : p.github
        ? `<a href="${p.github}" target="_blank" rel="noopener" class="project-link-btn">View on GitHub →</a>`
        : `<span class="project-link-btn">${p.category}</span>`;

    const tags = p.tags.map(t => `<span>${t}</span>`).join('');

    const links = [
      p.github ? `<a href="${p.github}" target="_blank" rel="noopener">${GITHUB_ICON} GitHub</a>` : '',
      p.live   ? `<a href="${p.live}"   target="_blank" rel="noopener">${LINK_ICON} Live Demo</a>` : '',
      `<a href="${detailUrl}">
         <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
         Details
       </a>`,
    ].filter(Boolean).join('');

    return `
      <div class="project-card reveal">
        <a href="${detailUrl}" class="project-img-wrap">
          <img src="${p.thumbnail}" alt="${p.title}" class="project-img" />
          <div class="project-overlay">${overlayBtn}</div>
        </a>
        <div class="project-body">
          <h3><a href="${detailUrl}" style="color:inherit">${p.title}</a></h3>
          <p>${p.shortDesc}</p>
          <div class="project-tags">${tags}</div>
          <div class="project-links">${links}</div>
        </div>
      </div>`;
  }).join('');

  // Re-observe newly created cards for scroll reveal
  const newCards = grid.querySelectorAll('.reveal');
  if (window._revealObserver) {
    newCards.forEach(el => window._revealObserver.observe(el));
  } else {
    // fallback: make visible immediately if observer not yet set up
    newCards.forEach(el => el.classList.add('visible'));
  }
})();


/* ═══════════════════════════════════════════════════
   HERO CANVAS — DATA PIPELINE PARTICLE NETWORK
═══════════════════════════════════════════════════ */
(function initCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles, animId;
  const PARTICLE_COUNT = 80;
  const MAX_DIST = 130;

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.45;
      this.vy = (Math.random() - 0.5) * 0.45;
      this.r  = Math.random() * 1.8 + 0.6;
      this.a  = Math.random() * 0.5 + 0.2;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W) this.vx *= -1;
      if (this.y < 0 || this.y > H) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212, 149, 106, ${this.a})`;
      ctx.fill();
    }
  }

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
    particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());
  }

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MAX_DIST) {
          const alpha = (1 - dist / MAX_DIST) * 0.25;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          // alternate between cyan and purple tones
          const usePurple = (i + j) % 3 === 0;
          ctx.strokeStyle = usePurple
            ? `rgba(159, 110, 245, ${alpha})`
            : `rgba(212, 149, 106, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    animId = requestAnimationFrame(animate);
  }

  window.addEventListener('resize', () => {
    cancelAnimationFrame(animId);
    resize();
    animate();
  });

  resize();
  animate();
})();


/* ═══════════════════════════════════════════════════
   TYPEWRITER EFFECT
═══════════════════════════════════════════════════ */
(function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const strings = [
    'Data Engineer',
    'Big Data Architect',
    'Azure & AWS Expert',
    'PySpark Developer',
    'Agentic AI Builder',
    'ETL Pipeline Engineer',
  ];

  let sIdx = 0, cIdx = 0, deleting = false;
  const TYPE_SPEED = 90, DELETE_SPEED = 45, PAUSE = 1800;

  function type() {
    const current = strings[sIdx];
    if (!deleting) {
      el.textContent = current.slice(0, ++cIdx);
      if (cIdx === current.length) {
        deleting = true;
        setTimeout(type, PAUSE);
        return;
      }
    } else {
      el.textContent = current.slice(0, --cIdx);
      if (cIdx === 0) {
        deleting = false;
        sIdx = (sIdx + 1) % strings.length;
      }
    }
    setTimeout(type, deleting ? DELETE_SPEED : TYPE_SPEED);
  }

  setTimeout(type, 600);
})();


/* ═══════════════════════════════════════════════════
   SCROLL REVEAL — INTERSECTION OBSERVER
═══════════════════════════════════════════════════ */
(function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return;
      const siblings = [...entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')];
      const delay = siblings.indexOf(entry.target) * 80;
      setTimeout(() => entry.target.classList.add('visible'), Math.min(delay, 400));
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  window._revealObserver = observer;
  items.forEach(el => observer.observe(el));
})();


/* ═══════════════════════════════════════════════════
   SKILL BAR ANIMATIONS
═══════════════════════════════════════════════════ */
(function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  if (!fills.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.style.width = (el.dataset.width || 0) + '%';
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  fills.forEach(el => observer.observe(el));
})();


/* ═══════════════════════════════════════════════════
   COUNTER ANIMATION
═══════════════════════════════════════════════════ */
(function initCounters() {
  const nums = document.querySelectorAll('.stat-num');
  if (!nums.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      let current = 0;
      const step = Math.ceil(target / 30);
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current;
        if (current >= target) clearInterval(timer);
      }, 40);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  nums.forEach(el => observer.observe(el));
})();


/* ═══════════════════════════════════════════════════
   STICKY NAV + ACTIVE SECTION TRACKING
═══════════════════════════════════════════════════ */
(function initNav() {
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Scrolled class for glass effect
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
    highlightActive();
  }, { passive: true });

  function highlightActive() {
    const scrollY = window.scrollY + 120;
    let active = '';
    sections.forEach(sec => {
      if (sec.offsetTop <= scrollY) active = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + active);
    });
  }

  // Smooth scroll for nav links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href.startsWith('#')) return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      // close mobile menu
      document.getElementById('nav-links').classList.remove('open');
      document.getElementById('hamburger').classList.remove('open');
    });
  });

  highlightActive();
})();


/* ═══════════════════════════════════════════════════
   HAMBURGER MENU
═══════════════════════════════════════════════════ */
(function initHamburger() {
  const btn = document.getElementById('hamburger');
  const links = document.getElementById('nav-links');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    links.classList.toggle('open');
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !links.contains(e.target)) {
      btn.classList.remove('open');
      links.classList.remove('open');
    }
  });
})();


/* ═══════════════════════════════════════════════════
   CURSOR GLOW (subtle pointer tracking on hero)
═══════════════════════════════════════════════════ */
(function initCursorGlow() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  let glow = document.createElement('div');
  glow.style.cssText = `
    position:absolute;pointer-events:none;z-index:0;
    width:400px;height:400px;border-radius:50%;
    background:radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%);
    transform:translate(-50%,-50%);
    transition:left 0.15s ease, top 0.15s ease;
    left:-200px;top:-200px;
  `;
  hero.appendChild(glow);

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    glow.style.left = (e.clientX - rect.left) + 'px';
    glow.style.top  = (e.clientY - rect.top) + 'px';
  });
})();
