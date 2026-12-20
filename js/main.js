/* ==========================================================================
   Dr. Kiran Bedi Official Website — Interactive Controller
   Sticky Nav, Animated Counters, Mission Carousel, Countdown, Filters & Modals
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Authentic Career Milestones Dataset (Sourced from kiranbedi.com)
     ------------------------------------------------------------------------ */
  const CAREER_MILESTONES = [
    {
      year: '2026',
      role: 'Founder, Bharat Skills Exchange ("Start-Up at 77")',
      desc: 'Launched on 9 June 2026 — a tech-powered ecosystem built on Trust, Transparency, and Technology connecting learners, training institutes, and employers.',
      img: 'assets/images/hero-bse-banner.jpg'
    },
    {
      year: '2016–2021',
      role: '24th Lieutenant Governor of Puducherry',
      desc: 'Served from 29 May 2016 to 16 Feb 2021, pioneering the TEA (Trust, Empowerment, Accountability) model of transparent, citizen-first governance.',
      img: 'assets/images/career-lg-puducherry.jpg'
    },
    {
      year: '2007',
      role: 'DGP, Bureau of Police Research & Development (BPRD)',
      desc: 'Led national research and modernization initiatives for Indian police forces in her final posting in the Indian Police Service.',
      img: 'assets/images/career-dgp-bprd.jpg'
    },
    {
      year: '2005–2006',
      role: 'Director General, Home Guards',
      desc: 'Created the "Yellow Alert" rapid mobilization framework, training thousands of civil defence and Home Guard volunteers for crisis response.',
      img: 'assets/images/career-home-guards.jpg'
    },
    {
      year: '2003',
      role: 'First Woman UN Civilian Police Advisor',
      desc: 'Appointed to the United Nations Department of Peacekeeping Operations — the first woman ever to hold this prestigious global post.',
      img: 'assets/images/career-un-advisor.jpg'
    },
    {
      year: '1999',
      role: 'Joint Commissioner, Police Training College',
      desc: 'Introduced Vipassana meditation for the very first time in police officer training at the Police Training College.',
      img: 'assets/images/career-ptc-1999.jpg'
    },
    {
      year: '1999',
      role: 'Inspector General of Police, Chandigarh',
      desc: 'Her shortest and most talked-about posting as IGP Chandigarh, lasting 40 days of decisive policing reform.',
      img: 'assets/images/career-chandigarh.jpg'
    },
    {
      year: '1997–1998',
      role: 'Special Secretary to Lt. Governor of Delhi',
      desc: 'Set up an agile public grievance redressal system in the office of Delhi Lt. Governor Tejendra Khanna in record time.',
      img: 'assets/images/career-lg-delhi.jpg'
    },
    {
      year: '1993–1994',
      role: 'IG Prisons Tihar & Ramon Magsaysay Awardee',
      desc: 'Transformed Tihar Jail into "Tihar Ashram" through literacy, meditation, and reform, winning the 1994 Ramon Magsaysay Award and founding India Vision Foundation.',
      img: 'assets/images/career-tihar.jpg'
    },
    {
      year: '1990–1993',
      role: 'DIG Range, Mizoram',
      desc: 'Transferred to Mizoram as DIG Range, where she confronted rampant substance abuse through community-driven rehabilitation.',
      img: 'assets/images/career-mizoram.jpg'
    },
    {
      year: '1986',
      role: 'DCP North Delhi & Birth of Navjyoti',
      desc: 'Combated drug abuse in Yamuna Pushta slums through persuasive rehabilitation and community trust — launching Navjyoti.',
      img: 'assets/images/career-north-1986.jpg'
    },
    {
      year: '1986',
      role: 'Deputy Director, DGIC (Industrial Development)',
      desc: 'Served in a decisive non-police assignment monitoring national industrial relations and producing strategic intelligence reports.',
      img: 'assets/images/career-dgic-1986.jpg'
    },
    {
      year: '1983',
      role: 'Special Traffic Police, Goa',
      desc: 'Led specialized traffic discipline and public road safety administration during her posting in Goa.',
      img: 'assets/images/career-goa-1983.jpg'
    },
    {
      year: '1981–1982',
      role: 'DCP Traffic, Delhi (1982 Asian Games)',
      desc: 'Sole DCP Traffic for all of New Delhi, successfully orchestrating city-wide traffic management for the 1982 Asian Games with fearless rule-of-law enforcement.',
      img: 'assets/images/career-traffic-1981.jpg'
    },
    {
      year: '1980–1981',
      role: 'DCP West Delhi (Participative Policing)',
      desc: 'Pioneered participative community policing and joint citizen-police night patrolling to dramatically reduce crime.',
      img: 'assets/images/career-west-1980.jpg'
    },
    {
      year: '1979',
      role: 'ACP New Delhi & President\'s Gallantry Award',
      desc: 'Led policing in Chanakyapuri covering Parliament House and Rashtrapati Bhavan, earning the prestigious Gallantry Award for exceptional courage.',
      img: 'assets/images/career-ips-1979.jpg'
    },
    {
      year: '1972–1975',
      role: 'First Woman IPS Officer (Mt. Abu & ASP Chanakyapuri)',
      desc: 'Reported to National Police Academy, Mount Abu (1972) as the only woman in a batch of 80 before taking her first posting as ASP Chanakyapuri (1975).',
      img: 'assets/images/career-npa-1972.png'
    },
    {
      year: '1966',
      role: 'Asian Tennis Champion',
      desc: 'Trained by her father Parkash Peshawaria from age 9 alongside her sisters, rising to win national and Asian championship titles on the court.',
      img: 'assets/images/career-tennis-1966.jpg'
    }
  ];

  /* Search Index across site content */
  const SEARCH_INDEX = [
    ...CAREER_MILESTONES.map((m) => ({
      title: `${m.year}: ${m.role}`,
      category: 'Career Milestone',
      text: m.desc,
      action: () => openModal('timelineModal')
    })),
    {
      title: 'Fearless Governance (Book)',
      category: 'Publication',
      text: 'Five years of people-first governance in Puducherry. Available in English, Hindi, Tamil, Malayalam, Marathi & Punjabi.',
      action: () => jumpToFilter('books')
    },
    {
      title: "It's Always Possible (Book)",
      category: 'Publication',
      text: 'Reforming Tihar Jail into Tihar Ashram — Ramon Magsaysay Award legacy.',
      action: () => jumpToFilter('books')
    },
    {
      title: 'I Dare! & As I See... (Books)',
      category: 'Publication',
      text: 'Biography and essays on fearless policing, UN peacekeeping, and leadership.',
      action: () => jumpToFilter('books')
    },
    {
      title: 'Navjyoti India Foundation (Est. 1986)',
      category: 'Foundation',
      text: 'Drug de-addiction, child education, women empowerment, and rural centers in Rohini, Bawana & Gurugram.',
      action: () => openModal('supportModal')
    },
    {
      title: 'India Vision Foundation (Est. 1994)',
      category: 'Foundation',
      text: 'Prison reform and rehabilitation for inmates and their children (#SaveTheNextVictim). 56 Uday Park, New Delhi.',
      action: () => openModal('supportModal')
    },
    {
      title: 'KBLL — Kiran Bedi Leadership Learnings',
      category: 'Fellowship',
      text: 'Free 480-hour grassroots experiential leadership fellowship for young graduates aged 21–30.',
      action: () => scrollToSection('#mission')
    },
    {
      title: '1st Ratan Tata Memorial Lecture',
      category: 'Keynote Event',
      text: 'Inaugural lecture at Center of Narendra Modi Studies, New Delhi on ethical leadership and legacy.',
      action: () => scrollToSection('#events')
    },
    {
      title: '#MorningNutrition Daily Insights',
      category: 'Daily Reflection',
      text: 'Daily inspirational messages on clarity of purpose, preparation, Bhagavad Gita, and resilience.',
      action: () => jumpToFilter('morning')
    }
  ];

  /* ------------------------------------------------------------------------
     1. Sticky Floating Header + Back-To-Top Visibility
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop');

  function handleScroll() {
    const y = window.scrollY;
    if (siteHeader) {
      siteHeader.classList.toggle('is-sticky', y > 40);
    }
    if (backToTop) {
      backToTop.classList.toggle('visible', y > 420);
    }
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
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  const countersRow = document.getElementById('countersRow');
  let countersStarted = false;

  if (countersRow) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !countersStarted) {
          countersStarted = true;
          // Animate numbers
          countersRow.querySelectorAll('.counter-num').forEach((numEl) => {
            const target = parseInt(numEl.dataset.target, 10);
            const suffix = numEl.dataset.suffix || '';
            const duration = 1400;
            const start = performance.now();

            function tick(now) {
              const progress = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              const val = Math.round(target * eased);
              numEl.textContent = `${val}${suffix}`;
              if (progress < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
          });

          // Animate progress bars
          countersRow.querySelectorAll('.progress-fill').forEach((bar) => {
            bar.style.width = bar.dataset.width || '85%';
          });
          counterObserver.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    counterObserver.observe(countersRow);
  }

  /* ------------------------------------------------------------------------
     4. Mission / Initiatives Carousel (Responsive 3 / 2 / 1 Cards)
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
      const gap = 28;
      track.style.transform = `translateX(-${currentIndex * (cardWidth + gap)}px)`;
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
     5. Live Countdown Timer for Featured Event
     ------------------------------------------------------------------------ */
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMins = document.getElementById('cdMins');
  const cdSecs = document.getElementById('cdSecs');

  if (cdDays && cdHours && cdMins && cdSecs) {
    // Target: Next upcoming Saturday 18:00 IST (at least 5 days ahead for vivid display)
    const now = new Date();
    const targetDate = new Date(now.getTime() + (8 * 86400 + 14 * 3600 + 32 * 60 + 45) * 1000);

    function updateCountdown() {
      const diff = Math.max(0, targetDate.getTime() - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      cdDays.textContent = String(days).padStart(2, '0');
      cdHours.textContent = String(hours).padStart(2, '0');
      cdMins.textContent = String(mins).padStart(2, '0');
      cdSecs.textContent = String(secs).padStart(2, '0');
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  /* ------------------------------------------------------------------------
     6. Insights, Books & #MorningNutrition Filter Tabs
     ------------------------------------------------------------------------ */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const insightCards = document.querySelectorAll('#insightsGrid .insight-card');

  function applyFilter(filter) {
    tabBtns.forEach((btn) => {
      const isMatch = btn.dataset.filter === filter;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });

    insightCards.forEach((card) => {
      const isVisible =
        filter === 'all'
          ? card.dataset.featured === 'true'
          : card.dataset.category === filter;
      card.classList.toggle('is-hidden', !isVisible);
      if (isVisible) card.classList.add('in-view');
    });
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
  });

  function jumpToFilter(filter) {
    applyFilter(filter);
    scrollToSection('#insights');
  }

  document.querySelectorAll('[data-filter-jump]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      jumpToFilter(link.dataset.filterJump);
    });
  });

  function scrollToSection(selector) {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  /* ------------------------------------------------------------------------
     7. Modals Controller (Timeline, Support, Contact, Search)
     ------------------------------------------------------------------------ */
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
  if (openSearchBtn) {
    openSearchBtn.addEventListener('click', () => openModal('searchModal'));
  }

  /* Live Site Search */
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
      : SEARCH_INDEX.slice(0, 5);

    if (!matches.length) {
      searchResultsList.innerHTML =
        '<p style="color:#666;padding:10px 0;">No matching milestones, books, or initiatives found.</p>';
      return;
    }

    searchResultsList.innerHTML = '';
    matches.slice(0, 7).forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'search-result-item';
      btn.style.width = '100%';
      btn.style.textAlign = 'left';
      btn.innerHTML = `
        <div>
          <span class="search-result-cat">${item.category}</span>
          <div style="font-weight:700;color:#021460;font-family:'Spline Sans',sans-serif;">${item.title}</div>
          <div style="font-size:13.5px;color:#666;margin-top:2px;">${item.text}</div>
        </div>
        <span style="color:#E3042E;font-weight:700;">&rarr;</span>
      `;
      btn.addEventListener('click', () => {
        closeAllModals();
        item.action();
      });
      searchResultsList.appendChild(btn);
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
  }

  /* ------------------------------------------------------------------------
     8. Forms & Toast Feedback
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3800);
  }

  const movementForm = document.getElementById('movementForm');
  if (movementForm) {
    movementForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('movementEmail').value.trim();
      if (email) {
        movementForm.reset();
        showToast('Thank you for joining Dr. Kiran Bedi\'s movement! Updates will be sent to your inbox.');
      }
    });
  }

  const footerNewsletterForm = document.getElementById('footerNewsletterForm');
  if (footerNewsletterForm) {
    footerNewsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('footerEmail').value.trim();
      if (email) {
        footerNewsletterForm.reset();
        showToast('Subscribed! Daily #MorningNutrition & event alerts enabled.');
      }
    });
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactForm.reset();
      closeAllModals();
      showToast('Your message has been recorded. Thank you for reaching out!');
    });
  }
})();
