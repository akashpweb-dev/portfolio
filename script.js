/* =========================================================
   Akash Portfolio — script.js
   Handles: mobile nav, active-link highlighting, scroll-reveal
   animations, terminal typing effect, back-to-top button,
   and contact form validation.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Mobile navigation toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close mobile menu after clicking a link
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Active nav-link highlighting on scroll ---------- */
  const sections = document.querySelectorAll('main section[id], main#home');
  const navAnchors = document.querySelectorAll('.nav-link');

  const setActiveLink = (id) => {
    navAnchors.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
    });
  };

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* ---------- Scroll-reveal animations ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback: just show everything
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Back-to-top button ---------- */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 480);
    });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Placeholder social/link guard ---------- */
  // Links that still need a real URL (GitHub/LinkedIn/demo) are marked
  // with data-placeholder so they don't silently navigate to "#".
  document.querySelectorAll('[data-placeholder]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      console.info(`Reminder: ${el.getAttribute('data-placeholder')} before this link goes live.`);
    });
  });

  /* ---------- Hero terminal typing effect ---------- */
  const terminalBody = document.getElementById('terminalBody');
  if (terminalBody) {
    const lines = [
      { text: '$ npm run build', type: 'cmd' },
      { text: 'building responsive UI...', type: 'plain' },
      { text: '$ git push origin main', type: 'cmd' },
      { text: '$ vercel --prod', type: 'cmd' },
      { text: 'deploying sriangalammancatering.in', type: 'plain' },
      { text: '✓ live and connected to Firebase', type: 'ok' },
    ];

    let lineIndex = 0;
    let charIndex = 0;
    let currentLineEl = null;

    const typeNextChar = () => {
      if (lineIndex >= lines.length) {
        // Small pause, then loop
        setTimeout(() => {
          terminalBody.innerHTML = '';
          lineIndex = 0;
          charIndex = 0;
          typeNextChar();
        }, 2600);
        return;
      }

      const current = lines[lineIndex];

      if (charIndex === 0) {
        currentLineEl = document.createElement('div');
        currentLineEl.className = 'terminal-line';
        if (current.type === 'cmd') {
          const prompt = document.createElement('span');
          prompt.className = 'prompt';
          prompt.textContent = '';
          currentLineEl.appendChild(prompt);
        }
        terminalBody.appendChild(currentLineEl);
      }

      const textNode = current.type === 'cmd'
        ? current.text.replace('$ ', '')
        : current.text;

      const displayPrefix = current.type === 'cmd' ? '$ ' : '';
      const partial = displayPrefix + textNode.slice(0, charIndex);

      currentLineEl.textContent = '';
      if (current.type === 'ok') {
        const span = document.createElement('span');
        span.className = 'ok';
        span.textContent = partial;
        currentLineEl.appendChild(span);
      } else {
        currentLineEl.textContent = partial;
      }

      const cursor = document.createElement('span');
      cursor.className = 'cursor';
      currentLineEl.appendChild(cursor);

      charIndex++;

      if (charIndex <= textNode.length) {
        setTimeout(typeNextChar, 28);
      } else {
        charIndex = 0;
        lineIndex++;
        setTimeout(typeNextChar, 380);
      }
    };

    typeNextChar();
  }

  /* ---------- Contact form validation ---------- */
  const form = document.getElementById('contactForm');
  if (form) {
    const fields = {
      name: { el: document.getElementById('name'), error: document.getElementById('nameError') },
      email: { el: document.getElementById('email'), error: document.getElementById('emailError') },
      subject: { el: document.getElementById('subject'), error: document.getElementById('subjectError') },
      message: { el: document.getElementById('message'), error: document.getElementById('messageError') },
    };
    const statusEl = document.getElementById('formStatus');

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const validateField = (key) => {
      const { el, error } = fields[key];
      const value = el.value.trim();
      let message = '';

      if (!value) {
        message = 'This field is required.';
      } else if (key === 'email' && !emailPattern.test(value)) {
        message = 'Enter a valid email address.';
      } else if (key === 'message' && value.length < 10) {
        message = 'Message should be at least 10 characters.';
      }

      error.textContent = message;
      el.closest('.form-row').classList.toggle('invalid', Boolean(message));
      return !message;
    };

    Object.keys(fields).forEach((key) => {
      fields[key].el.addEventListener('blur', () => validateField(key));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const results = Object.keys(fields).map(validateField);
      const allValid = results.every(Boolean);

      if (!allValid) {
        statusEl.textContent = 'Please fix the highlighted fields above.';
        statusEl.style.color = '#F87171';
        return;
      }

      const text = [
        `Name: ${fields.name.el.value.trim()}`,
        `Email: ${fields.email.el.value.trim()}`,
        `Subject: ${fields.subject.el.value.trim()}`,
        '',
        fields.message.el.value.trim(),
      ].join('\n');
      window.open(`https://wa.me/919342967651?text=${encodeURIComponent(text)}`, '_blank', 'noopener');

      statusEl.textContent = 'Opening WhatsApp. Press send there to deliver your message.';
      statusEl.style.color = '';
      form.reset();
    });
  }

  /* ---------- Photo tilt effect (hero avatar + about photo) ---------- */
  const tiltEls = document.querySelectorAll('.hero-avatar, .about-photo');
  const supportsHover = window.matchMedia('(hover: hover)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (supportsHover && !prefersReducedMotion) {
    tiltEls.forEach((el) => {
      const maxTilt = 14; // degrees

      const handleMove = (e) => {
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;  // 0..1
        const py = (e.clientY - rect.top) / rect.height;  // 0..1
        const tiltX = (px - 0.5) * maxTilt * 2;
        const tiltY = -(py - 0.5) * maxTilt * 2;

        el.style.setProperty('--tiltX', `${tiltX}deg`);
        el.style.setProperty('--tiltY', `${tiltY}deg`);
        el.style.setProperty('--tiltScale', '1.06');
        el.classList.add('tilting');
      };

      const resetTilt = () => {
        el.style.setProperty('--tiltX', '0deg');
        el.style.setProperty('--tiltY', '0deg');
        el.style.setProperty('--tiltScale', '1');
        el.classList.remove('tilting');
      };

      el.addEventListener('mousemove', handleMove);
      el.addEventListener('mouseleave', resetTilt);
    });
  }

});
