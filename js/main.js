/* ==========================================================================
   Dr. Kiran Bedi Multi-Page Official Portal — Shared Interactive Controller
   Sticky Nav, Counters, Carousel, Countdown, Page Filters, FAQ & Site Search
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Authentic 18-Stage Career Milestones Dataset (Sourced from kiranbedi.com)
     ------------------------------------------------------------------------ */
  const CAREER_MILESTONES = [
    {
      year: '2026',
      era: 'governance',
      role: 'Founder, Bharat Skills Exchange ("Start-Up at 77")',
      desc: 'Launched on 9 June 2026 — a tech-powered ecosystem built on Trust, Transparency, and Technology connecting learners, verified training institutes, and employers.',
      img: 'assets/images/hero-bse-banner.jpg'
    },
    {
      year: '2016–2021',
      era: 'governance',
      role: '24th Lieutenant Governor of Puducherry',
      desc: 'Served from 29 May 2016 to 16 Feb 2021, pioneering the TEA (Trust, Empowerment, Accountability) model of transparent, citizen-first governance.',
      img: 'assets/images/career-lg-puducherry.jpg'
    },
    {
      year: '2007',
      era: 'reform',
      role: 'DGP, Bureau of Police Research & Development (BPRD)',
      desc: 'Led national research and modernization initiatives for Indian police forces in her final posting in the Indian Police Service.',
      img: 'assets/images/career-dgp-bprd.jpg'
    },
    {
      year: '2005–2006',
      era: 'reform',
      role: 'Director General, Home Guards',
      desc: 'Created the "Yellow Alert" rapid mobilization framework, training thousands of civil defence and Home Guard volunteers for crisis response.',
      img: 'assets/images/career-home-guards.jpg'
    },
    {
      year: '2003',
      era: 'reform',
      role: 'First Woman UN Civilian Police Advisor',
      desc: 'Appointed to the United Nations Department of Peacekeeping Operations — the first woman ever to hold this prestigious global post.',
      img: 'assets/images/career-un-advisor.jpg'
    },
    {
      year: '1999',
      era: 'reform',
      role: 'Joint Commissioner, Police Training College',
      desc: 'Introduced Vipassana meditation for the very first time in police officer training at the Police Training College.',
      img: 'assets/images/career-ptc-1999.jpg'
    },
    {
      year: '1999',
      era: 'policing',
      role: 'Inspector General of Police, Chandigarh',
      desc: 'Her shortest and most talked-about posting as IGP Chandigarh, lasting 40 days of decisive policing reform.',
      img: 'assets/images/career-chandigarh.jpg'
    },
    {
      year: '1997–1998',
      era: 'governance',
      role: 'Special Secretary to Lt. Governor of Delhi',
      desc: 'Set up an agile public grievance redressal system in the office of Delhi Lt. Governor Tejendra Khanna in record time.',
      img: 'assets/images/career-lg-delhi.jpg'
    },
    {
      year: '1993–1994',
      era: 'reform',
      role: 'IG Prisons Tihar & Ramon Magsaysay Awardee',
      desc: 'Transformed Tihar Jail into "Tihar Ashram" through literacy, meditation, and reform, winning the 1994 Ramon Magsaysay Award and founding India Vision Foundation.',
      img: 'assets/images/career-tihar.jpg'
    },
    {
      year: '1990–1993',
      era: 'policing',
      role: 'DIG Range, Mizoram',
      desc: 'Transferred to Mizoram as DIG Range, where she confronted rampant substance abuse through community-driven rehabilitation.',
      img: 'assets/images/career-mizoram.jpg'
    },
    {
      year: '1986',
      era: 'reform',
      role: 'DCP North Delhi & Birth of Navjyoti',
      desc: 'Combated drug abuse in Yamuna Pushta slums through persuasive rehabilitation and community trust — launching Navjyoti.',
      img: 'assets/images/career-north-1986.jpg'
    },
    {
      year: '1986',
      era: 'governance',
      role: 'Deputy Director, DGIC (Industrial Development)',
      desc: 'Served in a decisive non-police assignment monitoring national industrial relations and producing strategic intelligence reports.',
      img: 'assets/images/career-dgic-1986.jpg'
    },
    {
      year: '1983',
      era: 'policing',
      role: 'Special Traffic Police, Goa',
      desc: 'Led specialized traffic discipline and public road safety administration during her posting in Goa.',
      img: 'assets/images/career-goa-1983.jpg'
    },
    {
      year: '1981–1982',
      era: 'policing',
      role: 'DCP Traffic, Delhi (1982 Asian Games)',
      desc: 'Sole DCP Traffic for all of New Delhi, successfully orchestrating city-wide traffic management for the 1982 Asian Games with fearless rule-of-law enforcement.',
      img: 'assets/images/career-traffic-1981.jpg'
    },
    {
      year: '1980–1981',
      era: 'policing',
      role: 'DCP West Delhi (Participative Policing)',
      desc: 'Pioneered participative community policing and joint citizen-police night patrolling to dramatically reduce crime.',
      img: 'assets/images/career-west-1980.jpg'
    },
    {
      year: '1979',
      era: 'policing',
      role: 'ACP New Delhi & President\'s Gallantry Award',
      desc: 'Led policing in Chanakyapuri covering Parliament House and Rashtrapati Bhavan, earning the prestigious Gallantry Award for exceptional courage.',
      img: 'assets/images/career-ips-1979.jpg'
    },
    {
      year: '1972–1975',
      era: 'policing',
      role: 'First Woman IPS Officer (Mt. Abu & ASP Chanakyapuri)',
      desc: 'Reported to National Police Academy, Mount Abu (1972) as the only woman in a batch of 80 before taking her first posting as ASP Chanakyapuri (1975).',
      img: 'assets/images/career-npa-1972.png'
    },
    {
      year: '1966',
      era: 'policing',
      role: 'Asian Tennis Champion',
      desc: 'Trained by her father Parkash Peshawaria from age 9 alongside her sisters, rising to win national and Asian championship titles on the court.',
      img: 'assets/images/career-tennis-1966.jpg'
    }
  ];

  /* Multi-Page Search Index */
  const SEARCH_INDEX = [
    {
      title: 'About Dr. Kiran Bedi & Family Legacy',
      category: 'Page • About',
      text: 'Biography, IIT Delhi PhD, Parents & Sisters, Awards, Upcoming Movie BEDI, and all 18 Career Milestones.',
      url: 'about.html'
    },
    {
      title: 'Bharat Skills Exchange ("Start-Up at 77" — June 2026)',
      category: 'Page • Mission',
      text: 'Technology-powered social enterprise connecting learners, verified training institutes, employers, and sponsors.',
      url: 'mission.html#bse'
    },
    {
      title: 'Navjyoti India Foundation (Est. 1986)',
      category: 'Page • Mission',
      text: 'Drug de-addiction, child education, women empowerment, and rural centers in Rohini, Bawana & Gurugram.',
      url: 'mission.html#foundations'
    },
    {
      title: 'India Vision Foundation (Est. 1994)',
      category: 'Page • Mission',
      text: 'Founded with Ramon Magsaysay Award funds for prison reform and #SaveTheNextVictim rehabilitation.',
      url: 'mission.html#foundations'
    },
    {
      title: 'KBLL — Kiran Bedi Leadership Learnings Fellowship',
      category: 'Page • Mission',
      text: 'Free 480-hour grassroots experiential leadership fellowship for young graduates aged 21–30.',
      url: 'mission.html#kbll'
    },
    {
      title: '1st Ratan Tata Memorial Lecture & Baatcheet Events',
      category: 'Page • Events',
      text: 'Keynote at Center of Narendra Modi Studies, Baatcheet-53, Book Reading Sessions & Women\'s Day Special.',
      url: 'events.html'
    },
    {
      title: 'Fearless Governance, I Dare! & Books Library',
      category: 'Page • Books',
      text: 'All authored books, regional editions, free e-books, and #MorningNutrition daily insights.',
      url: 'books.html'
    },
    {
      title: 'Contact Office, Official Centers & Volunteer FAQ',
      category: 'Page • Contact',
      text: 'Send feedback, book speaking invitations, apply for KBLL, or view official Delhi-NCR center addresses.',
      url: 'contact.html'
    },
    ...CAREER_MILESTONES.map((m) => ({
      title: `${m.year}: ${m.role}`,
      category: 'Career Milestone',
      text: m.desc,
      url: 'about.html#timeline'
    }))
  ];

  /* ------------------------------------------------------------------------
     1. Sticky Floating Header + Back-To-Top Visibility
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop');

  function handleScroll() {
    const y = window.scrollY;
    if (siteHeader) siteHeader.classList.toggle('is-sticky', y > 40);
    if (backToTop) backToTop.classList.toggle('visible', y > 420);
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const mobileOpenBtn = document.getElementById('mobileMenuOpen');
  const mobileCloseBtn = document.getElementById('mobileMenuClose');

  function setDrawer(open) {
    if (!mobileDrawer || !mobileOverlay) return;
    mobileDrawer.classList.toggle('open', open);
    mobileOverlay.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (mobileOpenBtn) mobileOpenBtn.addEventListener('click', () => setDrawer(true));
  if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', () => setDrawer(false));
  if (mobileOverlay) mobileOverlay.addEventListener('click', () => setDrawer(false));
  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => setDrawer(false));
  });

  /* ------------------------------------------------------------------------
     3. Reveal On Scroll + Animated Stat Counters & Progress Bars
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  const countersRow = document.getElementById('countersRow');
  let countersStarted = false;

  if (countersRow) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !countersStarted) {
          countersStarted = true;
          countersRow.querySelectorAll('.counter-num').forEach((numEl) => {
            const target = parseInt(numEl.dataset.target, 10);
            const suffix = numEl.dataset.suffix || '';
            const duration = 1400;
            const start = performance.now();

            function tick(now) {
              const progress = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              numEl.textContent = `${Math.round(target * eased)}${suffix}`;
              if (progress < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
          });

          countersRow.querySelectorAll('.progress-fill').forEach((bar) => {
            bar.style.width = bar.dataset.width || '85%';
          });
          counterObserver.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    counterObserver.observe(countersRow);
  }

  /* ------------------------------------------------------------------------
     4. Mission Carousel (Home Page)
     ------------------------------------------------------------------------ */
  const track = document.getElementById('missionTrack');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const dotsWrap = document.getElementById('carouselDots');

  if (track && prevBtn && nextBtn) {
    const cards = Array.from(track.children);
    let currentIndex = 0;

    function getVisibleCount() {
      if (window.innerWidth <= 720) return 1;
      if (window.innerWidth <= 1180) return 2;
      return 3;
    }

    function getMaxIndex() {
      return Math.max(0, cards.length - getVisibleCount());
    }

    function renderDots() {
      if (!dotsWrap) return;
      const steps = getMaxIndex() + 1;
      dotsWrap.innerHTML = '';
      for (let i = 0; i < steps; i++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `carousel-dot${i === currentIndex ? ' active' : ''}`;
        dot.setAttribute('aria-label', `Slide ${i + 1}`);
        dot.addEventListener('click', () => {
          currentIndex = i;
          updateCarousel();
        });
        dotsWrap.appendChild(dot);
      }
    }

    function updateCarousel() {
      const maxIdx = getMaxIndex();
      if (currentIndex > maxIdx) currentIndex = maxIdx;
      const cardWidth = cards[0].getBoundingClientRect().width;
      track.style.transform = `translateX(-${currentIndex * (cardWidth + 28)}px)`;
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex >= maxIdx;
      renderDots();
    }

    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateCarousel();
      }
    });

    nextBtn.addEventListener('click', () => {
      if (currentIndex < getMaxIndex()) {
        currentIndex++;
        updateCarousel();
      }
    });

    window.addEventListener('resize', updateCarousel);
    updateCarousel();
  }

  /* ------------------------------------------------------------------------
     5. Live Countdown Timer (Home & Events Pages)
     ------------------------------------------------------------------------ */
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMins = document.getElementById('cdMins');
  const cdSecs = document.getElementById('cdSecs');

  if (cdDays && cdHours && cdMins && cdSecs) {
    const targetDate = new Date(Date.now() + (8 * 86400 + 14 * 3600 + 32 * 60 + 45) * 1000);
    function updateCountdown() {
      const diff = Math.max(0, targetDate.getTime() - Date.now());
      cdDays.textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
      cdHours.textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, '0');
      cdMins.textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, '0');
      cdSecs.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  /* ------------------------------------------------------------------------
     6. Full 18-Stage Career Timeline Renderer (About Page & Home Modal)
     ------------------------------------------------------------------------ */
  const careerPageGrid = document.getElementById('careerPageGrid');
  if (careerPageGrid) {
    careerPageGrid.innerHTML = CAREER_MILESTONES.map(
      (m) => `
      <article class="career-card" data-era="${m.era}">
        <div class="career-card-img-wrap">
          <img src="${m.img}" alt="${m.role}" class="career-card-img" />
          <span class="career-card-year">${m.year}</span>
        </div>
        <div class="career-card-body">
          <h3>${m.role}</h3>
          <p>${m.desc}</p>
        </div>
      </article>`
    ).join('');

    const eraBtns = document.querySelectorAll('[data-era-filter]');
    const eraCards = careerPageGrid.querySelectorAll('.career-card');
    eraBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const era = btn.dataset.eraFilter;
        eraBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        eraCards.forEach((card) => {
          const show = era === 'all' || card.dataset.era === era;
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  const timelineGrid = document.getElementById('timelineGrid');
  if (timelineGrid) {
    timelineGrid.innerHTML = CAREER_MILESTONES.map(
      (m) => `
      <article class="timeline-item">
        <img src="${m.img}" alt="${m.role}" class="timeline-img" />
        <div>
          <span class="timeline-year">${m.year}</span>
          <h4 class="timeline-role">${m.role}</h4>
          <p class="timeline-desc">${m.desc}</p>
        </div>
      </article>`
    ).join('');
  }

  /* ------------------------------------------------------------------------
     7. Filterable Grids (Insights on Home, Books Library on books.html)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-filter-group]').forEach((groupEl) => {
    const targetId = groupEl.dataset.filterGroup;
    const container = document.getElementById(targetId);
    if (!container) return;
    const btns = groupEl.querySelectorAll('.tab-btn');
    const items = container.querySelectorAll('[data-category]');

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        btns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        items.forEach((item) => {
          const isFeaturedMode = groupEl.dataset.featuredDefault === 'true' && filter === 'all';
          const visible = isFeaturedMode
            ? item.dataset.featured === 'true'
            : filter === 'all' || item.dataset.category === filter;
          item.classList.toggle('is-hidden', !visible);
          if (visible) item.classList.add('in-view');
        });
      });
    });
  });

  /* ------------------------------------------------------------------------
     8. FAQ Accordion (Contact Page)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach((other) => other.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ------------------------------------------------------------------------
     9. Modals & Multi-Page Search
     ------------------------------------------------------------------------ */
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    closeAllModals();
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (id === 'searchModal') {
      const input = document.getElementById('siteSearchInput');
      if (input) {
        input.value = '';
        renderSearchResults('');
        setTimeout(() => input.focus(), 100);
      }
    }
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop.open').forEach((m) => m.classList.remove('open'));
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(trigger.dataset.openModal);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      setDrawer(false);
    }
  });

  const openSearchBtn = document.getElementById('openSearchBtn');
  if (openSearchBtn) openSearchBtn.addEventListener('click', () => openModal('searchModal'));

  const searchInput = document.getElementById('siteSearchInput');
  const searchResultsList = document.getElementById('searchResultsList');

  function renderSearchResults(query) {
    if (!searchResultsList) return;
    const q = query.trim().toLowerCase();
    const matches = q
      ? SEARCH_INDEX.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.text.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q)
        )
      : SEARCH_INDEX.slice(0, 6);

    if (!matches.length) {
      searchResultsList.innerHTML =
        '<p style="color:#666;padding:10px 0;">No matching pages, books, or milestones found.</p>';
      return;
    }

    searchResultsList.innerHTML = matches
      .slice(0, 7)
      .map(
        (item) => `
      <a href="${item.url}" class="search-result-item">
        <div>
          <span class="search-result-cat">${item.category}</span>
          <div style="font-weight:700;color:#021460;font-family:'Spline Sans',sans-serif;">${item.title}</div>
          <div style="font-size:13.5px;color:#666;margin-top:2px;">${item.text}</div>
        </div>
        <span style="color:#E3042E;font-weight:700;">&rarr;</span>
      </a>`
      )
      .join('');
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
  }

  /* ------------------------------------------------------------------------
     10. Forms & Toast Feedback
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 4000);
  }

  const movementForm = document.getElementById('movementForm');
  if (movementForm) {
    movementForm.addEventListener('submit', (e) => {
      e.preventDefault();
      movementForm.reset();
      showToast('Thank you for joining Dr. Kiran Bedi\'s movement! Updates will be sent to your inbox.');
    });
  }

  const footerNewsletterForm = document.getElementById('footerNewsletterForm');
  if (footerNewsletterForm) {
    footerNewsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      footerNewsletterForm.reset();
      showToast('Subscribed! Daily #MorningNutrition & event alerts enabled.');
    });
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactForm.reset();
      closeAllModals();
      showToast('Thank you! Your message has been received by Dr. Kiran Bedi\'s office.');
    });
  }
})();
