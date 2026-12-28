(function () {
  'use strict';

  // Print / PDF button (bound via JS to satisfy strict CSP: script-src 'self')
  const printBtn = document.getElementById('printBtn');
  if (printBtn) {
    printBtn.addEventListener('click', function () {
      window.print();
    });
  }

  // Reading progress bar, fixed header elevation & active section highlight
  const progressBar = document.getElementById('progressBar');
  const masthead = document.querySelector('.masthead');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = navLinks
    .map(function (link) {
      const href = link.getAttribute('href');
      return href && href.startsWith('#') ? document.querySelector(href) : null;
    })
    .filter(Boolean);

  function updateScrollUI() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (progressBar) {
      progressBar.style.width = pct + '%';
    }

    if (masthead) {
      masthead.classList.toggle('scrolled', scrollTop > 12);
    }

    const offset = scrollTop + 120;
    let activeId = '';
    for (let i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop <= offset) {
        activeId = sections[i].id;
      }
    }

    navLinks.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('href') === '#' + activeId);
    });
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  // Season filter tabs for 2026 Activity Grid
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const activityCards = Array.from(document.querySelectorAll('.activity-card'));

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterButtons.forEach(function (b) {
        b.classList.remove('active');
      });
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      activityCards.forEach(function (card) {
        if (filter === 'all' || card.dataset.season === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Lightbox viewer
  const lightboxImages = Array.from(document.querySelectorAll('img[data-lightbox="true"]'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let currentIndex = 0;

  function openLightbox(index) {
    if (!lightbox || !lightboxImg || !lightboxImages.length) return;
    currentIndex = index;
    const target = lightboxImages[currentIndex];
    lightboxImg.src = target.src;
    lightboxImg.alt = target.alt || '';
    if (lightboxCaption) {
      lightboxCaption.textContent = target.dataset.caption || target.alt || '';
    }
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function stepLightbox(delta) {
    if (!lightboxImages.length) return;
    currentIndex = (currentIndex + delta + lightboxImages.length) % lightboxImages.length;
    openLightbox(currentIndex);
  }

  lightboxImages.forEach(function (img, idx) {
    img.addEventListener('click', function () {
      openLightbox(idx);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', function () {
      stepLightbox(-1);
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', function () {
      stepLightbox(1);
    });
  }

  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });
})();
