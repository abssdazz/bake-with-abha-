/* =====================================================
   BAKE WITH ABHA — Main JavaScript
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ── Navbar scroll effect ──
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  // ── Active nav link on scroll ──
  const sections  = document.querySelectorAll('section[id], footer[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  const activateLink = (id) => {
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) activateLink(entry.target.id);
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach(s => observer.observe(s));

  // ── Hamburger menu toggle ──
  const hamburger = document.getElementById('hamburger');
  const navLinksEl = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    navLinksEl.classList.toggle('open');
    document.body.style.overflow = navLinksEl.classList.contains('open') ? 'hidden' : '';
  });

  // Close nav on link click (mobile)
  navLinksEl.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinksEl.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ── Fade-in on scroll ──
  const fadeEls = document.querySelectorAll('.fade-in');

  const fadeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          fadeObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  fadeEls.forEach(el => fadeObserver.observe(el));

  // ── Quantity selectors & order total ──
  let orderTotal = 0;
  const totalEl  = document.getElementById('order-total-price');

  document.querySelectorAll('.menu-item').forEach(item => {
    const minusBtn  = item.querySelector('.qty-btn.minus');
    const plusBtn   = item.querySelector('.qty-btn.plus');
    const qtyVal    = item.querySelector('.qty-val');
    const price     = parseInt(item.dataset.price, 10);

    let qty = 0;

    plusBtn.addEventListener('click', () => {
      qty++;
      qtyVal.textContent = qty;
      orderTotal += price;
      updateTotal();
    });

    minusBtn.addEventListener('click', () => {
      if (qty <= 0) return;
      qty--;
      qtyVal.textContent = qty;
      orderTotal -= price;
      updateTotal();
    });
  });

  function updateTotal() {
    totalEl.textContent = `₹${orderTotal.toLocaleString('en-IN')}`;
  }

  // ── Order form submit ──
  const orderForm    = document.getElementById('order-form');
  const orderSuccess = document.getElementById('order-success');

  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      orderForm.style.display = 'none';
      orderSuccess.classList.add('visible');

      // Scroll the card into view
      orderSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  // ── Smooth hash anchor scrolling (extra polish) ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 72; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

});
