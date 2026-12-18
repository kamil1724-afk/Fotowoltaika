(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('navigation');
  if (toggle && nav) {
    document.documentElement.classList.add('js-ready');
    const closeMenu = () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    };
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        closeMenu();
        toggle.focus();
      }
    });
  }
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const sections = document.querySelectorAll('.section');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06 });
    sections.forEach(section => {
      section.classList.add('reveal');
      observer.observe(section);
    });
    document.documentElement.classList.add('reveal-ready');
  }
  const contact = document.getElementById('contact-value');
  if (contact) {
    contact.addEventListener('input', () => contact.setCustomValidity(''));
    contact.form.addEventListener('submit', event => {
      const value = contact.value.trim();
      const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      const digits = value.replace(/\D/g, '');
      const phone = /^[+\d\s().-]+$/.test(value) && digits.length >= 7 && digits.length <= 15;
      if (!email && !phone) {
        event.preventDefault();
        contact.setCustomValidity('Podaj poprawny adres e-mail lub numer telefonu.');
        contact.reportValidity();
      } else {
        document.getElementById('form-note').textContent = 'Trwa wysyłanie zapytania…';
      }
    });
  }
})();
