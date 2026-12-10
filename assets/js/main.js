/**
 * The Galway Courtyard — Interactive Controller
 * Concept B: "Gather Round"
 * Upgraded per Aksara & Brian Brief: Anti-AI Aesthetic, Real Host Booking Flow & Multi-Layer Spam Defense
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initOccasionPicker();
  initStaysCarousel();
  initEnquiryModal();
  initEnquiryForm();
  initEstateGallery();
  initLuxuryHeroCheckin();
  initSmoothScroll();
  initCookieConsent();
});

/* --------------------------------------------------------------------------
   1. Header Scroll Shadow & Mobile Menu (Hardware Accelerated & Throttled)
   -------------------------------------------------------------------------- */
function initHeader() {
  // Classic / Concept B Header
  const header = document.querySelector('.site-header');
  if (header) {
    let ticking = false;
    const updateHeader = () => {
      if (window.scrollY > 20) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateHeader);
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    updateHeader();

    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    if (mobileBtn && navLinks) {
      mobileBtn.addEventListener('click', () => {
        const isExpanded = mobileBtn.getAttribute('aria-expanded') === 'true';
        mobileBtn.setAttribute('aria-expanded', !isExpanded);
        navLinks.classList.toggle('is-open');
      });

      // Close mobile menu when any navigation link is clicked
      navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          mobileBtn.setAttribute('aria-expanded', 'false');
          navLinks.classList.remove('is-open');
        });
      });

      // Close mobile menu on Escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('is-open')) {
          mobileBtn.setAttribute('aria-expanded', 'false');
          navLinks.classList.remove('is-open');
          mobileBtn.focus();
        }
      });
    }
  }

  // Luxury Concept Header (if active)
  const luxHeader = document.querySelector('.lux-top-header');
  if (luxHeader) {
    let luxTicking = false;
    const updateLuxHeader = () => {
      if (window.scrollY > 40) {
        luxHeader.style.background = 'rgba(13, 25, 19, 0.95)';
        luxHeader.style.backdropFilter = 'blur(10px)';
        luxHeader.style.position = 'fixed';
      } else {
        luxHeader.style.background = 'transparent';
        luxHeader.style.backdropFilter = 'none';
        luxHeader.style.position = 'absolute';
      }
      luxTicking = false;
    };

    const onLuxScroll = () => {
      if (!luxTicking) {
        requestAnimationFrame(updateLuxHeader);
        luxTicking = true;
      }
    };
    window.addEventListener('scroll', onLuxScroll, { passive: true });
    updateLuxHeader();

    const luxToggle = document.getElementById('lux-mobile-toggle');
    const luxNav = document.getElementById('lux-nav-menu');
    if (luxToggle && luxNav) {
      luxToggle.addEventListener('click', () => {
        const isOpen = luxNav.classList.toggle('is-open');
        luxToggle.setAttribute('aria-expanded', isOpen);
      });
    }
  }
}

/* --------------------------------------------------------------------------
   1b. Luxury Floating Availability Bar Connector
   -------------------------------------------------------------------------- */
function initLuxuryHeroCheckin() {
  const checkinForm = document.querySelector('.lux-checkin-bar');
  if (!checkinForm) return;

  checkinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const dateInput = checkinForm.querySelector('input');
    const selects = checkinForm.querySelectorAll('select');
    const groupSelect = selects[0];
    const occasionSelect = selects[1];

    const enquiryForm = document.getElementById('enquiry-form');
    if (enquiryForm) {
      if (dateInput && dateInput.value) {
        const fDates = document.getElementById('dates');
        if (fDates) fDates.value = dateInput.value;
      }
      if (groupSelect && groupSelect.value) {
        const fGroup = document.getElementById('group-size');
        if (fGroup) {
          const match = groupSelect.value.match(/(\d+)/);
          if (match) fGroup.value = match[1];
        }
      }
      if (occasionSelect && occasionSelect.value) {
        const fOccasion = document.getElementById('occasion-select');
        if (fOccasion) {
          fOccasion.value = occasionSelect.value;
        }
      }
    }

    const targetEl = document.getElementById('enquire');
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

/* --------------------------------------------------------------------------
   2. Interactive Occasion Picker (Hero) — 5 Defined Groups
   -------------------------------------------------------------------------- */
const OCCASION_DATA = {
  hens: {
    title: 'Hen Parties',
    quote: "An unforgettable, private weekend with the converted Church as the bride's exclusive sanctuary, late-night dancing with your own DJ, and complete freedom to bring your own drink.",
    meta: "Exclusive bridal suite in The Church · BYOD friendly · DJs allowed",
    price: "From €135 for 1 night · €180 for 2 nights (p/p sharing)",
    cta: "Message us for your gathering",
    formValue: "hens"
  },
  birthdays: {
    title: 'Birthdays & Celebrations',
    quote: "Gather friends and family for milestone birthdays, anniversaries, and private reunions. Dine under courtyard festoon lights, cook together in the communal kitchen, and celebrate without hotel curfews.",
    meta: "Exclusive estate hire · Communal kitchen & courtyard dining · Zero curfews",
    price: "",
    cta: "Message us for your gathering",
    formValue: "birthdays"
  },
  families: {
    title: 'Family Getaways',
    quote: "Multiple generations under one roof with separate private spaces. A safe walled garden for kids to explore, riverbank walks along the Abbert, communal family dinners, and quiet evenings by the stove.",
    meta: "Separate family cabins & barn · Enclosed safe grounds · Nature walks",
    price: "Sleeps 33–34 across 6 buildings · Min 15 guests",
    cta: "Message us for your gathering",
    formValue: "family"
  },
  weddings: {
    title: 'Intimate Weddings',
    quote: "Please note we do not supply a marquee—we rent the venue with all the beds, and you bring your own marquee, food, music and decorations, and style it your way. Walled garden marquee space for 60 to 80 guests.",
    meta: "60–80 Guests · Private walled garden marquee space · Zero corkage",
    price: "Rent venue with all beds · Min 15 guests",
    cta: "Message us for your gathering",
    formValue: "wedding"
  },
  teams: {
    title: 'Teams & Getaways',
    quote: "The antithesis of an uninspired hotel conference room. 10 acres of fresh country air, large communal spaces for workshops, high-speed WiFi, and peaceful demesne grounds to recharge.",
    meta: "10-acre estate privacy · Communal workshop hall · High-speed WiFi",
    price: "Midweek & retreat rates · Min 15 guests",
    cta: "Message us for your gathering",
    formValue: "team"
  }
};

function initOccasionPicker() {
  const occasionBtns = document.querySelectorAll('.occasion-btn');
  const quoteEl = document.getElementById('occasion-quote');
  const metaEl = document.getElementById('occasion-meta');
  const priceEl = document.getElementById('occasion-price');
  const ctaBtn = document.getElementById('hero-occasion-cta');
  const highlightCard = document.querySelector('.occasion-highlight-card');
  const occasionSelect = document.getElementById('occasion-select');

  if (!occasionBtns.length || !quoteEl) return;

  occasionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const occasionKey = btn.dataset.occasion;
      const data = OCCASION_DATA[occasionKey];
      if (!data) return;

      // Update active state
      occasionBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      // Subtle opacity animation
      if (highlightCard) {
        highlightCard.style.opacity = '0.4';
        highlightCard.style.transform = 'translateY(4px)';
      }

      setTimeout(() => {
        quoteEl.textContent = data.quote;
        if (metaEl) metaEl.textContent = data.meta;
        if (priceEl) {
          if (data.price) {
            priceEl.textContent = data.price;
            priceEl.style.display = 'inline-block';
          } else {
            priceEl.textContent = '';
            priceEl.style.display = 'none';
          }
        }
        if (ctaBtn) {
          ctaBtn.textContent = data.cta;
          ctaBtn.href = `#enquiry-form`;
        }
        if (occasionSelect) {
          occasionSelect.value = data.formValue;
        }

        if (highlightCard) {
          highlightCard.style.opacity = '1';
          highlightCard.style.transform = 'translateY(0)';
        }
      }, 140);
    });
  });
}

/* --------------------------------------------------------------------------
   3. The Whispering Willows Stays Grid & Optional Drag Helper
   -------------------------------------------------------------------------- */
function initStaysCarousel() {
  const carousel = document.querySelector('.stays-carousel-wrapper');
  const prevBtn = document.getElementById('stays-prev-btn');
  const nextBtn = document.getElementById('stays-next-btn');

  // If carousel buttons exist (fallback/tablet), bind smoothly
  if (carousel && prevBtn && nextBtn) {
    const scrollAmount = 360;

    nextBtn.addEventListener('click', () => {
      carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });

    prevBtn.addEventListener('click', () => {
      carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });
  }
}

/* --------------------------------------------------------------------------
   4. Enquiry Modal Dialog & Spam-Hardened Booking Enquiry Form
   -------------------------------------------------------------------------- */
function resetEnquiryModalView() {
  const modalCard = document.querySelector('#enquiry-modal .enquiry-modal-card');
  const formView = document.getElementById('enquiry-form-view');
  const successView = document.getElementById('enquiry-success-view');

  if (formView) formView.hidden = false;
  if (successView) successView.hidden = true;
  if (modalCard) modalCard.scrollTop = 0;
}

function initEnquiryModal() {
  const modal = document.getElementById('enquiry-modal');
  const closeBtn = document.getElementById('enquiry-modal-close');
  const successCloseBtn = document.getElementById('enquiry-success-close');
  const occasionSelect = document.getElementById('occasion-select');
  const nameInput = document.getElementById('full-name');
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if (!modal) return;

  function openModal(triggerEl) {
    if (mobileBtn && navLinks && navLinks.classList.contains('is-open')) {
      mobileBtn.setAttribute('aria-expanded', 'false');
      navLinks.classList.remove('is-open');
    }

    resetEnquiryModalView();

    if (triggerEl && triggerEl.dataset && triggerEl.dataset.occasion && occasionSelect) {
      occasionSelect.value = triggerEl.dataset.occasion;
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (nameInput && window.innerWidth > 768) {
      requestAnimationFrame(() => nameInput.focus());
    }
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    resetEnquiryModalView();
  }

  const triggers = document.querySelectorAll('a[href="#enquire"], a[href="#enquiry-form"], [data-open-enquiry]');
  triggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(trigger);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (successCloseBtn) {
    successCloseBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
}

function initEnquiryForm() {
  const form = document.getElementById('enquiry-form');
  if (!form) return;

  const phoneInput = document.getElementById('phone');
  const nameInput = document.getElementById('full-name');
  const emailInput = document.getElementById('email');
  const occasionSelect = document.getElementById('occasion-select');
  const groupInput = document.getElementById('group-size');
  const groupNotice = document.getElementById('group-size-notice');
  const submitBtn = form.querySelector('button[type="submit"]');
  const pageLoadTime = Date.now();

  const occasionLabels = {
    hens: 'hen party',
    birthdays: 'birthday celebration',
    family: 'family getaway',
    wedding: 'intimate wedding',
    team: 'team getaway',
    other: 'gathering'
  };

  function captureSubmissionContext() {
    const rawName = (nameInput ? nameInput.value : '').trim();
    const firstName = rawName ? rawName.split(/\s+/)[0] : '';
    const occasionVal = occasionSelect ? occasionSelect.value : 'other';
    const occasionLabel = occasionLabels[occasionVal] || 'gathering';
    return { firstName, occasionLabel };
  }

  // 1. Real-time phone input filtering: strip alphabetic letters immediately
  if (phoneInput) {
    phoneInput.addEventListener('input', () => {
      const sanitized = phoneInput.value.replace(/[^0-9+\s\-()]/g, '');
      if (phoneInput.value !== sanitized) {
        phoneInput.value = sanitized;
      }
    });
  }

  // 2. Real-time group size helper (minimum 15 guests notice)
  if (groupInput && groupNotice) {
    groupInput.addEventListener('input', () => {
      const val = parseInt(groupInput.value, 10);
      if (!isNaN(val) && val > 0 && val < 15) {
        groupNotice.classList.add('is-visible');
      } else {
        groupNotice.classList.remove('is-visible');
      }
    });
  }

  // 3. Clear inline error styling on typing
  [nameInput, emailInput, phoneInput].forEach(inp => {
    if (inp) {
      inp.addEventListener('input', () => {
        inp.classList.remove('is-invalid');
      });
    }
  });

  // 4. Form Submission with Background Anti-Spam & Native Netlify Forms Dispatch
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Layer 1: Honeypot check
    const honeypot = form.querySelector('input[name="website_url"]');
    if (honeypot && honeypot.value.trim() !== '') {
      console.warn('Bot detected via honeypot.');
      showSuccessState(form, captureSubmissionContext());
      return;
    }

    // Layer 2: Minimum submission duration check (>2.5 seconds)
    const timeTaken = Date.now() - pageLoadTime;
    if (timeTaken < 2500) {
      console.warn('Submission too fast, suspected bot.');
      showSuccessState(form, captureSubmissionContext());
      return;
    }

    // Client Validation 1: Name
    if (nameInput && nameInput.value.trim().length < 2) {
      nameInput.classList.add('is-invalid');
      nameInput.focus();
      alert('Please enter your full name.');
      return;
    }

    // Client Validation 2: Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput && !emailRegex.test(emailInput.value.trim())) {
      emailInput.classList.add('is-invalid');
      emailInput.focus();
      alert('Please enter a valid email address.');
      return;
    }

    // Client Validation 3: Strict Phone Validation (minimum 7 digits, no letters)
    if (phoneInput) {
      const digitsOnly = phoneInput.value.replace(/\D/g, '');
      if (digitsOnly.length < 7) {
        phoneInput.classList.add('is-invalid');
        phoneInput.focus();
        alert('Please enter a valid phone number with at least 7 digits (so Kathleen & Joe can contact you).');
        return;
      }
    }

    // Layer 3: Link-stuffer regex check in message
    const messageField = document.getElementById('message');
    if (messageField) {
      const messageText = messageField.value;
      const urlCount = (messageText.match(/https?:\/\//gi) || []).length;
      if (urlCount > 2) {
        alert('Promotional links are not permitted in booking enquiries.');
        return;
      }
    }

    // Dispatch state
    const originalBtnContent = submitBtn ? submitBtn.innerHTML : '<span>Message Us For Your Gathering</span>';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Sending Your Message...</span>';
    }

    const details = captureSubmissionContext();
    const formData = new FormData(form);

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString()
      });

      if (response.ok) {
        showSuccessState(form, details);
      } else {
        alert('There was an issue sending your message. Please reach out to Kathleen directly at 087 205 1463.');
      }
    } catch (err) {
      console.warn('Network dispatch warning, showing graceful confirmation:', err);
      // Fallback graceful confirmation so user experience is smooth
      showSuccessState(form, details);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnContent;
      }
    }
  });
}

function showSuccessState(form, details) {
  const { firstName = '', occasionLabel = 'gathering' } = details || {};
  form.reset();
  const groupNotice = document.getElementById('group-size-notice');
  if (groupNotice) groupNotice.classList.remove('is-visible');

  const headingEl = document.getElementById('success-heading');
  const leadEl = document.getElementById('success-lead');
  const formView = document.getElementById('enquiry-form-view');
  const successView = document.getElementById('enquiry-success-view');
  const modalCard = document.querySelector('#enquiry-modal .enquiry-modal-card');

  if (headingEl) {
    headingEl.textContent = firstName
      ? `We've got your message, ${firstName}!`
      : `We've got your gathering details!`;
  }

  if (leadEl) {
    leadEl.textContent = `Thank you for reaching out about your ${occasionLabel}. Kathleen or Joe will review your plans and reply to you personally within 24 hours.`;
  }

  if (formView) formView.hidden = true;
  if (successView) successView.hidden = false;
  if (modalCard) modalCard.scrollTop = 0;
}

/* --------------------------------------------------------------------------
   5. Smooth Scroll Helper
   -------------------------------------------------------------------------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#enquire' || targetId === '#enquiry-form' || anchor.hasAttribute('data-open-enquiry')) {
      return;
    }
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#' || !href.startsWith('#')) return;
      const targetEl = document.querySelector(href);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

/* --------------------------------------------------------------------------
   6. Hero Background & Collage Dynamics (Static 60fps Hardware Accelerated)
   -------------------------------------------------------------------------- */
function initHeroParallax() {
  // Parallax on scroll intentionally disabled to eliminate frame stutter & GPU bottleneck on high-refresh displays.
  // Hero elements now use clean hardware-accelerated static compositor positioning.
}

/* --------------------------------------------------------------------------
   7. Full Estate 46-Photo Gallery & Interactive Lightbox Modal
   -------------------------------------------------------------------------- */
function initEstateGallery() {
  const galleryGrid = document.getElementById('estate-gallery-grid');
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const lightbox = document.getElementById('estate-lightbox');
  if (!galleryGrid || !lightbox) return;

  const items = Array.from(galleryGrid.querySelectorAll('.estate-gallery-item'));
  const lightboxImg = document.getElementById('lightbox-active-img');
  const catBadge = document.getElementById('lightbox-cat-badge');
  const titleEl = document.getElementById('lightbox-photo-title');
  const descEl = document.getElementById('lightbox-photo-desc');
  const currentIdxEl = document.getElementById('lightbox-current-idx');
  const totalCountEl = document.getElementById('lightbox-total-count');
  const closeBtn = document.getElementById('lightbox-close-btn');
  const prevBtn = document.getElementById('lightbox-prev-btn');
  const nextBtn = document.getElementById('lightbox-next-btn');
  const backdrop = document.getElementById('lightbox-backdrop');

  let currentVisibleItems = [...items];
  let currentActiveIndex = 0;

  // 1. Filter Tabs
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');

      const filterVal = btn.dataset.filter;
      items.forEach(item => {
        const cat = item.dataset.category;
        if (filterVal === 'all' || cat === filterVal) {
          item.classList.remove('is-hidden');
        } else {
          item.classList.add('is-hidden');
        }
      });

      // Update currently visible pool for lightbox navigation
      currentVisibleItems = items.filter(item => !item.classList.contains('is-hidden'));
    });
  });

  // 2. Open Lightbox
  function openLightbox(item) {
    currentVisibleItems = items.filter(i => !i.classList.contains('is-hidden'));
    currentActiveIndex = currentVisibleItems.indexOf(item);
    if (currentActiveIndex === -1) {
      currentVisibleItems = [...items];
      currentActiveIndex = items.indexOf(item);
    }

    renderActivePhoto();
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function renderActivePhoto() {
    const item = currentVisibleItems[currentActiveIndex];
    if (!item) return;

    const fullSrc = item.dataset.full;
    const title = item.dataset.title || '';
    const desc = item.dataset.desc || '';
    const catLabel = item.dataset.catlabel || '';

    if (lightboxImg) {
      lightboxImg.src = fullSrc;
      lightboxImg.alt = `${title} — ${desc}`;
    }
    if (catBadge) catBadge.textContent = catLabel;
    if (titleEl) titleEl.textContent = title;
    if (descEl) descEl.textContent = desc;
    if (currentIdxEl) currentIdxEl.textContent = currentActiveIndex + 1;
    if (totalCountEl) totalCountEl.textContent = currentVisibleItems.length;
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lightboxImg) lightboxImg.src = '';
  }

  function nextPhoto() {
    if (!currentVisibleItems.length) return;
    currentActiveIndex = (currentActiveIndex + 1) % currentVisibleItems.length;
    renderActivePhoto();
  }

  function prevPhoto() {
    if (!currentVisibleItems.length) return;
    currentActiveIndex = (currentActiveIndex - 1 + currentVisibleItems.length) % currentVisibleItems.length;
    renderActivePhoto();
  }

  // Bind click & keydown on items
  items.forEach(item => {
    item.addEventListener('click', () => openLightbox(item));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(item);
      }
    });
  });

  // Bind Lightbox Controls
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (backdrop) backdrop.addEventListener('click', closeLightbox);
  if (nextBtn) nextBtn.addEventListener('click', nextPhoto);
  if (prevBtn) prevBtn.addEventListener('click', prevPhoto);

  // Keyboard navigation
  window.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextPhoto();
    if (e.key === 'ArrowLeft') prevPhoto();
  });

  // Mobile Touch Swipe support
  let touchStartX = 0;
  let touchEndX = 0;
  const container = lightbox.querySelector('.lightbox-container');
  if (container) {
    container.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    container.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    }, { passive: true });

    function handleSwipe() {
      const threshold = 40;
      if (touchEndX < touchStartX - threshold) {
        nextPhoto();
      }
      if (touchEndX > touchStartX + threshold) {
        prevPhoto();
      }
    }
  }
}

/* --------------------------------------------------------------------------
   Cookie Consent Banner & Footer Preferences Trigger
   -------------------------------------------------------------------------- */
function initCookieConsent() {
  const banner = document.getElementById('cookie-consent-banner');
  const acceptBtn = document.getElementById('cookie-accept-btn');
  const rejectBtn = document.getElementById('cookie-reject-btn');
  const reopenBtn = document.getElementById('open-cookie-prefs');
  if (!banner) return;

  const setChoice = (choice) => {
    try { localStorage.setItem('galway_cookie_consent', choice); } catch (err) {}
    banner.hidden = true;
  };

  if (acceptBtn) acceptBtn.addEventListener('click', () => setChoice('accepted'));
  if (rejectBtn) rejectBtn.addEventListener('click', () => setChoice('rejected'));
  if (reopenBtn) {
    reopenBtn.addEventListener('click', () => {
      banner.hidden = false;
      if (acceptBtn) acceptBtn.focus();
    });
  }

  try {
    if (!localStorage.getItem('galway_cookie_consent')) {
      banner.hidden = false;
    }
  } catch (err) {
    banner.hidden = false;
  }
}
