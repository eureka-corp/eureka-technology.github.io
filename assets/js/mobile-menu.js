document.addEventListener('DOMContentLoaded', function() {
  // Elements
  const navbar = document.querySelector('.navbar');
  const navbarToggler = document.querySelector('.navbar-toggler');
  const mobileOffcanvas = document.getElementById('mobileOffcanvas');
  const offcanvasClose = document.querySelector('.offcanvas-close');
  const overlay = document.querySelector('.mobile-menu-overlay');
  const navLinks = document.querySelectorAll('.mobile-nav-list .nav-link');
  let lastFocusedElement = null;

  // Hamburger toggler
  function openMenu() {
    mobileOffcanvas.classList.add('show');
    overlay.classList.add('show');
    document.body.classList.add('menu-open');
    navbarToggler.setAttribute('aria-expanded', 'true');
    mobileOffcanvas.focus();
    lastFocusedElement = document.activeElement;
    // Trap focus
    trapFocus(mobileOffcanvas);
  }
  function closeMenu() {
    mobileOffcanvas.classList.remove('show');
    overlay.classList.remove('show');
    document.body.classList.remove('menu-open');
    navbarToggler.setAttribute('aria-expanded', 'false');
    if (lastFocusedElement) lastFocusedElement.focus();
  }
  function toggleMenu() {
    if (mobileOffcanvas.classList.contains('show')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  // Trap focus inside offcanvas
  function trapFocus(element) {
    const focusableEls = element.querySelectorAll('a, button, textarea, input, select, [tabindex]:not([tabindex="-1"])');
    const firstFocusable = focusableEls[0];
    const lastFocusable = focusableEls[focusableEls.length - 1];
    element.addEventListener('keydown', function(e) {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstFocusable) {
            e.preventDefault();
            lastFocusable.focus();
          }
        } else {
          if (document.activeElement === lastFocusable) {
            e.preventDefault();
            firstFocusable.focus();
          }
        }
      }
      if (e.key === 'Escape') {
        closeMenu();
      }
    });
  }

  // Hamburger click
  if (navbarToggler) {
    navbarToggler.addEventListener('click', function(e) {
      e.preventDefault();
      toggleMenu();
    });
  }
  // Close button
  if (offcanvasClose) {
    offcanvasClose.addEventListener('click', function(e) {
      e.preventDefault();
      closeMenu();
    });
  }
  // Overlay click
  if (overlay) {
    overlay.addEventListener('click', closeMenu);
  }
  // Close on nav link click
  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
  // Accessibility: close on Escape
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && mobileOffcanvas.classList.contains('show')) {
      closeMenu();
    }
  });
  // Responsive: close menu on resize to desktop
  function handleResize() {
    if (window.innerWidth >= 768) {
      closeMenu();
    }
  }
  window.addEventListener('resize', handleResize);

  // Navbar scroll state (for bg and hamburger color)
  function onScroll() {
    if (window.scrollY > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll);
  onScroll();
});
