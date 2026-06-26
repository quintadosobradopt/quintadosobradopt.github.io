document.addEventListener('DOMContentLoaded', () => {
  if (typeof i18n !== 'undefined') i18n.init();

  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      menuToggle.classList.toggle('open');
    });
  }

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.header')) {
      nav?.classList.remove('open');
      menuToggle?.classList.remove('open');
    }
  });

  const images = document.querySelectorAll('.room-gallery img');
  images.forEach(img => {
    img.addEventListener('click', () => {
      const overlay = document.createElement('div');
      overlay.className = 'lightbox-overlay';
      overlay.style.cssText = `
        position: fixed; inset: 0; background: rgba(0,0,0,0.92);
        z-index: 9999; display: flex; align-items: center;
        justify-content: center; cursor: pointer; padding: 40px;
        backdrop-filter: blur(8px);
      `;
      const fullImg = document.createElement('img');
      fullImg.src = img.src;
      fullImg.style.cssText = 'max-width: 90vw; max-height: 90vh; object-fit: contain; border-radius: 12px; box-shadow: 0 20px 60px rgba(0,0,0,0.5);';
      overlay.appendChild(fullImg);
      overlay.addEventListener('click', () => overlay.remove());
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') overlay.remove(); }, { once: true });
      document.body.appendChild(overlay);
    });
  });

  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    const imagesData = heroBg.getAttribute('data-images');
    if (imagesData) {
      const imgArray = imagesData.split(',');
      let current = 0;
      const changeBg = () => {
        current = (current + 1) % imgArray.length;
        heroBg.style.backgroundImage = `url(${imgArray[current].trim()})`;
        heroBg.style.transition = 'background-image 1.5s ease';
      };
      if (imgArray.length > 1) {
        setInterval(changeBg, 6000);
      }
    }
  }

  const revealElements = document.querySelectorAll('.section, .section-header, .about-preview, .contact-grid, .amenities-grid, .testimonials-grid, .card-grid, .room-section, ');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => {
    if (!el.classList.contains('card')) {
      el.classList.add('reveal');
      revealObserver.observe(el);
    }
  });

  const cards = document.querySelectorAll('.card');
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0) scale(1)';
        cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  cards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(24px)';
    card.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    card.style.transitionDelay = (i % 3) * 0.12 + 's';
    cardObserver.observe(card);
  });

  const header = document.getElementById('header');
  let lastScroll = 0;

  if (header) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY > 60) {
        header.classList.add('header--scrolled');
      } else {
        header.classList.remove('header--scrolled');
      }
      lastScroll = scrollY;
    }, { passive: true });
  }

  const backBtn = document.createElement('button');
  backBtn.className = 'back-to-top';
  backBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="18 15 12 9 6 15"></polyline></svg>';
  backBtn.setAttribute('aria-label', 'Voltar ao topo');
  document.body.appendChild(backBtn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backBtn.classList.add('back-to-top--visible');
    } else {
      backBtn.classList.remove('back-to-top--visible');
    }
  }, { passive: true });

  backBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const heroParallax = document.querySelector('.hero-bg');
  if (heroParallax) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        heroParallax.style.transform = `translateY(${scrolled * 0.3}px)`;
      }
    }, { passive: true });
  }
});
