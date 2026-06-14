/* ==========================================================================
   BEAUTYLUX — MAIN JAVASCRIPT
   ========================================================================== */

   document.addEventListener('DOMContentLoaded', () => {

    /* ----------------------------------------------------------------------
       1. PRELOADER
    ---------------------------------------------------------------------- */
    const preloader = document.querySelector('.preloader');
  
    window.addEventListener('load', () => {
      setTimeout(() => {
        if (preloader) preloader.classList.add('hidden');
      }, 400);
    });
  
    // Fallback in case 'load' already fired
    if (document.readyState === 'complete') {
      setTimeout(() => {
        if (preloader) preloader.classList.add('hidden');
      }, 400);
    }
  
  
    /* ----------------------------------------------------------------------
       2. HEADER SCROLL EFFECT
    ---------------------------------------------------------------------- */
    const header = document.getElementById('header');
  
    const handleHeaderScroll = () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
  
    window.addEventListener('scroll', handleHeaderScroll);
    handleHeaderScroll();
  
  
    /* ----------------------------------------------------------------------
       3. MOBILE MENU TOGGLE
    ---------------------------------------------------------------------- */
    const menuBtn = document.getElementById('menuBtn');
    const navLinks = document.getElementById('navLinks');
  
    if (menuBtn && navLinks) {
      menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
      });
  
      // Close menu when a nav link is clicked
      navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          menuBtn.classList.remove('active');
          navLinks.classList.remove('active');
        });
      });
    }
  
  
    /* ----------------------------------------------------------------------
       4. ACTIVE NAV LINK ON SCROLL
    ---------------------------------------------------------------------- */
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-links a');
  
    const setActiveLink = () => {
      let current = '';
      const scrollPos = window.scrollY + 150;
  
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
  
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
          current = section.getAttribute('id');
        }
      });
  
      navAnchors.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    };
  
    window.addEventListener('scroll', setActiveLink);
  
  
    /* ----------------------------------------------------------------------
       5. SCROLL REVEAL ANIMATIONS (fade-up)
    ---------------------------------------------------------------------- */
    const fadeElements = document.querySelectorAll('.fade-up');
  
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });
  
    fadeElements.forEach(el => revealObserver.observe(el));
  
    // Reveal hero elements immediately on load (they're above the fold)
    document.querySelectorAll('.hero .fade-up').forEach(el => {
      revealObserver.unobserve(el);
      setTimeout(() => el.classList.add('visible'), 100);
    });
  
  
    /* ----------------------------------------------------------------------
       6. HERO STATS COUNTER ANIMATION
    ---------------------------------------------------------------------- */
    const counters = document.querySelectorAll('.counter');
    let countersStarted = false;
  
    const animateCounters = () => {
      if (countersStarted) return;
      countersStarted = true;
  
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'), 10);
        const duration = 1500;
        const startTime = performance.now();
  
        const updateCounter = (currentTime) => {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const value = Math.floor(progress * target);
  
          counter.textContent = value.toLocaleString();
  
          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target.toLocaleString();
          }
        };
  
        requestAnimationFrame(updateCounter);
      });
    };
  
    const heroStats = document.querySelector('.hero-stats');
  
    if (heroStats) {
      // Start counters shortly after load since hero is visible immediately
      setTimeout(animateCounters, 600);
    }
  
  
    /* ----------------------------------------------------------------------
       7. PRICING TABS
    ---------------------------------------------------------------------- */
    const tabBtns = document.querySelectorAll('.tab-btn');
    const pricePanels = document.querySelectorAll('.price-panel');
  
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab');
  
        tabBtns.forEach(b => b.classList.remove('active'));
        pricePanels.forEach(p => p.classList.remove('active'));
  
        btn.classList.add('active');
  
        const targetPanel = document.getElementById(target);
        if (targetPanel) targetPanel.classList.add('active');
      });
    });
  
  
    /* ----------------------------------------------------------------------
       8. BACK TO TOP BUTTON
    ---------------------------------------------------------------------- */
    const topBtn = document.getElementById('topBtn');
  
    const handleTopBtn = () => {
      if (window.scrollY > 400) {
        topBtn.classList.add('show');
      } else {
        topBtn.classList.remove('show');
      }
    };
  
    window.addEventListener('scroll', handleTopBtn);
    handleTopBtn();
  
    if (topBtn) {
      topBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  
  
    /* ----------------------------------------------------------------------
       9. GALLERY LIGHTBOX (simple click to enlarge)
    ---------------------------------------------------------------------- */
    const galleryItems = document.querySelectorAll('.gallery-item img');
  
    galleryItems.forEach(img => {
      img.addEventListener('click', () => {
        const overlay = document.createElement('div');
        overlay.classList.add('lightbox-overlay');
  
        const lightboxImg = document.createElement('img');
        lightboxImg.src = img.src;
  
        const closeBtn = document.createElement('span');
        closeBtn.classList.add('lightbox-close');
        closeBtn.innerHTML = '&times;';
  
        overlay.appendChild(lightboxImg);
        overlay.appendChild(closeBtn);
        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden';
  
        requestAnimationFrame(() => overlay.classList.add('active'));
  
        const closeLightbox = () => {
          overlay.classList.remove('active');
          document.body.style.overflow = '';
          setTimeout(() => overlay.remove(), 300);
        };
  
        overlay.addEventListener('click', (e) => {
          if (e.target === overlay || e.target === closeBtn) {
            closeLightbox();
          }
        });
  
        document.addEventListener('keydown', function escClose(e) {
          if (e.key === 'Escape') {
            closeLightbox();
            document.removeEventListener('keydown', escClose);
          }
        });
      });
    });
  
  });
  