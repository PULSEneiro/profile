(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const video = document.getElementById('heroVideo');
  const placeholder = document.querySelector('.video-placeholder');

  // Показываем видео только после успешной загрузки пользовательского файла.
  if (video) {
    video.addEventListener('loadeddata', () => {
      video.classList.add('ready');
      if (placeholder) placeholder.style.opacity = '0';
    });
    video.addEventListener('error', () => {
      video.classList.remove('ready');
      if (placeholder) placeholder.style.opacity = '1';
    });
    video.play().catch(() => {});
  }

  // Плавное появление секций при скролле.
  const revealItems = document.querySelectorAll('.reveal, .project, .manifesto-inner, .contact-main');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('visible'));
  }

  // Кастомное свечение следует за курсором; отключено на touch и при reduced motion.
  const glow = document.querySelector('.cursor-glow');
  if (glow && !reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    window.addEventListener('pointermove', event => {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
      glow.style.opacity = '1';
    }, { passive: true });
    document.addEventListener('pointerleave', () => glow.style.opacity = '0');
  }

  // Мобильная навигация.
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  // Мягкая инерция для ссылок-якорей.
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    });
  });
})();