
    // ===== Utilities =====
    const prefersReduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ===== Sticky shadow on scroll =====
    const header = document.querySelector('.site-header');
    const setShadow = () => {
      if (window.scrollY > 6) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
    };
    setShadow();
    window.addEventListener('scroll', setShadow, { passive: true });

    // ===== Mobile menu toggle =====
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('nav');

    function toggleNav(force) {
      const willOpen = force ?? !nav.classList.contains('open');
      nav.classList.toggle('open', willOpen);
      burger.setAttribute('aria-expanded', String(willOpen));
      burger.setAttribute('aria-label', willOpen ? 'Close menu' : 'Open menu');
    }

    burger.addEventListener('click', () => toggleNav());

    // Close nav if clicking outside on mobile
    document.addEventListener('click', (e) => {
      if (window.matchMedia('(max-width: 900px)').matches) {
        if (!nav.contains(e.target) && !burger.contains(e.target)) toggleNav(false);
      }
    });

    // Close menu with Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        // Close dropdowns and mobile menu
        document.querySelectorAll('[data-dropdown]').forEach(d => d.setAttribute('aria-expanded', 'false'));
        toggleNav(false);
      }
    });

    // ===== Dropdown logic (click + keyboard) =====
    document.querySelectorAll('[data-dropdown]').forEach(drop => {
      const toggleBtn = drop.querySelector('.dropdown-toggle');
      const menu = drop.querySelector('.dropdown-menu');

      function setOpen(open){
        drop.setAttribute('aria-expanded', String(open));
        toggleBtn.setAttribute('aria-expanded', String(open));
      }

      // Open/close on click
      toggleBtn.addEventListener('click', (e) => {
        const isOpen = drop.getAttribute('aria-expanded') === 'true';
        // Close other dropdowns
        document.querySelectorAll('[data-dropdown]').forEach(d => d !== drop && d.setAttribute('aria-expanded', 'false'));
        setOpen(!isOpen);
      });

      // Keyboard: Enter/Space opens; ArrowDown focuses first item
      toggleBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const isOpen = drop.getAttribute('aria-expanded') === 'true';
          setOpen(!isOpen);
          if (!isOpen) {
            const firstLink = menu.querySelector('a');
            firstLink?.focus();
          }
        }
        if (e.key === 'ArrowDown') { e.preventDefault(); menu.querySelector('a')?.focus(); }
      });

      // Click outside closes
      document.addEventListener('click', (e) => {
        if (!drop.contains(e.target) && drop.getAttribute('aria-expanded') === 'true') setOpen(false);
      });

      // Focus trap inside dropdown with Arrow keys
      menu.addEventListener('keydown', (e) => {
        const links = [...menu.querySelectorAll('a')];
        const idx = links.indexOf(document.activeElement);
        if (e.key === 'ArrowDown') { e.preventDefault(); links[(idx + 1) % links.length]?.focus(); }
        if (e.key === 'ArrowUp')   { e.preventDefault(); links[(idx - 1 + links.length) % links.length]?.focus(); }
        if (e.key === 'Home')      { e.preventDefault(); links[0]?.focus(); }
        if (e.key === 'End')       { e.preventDefault(); links[links.length - 1]?.focus(); }
      });
    });

    // ===== Optional: fake search submit =====
    document.querySelector('.search')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = e.currentTarget.q.value.trim();
      if (!q) return alert('Type something to search');
      alert(`You searched for: ${q}`);
    });

    // Respect reduced motion
    if (prefersReduce) {
      document.querySelectorAll('*').forEach(el => {
        el.style.scrollBehavior = 'auto';
        el.style.transition = 'none';
      });
    }
  