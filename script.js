/**
 * Franchely Zabala - Community Manager & Creative Content
 * Interactive Scripts: Navigation, Carousel, Contact Form & Modal
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Sticky Navbar & Scroll Effects ---
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id], footer[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Update active link on scroll
    let currentSectionId = '';
    const scrollPos = window.scrollY + 160;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });

  // --- 2. Mobile Menu Toggle ---
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      mobileToggle.classList.toggle('active');
    });

    // Close menu when clicking any nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.classList.remove('active');
      });
    });
  }

  // --- 3. Portfolio Carousel Controls ---
  const carouselContainer = document.getElementById('carouselContainer');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (carouselContainer && prevBtn && nextBtn) {
    const scrollAmount = 290; // Card width + gap

    prevBtn.addEventListener('click', () => {
      carouselContainer.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', () => {
      carouselContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
  }

  // --- 4. Portfolio Modal / Lightbox (Dynamically Bilingual) ---
  const projectItems = document.querySelectorAll('.portfolio-item');
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalPreview = document.getElementById('modalPreview');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalCategory = document.getElementById('modalCategory');
  const modalClient = document.getElementById('modalClient');
  const btnModalWa = document.getElementById('btnModalWa');
  const btnModalContact = document.getElementById('btnModalContact');

  let currentOpenProjectItem = null;

  const updateModalContent = (item) => {
    if (!item) return;
    const projectId = item.getAttribute('data-project-id') || 'project_1';
    const lang = localStorage.getItem('fz_preferred_lang') || 'es';
    const t = (typeof translations !== 'undefined' && translations[lang]) ? translations[lang] : {};

    const title = t[`${projectId}_title`] || item.getAttribute('data-title') || 'Proyecto de Marca';
    const desc = t[`${projectId}_desc`] || item.getAttribute('data-desc') || '';
    const category = t[`${projectId}_category`] || item.getAttribute('data-category') || (t.modal_badge || 'PROYECTO DESTACADO');
    const client = t[`${projectId}_client`] || item.getAttribute('data-client') || 'Mug Studio RD';

    if (modalTitle) modalTitle.textContent = title;
    if (modalDesc) modalDesc.textContent = desc;
    if (modalCategory) modalCategory.textContent = category;
    if (modalClient) modalClient.textContent = client;

    // Update personalized WhatsApp message with translated project title
    if (btnModalWa) {
      const waMsg = (lang === 'en')
        ? `Hello Franchely! I saw the project "${title}" in your portfolio and would like to request a quote for my brand.`
        : `¡Hola Franchely! Vi el proyecto "${title}" en tu portafolio y me gustaría cotizar una propuesta similar para mi marca.`;
      btnModalWa.href = `https://wa.me/18492645770?text=${encodeURIComponent(waMsg)}`;
    }
  };

  const openProjectModal = (item) => {
    currentOpenProjectItem = item;

    // Find original high-res image source
    const imgEl = item.querySelector('img');
    const imgSrc = imgEl ? imgEl.getAttribute('src') : '';
    const imgAlt = imgEl ? (imgEl.getAttribute('alt') || 'Proyecto') : 'Proyecto';

    // Render clean uncropped image preview stage
    modalPreview.innerHTML = `
      <div class="modal-img-stage">
        <img src="${imgSrc}" alt="${imgAlt}" class="modal-clean-img" loading="eager">
      </div>
    `;

    updateModalContent(item);

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeProjectModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  projectItems.forEach(item => {
    item.addEventListener('click', () => openProjectModal(item));
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeProjectModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }

  if (btnModalContact) {
    btnModalContact.addEventListener('click', () => {
      closeProjectModal();
      // Smooth scroll to contact form
      const contactSec = document.getElementById('formulario-contacto') || document.getElementById('contacto');
      if (contactSec) {
        contactSec.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeProjectModal();
    }
  });

  // --- 5. Integrated Contact Form Handling ---
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const btnResetForm = document.getElementById('btnResetForm');
  const submitBtn = document.getElementById('submitBtn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('contactName');
      const emailInput = document.getElementById('contactEmail');
      const serviceSelect = document.getElementById('contactService');
      const phoneInput = document.getElementById('contactPhone');
      const messageInput = document.getElementById('contactMessage');

      let isValid = true;

      // Validate Name
      const nameGroup = nameInput.closest('.form-group');
      if (!nameInput.value.trim()) {
        nameGroup.classList.add('has-error');
        isValid = false;
      } else {
        nameGroup.classList.remove('has-error');
      }

      // Validate Email
      const emailGroup = emailInput.closest('.form-group');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
        emailGroup.classList.add('has-error');
        isValid = false;
      } else {
        emailGroup.classList.remove('has-error');
      }

      // Validate Message
      const messageGroup = messageInput.closest('.form-group');
      if (!messageInput.value.trim()) {
        messageGroup.classList.add('has-error');
        isValid = false;
      } else {
        messageGroup.classList.remove('has-error');
      }

      if (!isValid) return;

      // Submit feedback state
      const btnText = submitBtn.querySelector('.btn-text');
      const btnLoader = submitBtn.querySelector('.btn-loader');
      if (btnText) btnText.style.display = 'none';
      if (btnLoader) btnLoader.style.display = 'inline-block';
      submitBtn.disabled = true;

      const clientName = nameInput.value.trim();
      const clientEmail = emailInput.value.trim();
      const clientPhone = phoneInput.value.trim() || 'No especificado';
      const clientService = serviceSelect.value;
      const clientMessage = messageInput.value.trim();

      // Format clean, professional WhatsApp text
      const waMessage = `¡Hola Franchely! 👋 Te envío una solicitud desde tu sitio web:\n\n👤 *Nombre / Marca:* ${clientName}\n📧 *Correo:* ${clientEmail}\n📱 *Teléfono / WhatsApp:* ${clientPhone}\n🎯 *Servicio de interés:* ${clientService}\n\n💬 *Mensaje:* \n${clientMessage}`;
      const waUrl = `https://wa.me/18492645770?text=${encodeURIComponent(waMessage)}`;

      // Construct Mailto URI as fallback
      const subject = `Nuevo mensaje de ${clientName} - ${clientService}`;
      const mailtoUrl = `mailto:Franchelyzabala5@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(waMessage)}`;

      // Update success banner links
      const btnSuccessWa = document.getElementById('btnSuccessWa');
      if (btnSuccessWa) {
        btnSuccessWa.href = waUrl;
      }
      const btnSuccessMail = document.getElementById('btnSuccessMail');
      if (btnSuccessMail) {
        btnSuccessMail.href = mailtoUrl;
      }

      // Simulate polite delay before showing success banner and redirecting to WhatsApp
      setTimeout(() => {
        contactForm.style.display = 'none';
        formSuccess.style.display = 'block';

        if (btnText) btnText.style.display = 'inline-block';
        if (btnLoader) btnLoader.style.display = 'none';
        submitBtn.disabled = false;

        // Redirect to WhatsApp immediately with form details
        try {
          const opened = window.open(waUrl, '_blank');
          if (!opened || opened.closed || typeof opened.closed === 'undefined') {
            window.location.href = waUrl;
          }
        } catch (err) {
          window.location.href = waUrl;
        }
      }, 600);
    });

    if (btnResetForm) {
      btnResetForm.addEventListener('click', () => {
        contactForm.reset();
        formSuccess.style.display = 'none';
        contactForm.style.display = 'flex';
      });
    }

    // Remove error class on typing
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.addEventListener('input', () => {
        const group = input.closest('.form-group');
        if (group) group.classList.remove('has-error');
      });
    });
  }

  // --- 6. Real-Time Dynamic iOS Status Bar Clock ---
  const updateIphoneClock = () => {
    const clockEl = document.getElementById('iphoneClock');
    if (!clockEl) return;
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    clockEl.textContent = `${hours}:${minutes}`;
  };

  updateIphoneClock();
  setInterval(updateIphoneClock, 1000);

  // --- 7. Simulated Instagram Profile Interaction ---
  // Clicking anywhere inside the simulated iPhone screen opens the real Instagram profile
  const iphoneScreen = document.querySelector('.iphone-screen');
  if (iphoneScreen) {
    iphoneScreen.addEventListener('click', (e) => {
      if (e.target.closest('a')) return; // Allow natural links
      window.open('https://www.instagram.com/franchelyzcm?stkn=MTNlamRienMwaWR4Nw==', '_blank');
    });
  }

  // --- 8. Internationalization Engine (ES / EN) ---
  const setLanguage = (lang) => {
    if (typeof translations === 'undefined' || !translations[lang]) return;
    localStorage.setItem('fz_preferred_lang', lang);
    document.documentElement.lang = lang;

    // 1. Text elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });

    // 2. HTML elements
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (translations[lang][key]) {
        el.innerHTML = translations[lang][key];
      }
    });

    // 3. Placeholder attributes
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (translations[lang][key]) {
        el.setAttribute('placeholder', translations[lang][key]);
      }
    });

    // 4. Update language switcher button states
    const btnEs = document.getElementById('langEs');
    const btnEn = document.getElementById('langEn');
    if (btnEs && btnEn) {
      if (lang === 'es') {
        btnEs.classList.add('active');
        btnEs.setAttribute('aria-pressed', 'true');
        btnEn.classList.remove('active');
        btnEn.setAttribute('aria-pressed', 'false');
      } else {
        btnEn.classList.add('active');
        btnEn.setAttribute('aria-pressed', 'true');
        btnEs.classList.remove('active');
        btnEs.setAttribute('aria-pressed', 'false');
      }
    }

    // 5. Update open modal if currently active
    if (currentOpenProjectItem) {
      updateModalContent(currentOpenProjectItem);
    }
  };

  const btnEs = document.getElementById('langEs');
  const btnEn = document.getElementById('langEn');
  if (btnEs) btnEs.addEventListener('click', () => setLanguage('es'));
  if (btnEn) btnEn.addEventListener('click', () => setLanguage('en'));

  // Load preferred or default language
  const savedLang = localStorage.getItem('fz_preferred_lang') || 'es';
  setLanguage(savedLang);
});
