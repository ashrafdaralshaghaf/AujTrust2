/* ===================================================
   modal-form.js — Request Modal Component
   Huthaifa Alqeisi Website

   Usage (HTML trigger):
     <a href="..." data-modal-type="service"
                   data-modal-label="Gem Appraisal">Request →</a>

     data-modal-type : "service" | "consultation" | "masterclass"
     data-modal-label: (optional) specific service name shown in badge

   Global API:
     window.openRequestModal(type, label)

   Language is read from localStorage('lang') — same mechanism
   as the rest of the site, no dependency on script.js load order.
   =================================================== */

(function () {
  'use strict';

  /* ── Local i18n table ───────────────────────────────
     All strings live here so this file is fully self-
     contained and architecturally separate from the
     main contact form.
  ─────────────────────────────────────────────────── */
  var MODAL_T = {
    en: {
      tag:                  'Quick Request',
      title_service:        'Request a Service',
      title_consultation:   'Book a Consultation',
      title_masterclass:    'Enroll in Masterclass',
      title_circle:         'Join the Jewelry Elite Circle',
      close_aria:           'Close dialog',
      request_label:        'You are requesting:',
      lbl_name:             'Full Name',
      lbl_email:            'Email Address',
      lbl_cc:               'Code',
      lbl_phone:            'Phone Number',
      lbl_message:          'Message / Details',
      ph_message:           'Tell us more about your needs…',
      ph_cc:                '+971',
      submit:               'Send Request',
      sending:              'Sending…',
      success:              'Your request has been received. We will contact you within 24 hours.',
      error:                'Something went wrong. Please try again or email us directly.',
      err_name:             'Full name is required.',
      err_email:            'A valid email address is required.',
      err_phone:            'Phone number is required.'
    },
    ar: {
      tag:                  'طلب سريع',
      title_service:        'طلب خدمة',
      title_consultation:   'احجز استشارة',
      title_masterclass:    'التسجيل في الماستركلاس',
      title_circle:         'انضم إلى نخبة المجوهرات',
      close_aria:           'إغلاق النافذة',
      request_label:        'أنت تطلب:',
      lbl_name:             'الاسم الكامل',
      lbl_email:            'البريد الإلكتروني',
      lbl_cc:               'الكود',
      lbl_phone:            'رقم الهاتف',
      lbl_message:          'الرسالة / التفاصيل',
      ph_message:           'أخبرنا أكثر عن احتياجاتك…',
      ph_cc:                '+971',
      submit:               'إرسال الطلب',
      sending:              'جاري الإرسال…',
      success:              'تم استلام طلبك بنجاح. سيتم التواصل معك خلال ٢٤ ساعة.',
      error:                'حدث خطأ ما. يرجى المحاولة مجدداً أو التواصل معنا مباشرة.',
      err_name:             'الاسم الكامل مطلوب.',
      err_email:            'بريد إلكتروني صحيح مطلوب.',
      err_phone:            'رقم الهاتف مطلوب.'
    }
  };

  /* ── State ─────────────────────────────────────── */
  var _overlay     = null;
  var _type        = 'service';
  var _label       = '';
  var _initialized = false;

  /* ── Utilities ─────────────────────────────────── */
  function getLang() {
    var v = localStorage.getItem('lang') || document.documentElement.lang || 'en';
    return v === 'ar' ? 'ar' : 'en';
  }

  function t(key) {
    var lang = getLang();
    return (MODAL_T[lang] && MODAL_T[lang][key]) || MODAL_T.en[key] || key;
  }

  function isValidEmail(s) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());
  }

  var VALID_TYPES = ['service', 'consultation', 'masterclass', 'circle'];

  /* ── Country codes with flags ───────────────────── */
  var COUNTRIES = [
    { name: 'United Arab Emirates', code: '+971', flag: '🇦🇪' },
    { name: 'Saudi Arabia', code: '+966', flag: '🇸🇦' },
    { name: 'Egypt', code: '+20', flag: '🇪🇬' },
    { name: 'United Kingdom', code: '+44', flag: '🇬🇧' },
    { name: 'United States', code: '+1', flag: '🇺🇸' },
    { name: 'Canada', code: '+1', flag: '🇨🇦' },
    { name: 'France', code: '+33', flag: '🇫🇷' },
    { name: 'Germany', code: '+49', flag: '🇩🇪' },
    { name: 'Spain', code: '+34', flag: '🇪🇸' },
    { name: 'Italy', code: '+39', flag: '🇮🇹' },
    { name: 'India', code: '+91', flag: '🇮🇳' },
    { name: 'Australia', code: '+61', flag: '🇦🇺' },
    { name: 'Singapore', code: '+65', flag: '🇸🇬' },
    { name: 'Malaysia', code: '+60', flag: '🇲🇾' },
    { name: 'Thailand', code: '+66', flag: '🇹🇭' },
    { name: 'Hong Kong', code: '+852', flag: '🇭🇰' },
    { name: 'China', code: '+86', flag: '🇨🇳' },
    { name: 'Japan', code: '+81', flag: '🇯🇵' },
    { name: 'South Korea', code: '+82', flag: '🇰🇷' },
    { name: 'Kuwait', code: '+965', flag: '🇰🇼' },
    { name: 'Qatar', code: '+974', flag: '🇶🇦' },
    { name: 'Bahrain', code: '+973', flag: '🇧🇭' },
    { name: 'Oman', code: '+968', flag: '🇴🇲' },
    { name: 'Jordan', code: '+962', flag: '🇯🇴' },
    { name: 'Lebanon', code: '+961', flag: '🇱🇧' },
    { name: 'Turkey', code: '+90', flag: '🇹🇷' },
    { name: 'Iran', code: '+98', flag: '🇮🇷' },
    { name: 'Pakistan', code: '+92', flag: '🇵🇰' },
    { name: 'Bangladesh', code: '+880', flag: '🇧🇩' },
    { name: 'Sri Lanka', code: '+94', flag: '🇱🇰' },
    { name: 'Vietnam', code: '+84', flag: '🇻🇳' },
    { name: 'Philippines', code: '+63', flag: '🇵🇭' },
    { name: 'Indonesia', code: '+62', flag: '🇮🇩' },
    { name: 'Netherlands', code: '+31', flag: '🇳🇱' },
    { name: 'Belgium', code: '+32', flag: '🇧🇪' },
    { name: 'Switzerland', code: '+41', flag: '🇨🇭' },
    { name: 'Austria', code: '+43', flag: '🇦🇹' },
    { name: 'Poland', code: '+48', flag: '🇵🇱' },
    { name: 'Greece', code: '+30', flag: '🇬🇷' },
    { name: 'Sweden', code: '+46', flag: '🇸🇪' },
    { name: 'Norway', code: '+47', flag: '🇳🇴' },
    { name: 'Denmark', code: '+45', flag: '🇩🇰' },
    { name: 'Finland', code: '+358', flag: '🇫🇮' },
    { name: 'Portugal', code: '+351', flag: '🇵🇹' },
    { name: 'Ireland', code: '+353', flag: '🇮🇪' },
    { name: 'Brazil', code: '+55', flag: '🇧🇷' },
    { name: 'Mexico', code: '+52', flag: '🇲🇽' },
    { name: 'Argentina', code: '+54', flag: '🇦🇷' },
    { name: 'Colombia', code: '+57', flag: '🇨🇴' },
    { name: 'Peru', code: '+51', flag: '🇵🇪' },
    { name: 'Chile', code: '+56', flag: '🇨🇱' },
    { name: 'South Africa', code: '+27', flag: '🇿🇦' },
    { name: 'Nigeria', code: '+234', flag: '🇳🇬' },
    { name: 'Kenya', code: '+254', flag: '🇰🇪' },
    { name: 'Morocco', code: '+212', flag: '🇲🇦' },
    { name: 'Tunisia', code: '+216', flag: '🇹🇳' }
  ];

  /* ── Build modal DOM (runs once) ───────────────── */
  function buildModal() {
    if (_overlay) return;

    _overlay = document.createElement('div');
    _overlay.className = 'req-modal-overlay';
    _overlay.setAttribute('role', 'dialog');
    _overlay.setAttribute('aria-modal', 'true');
    _overlay.setAttribute('aria-labelledby', 'reqModalTitle');

    _overlay.innerHTML = [
      '<div class="req-modal" id="reqModalBox">',

        '<button type="button" class="req-modal-close" id="reqModalClose">&#x2715;</button>',

        '<span class="req-modal-tag"  id="reqModalTag"></span>',
        '<h2  class="req-modal-title" id="reqModalTitle"></h2>',
        '<div class="req-modal-divider"></div>',

        '<div class="req-type-badge" id="reqTypeBadge" hidden>',
          '<span id="reqTypeLabel"></span>',
          '<strong id="reqTypeValue"></strong>',
        '</div>',

        '<form id="reqModalForm" novalidate autocomplete="on">',

          /* Hidden submission meta-fields */
          '<input type="hidden" name="_subject"     value="New Request — Huthaifa Alqeisi">',
          '<input type="hidden" name="_captcha"     value="false">',
          '<input type="hidden" name="_template"    value="table">',
          '<input type="hidden" name="request_type" id="reqHiddenType">',

          /* Full name */
          '<div class="req-field">',
            '<label for="reqName" class="req-field-required" id="reqLblName"></label>',
            '<input type="text"  id="reqName"  name="name"  autocomplete="name">',
            '<p class="req-field-error" id="reqErrName"></p>',
          '</div>',

          /* Email */
          '<div class="req-field">',
            '<label for="reqEmail" class="req-field-required" id="reqLblEmail"></label>',
            '<input type="email" id="reqEmail" name="email" autocomplete="email">',
            '<p class="req-field-error" id="reqErrEmail"></p>',
          '</div>',

          /* Phone with country-code dropdown */
          '<div class="req-field">',
            '<label for="reqPhone" class="req-field-required" id="reqLblPhone"></label>',
            '<div class="req-phone-row">',
              '<div class="req-cc-dropdown">',
                '<button type="button" class="req-cc-trigger" id="reqCCTrigger" aria-haspopup="listbox" aria-expanded="false">',
                  '<span class="req-cc-flag">🇦🇪</span>',
                  '<span class="req-cc-trigger-text">+971</span>',
                  '<span class="req-cc-arrow">▼</span>',
                '</button>',
                '<div class="req-cc-list" id="reqCCList" role="listbox"></div>',
                '<input type="hidden" id="reqCC" name="country_code" value="+971">',
              '</div>',
              '<input type="tel"  id="reqPhone" name="phone_number"  autocomplete="tel-national">',
            '</div>',
            '<p class="req-field-error" id="reqErrPhone"></p>',
          '</div>',

          /* Message (optional) */
          '<div class="req-field">',
            '<label for="reqMsg" id="reqLblMsg"></label>',
            '<textarea id="reqMsg" name="message"></textarea>',
          '</div>',

          '<button type="submit" class="req-submit-btn" id="reqSubmitBtn"></button>',
        '</form>',

        '<div class="req-modal-feedback" id="reqFeedback"></div>',

      '</div>'
    ].join('');

    document.body.appendChild(_overlay);

    /* Close on backdrop click */
    _overlay.addEventListener('click', function (e) {
      if (e.target === _overlay) closeModal();
    });

    /* Close button */
    document.getElementById('reqModalClose').addEventListener('click', closeModal);

    /* Escape key */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && _overlay.classList.contains('open')) closeModal();
    });

    /* Form submit */
    document.getElementById('reqModalForm').addEventListener('submit', handleSubmit);

    /* Country code dropdown initialization */
    initCountryDropdown();

    /* Re-render when language is toggled */
    var langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        if (_overlay.classList.contains('open')) {
          /* Wait for script.js applyLanguage to finish */
          setTimeout(renderTexts, 80);
        }
      });
    }
  }

  /* ── Initialize country code dropdown ──────────── */
  function initCountryDropdown() {
    var trigger = document.getElementById('reqCCTrigger');
    var list    = document.getElementById('reqCCList');
    var hidden  = document.getElementById('reqCC');

    /* Populate country list */
    COUNTRIES.forEach(function (country) {
      var option = document.createElement('div');
      option.className = 'req-cc-option';
      option.setAttribute('role', 'option');
      option.setAttribute('data-code', country.code);
      option.innerHTML = [
        '<span class="req-cc-flag">' + country.flag + '</span>',
        '<span class="req-cc-name">' + country.name + '</span>',
        '<span class="req-cc-code">' + country.code + '</span>'
      ].join('');

      /* Select UAE by default */
      if (country.code === '+971' && country.flag === '🇦🇪') {
        option.classList.add('selected');
      }

      option.addEventListener('click', function (e) {
        e.preventDefault();
        selectCountry(country, option);
      });

      list.appendChild(option);
    });

    /* Toggle dropdown */
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      var isOpen = list.classList.contains('open');
      list.classList.toggle('open');
      trigger.classList.toggle('open');
      trigger.setAttribute('aria-expanded', !isOpen);

      if (!isOpen) {
        /* Focus on selected option */
        var selected = list.querySelector('.req-cc-option.selected');
        if (selected) selected.focus();
      }
    });

    /* Close on document click */
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.req-cc-dropdown')) {
        list.classList.remove('open');
        trigger.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });

    /* Keyboard navigation */
    list.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        var options = Array.from(list.querySelectorAll('.req-cc-option'));
        var current = document.activeElement;
        var index   = options.indexOf(current);
        var next    = (e.key === 'ArrowDown') ? index + 1 : index - 1;
        if (options[next]) options[next].focus();
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (document.activeElement.classList.contains('req-cc-option')) {
          document.activeElement.click();
        }
      } else if (e.key === 'Escape') {
        list.classList.remove('open');
        trigger.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
        trigger.focus();
      }
    });

    function selectCountry(country, optionEl) {
      /* Update hidden field */
      hidden.value = country.code;

      /* Update trigger display */
      trigger.innerHTML = [
        '<span class="req-cc-flag">' + country.flag + '</span>',
        '<span class="req-cc-trigger-text">' + country.code + '</span>',
        '<span class="req-cc-arrow">▼</span>'
      ].join('');

      /* Update selected state */
      list.querySelectorAll('.req-cc-option').forEach(function (opt) {
        opt.classList.remove('selected');
      });
      optionEl.classList.add('selected');

      /* Close dropdown */
      list.classList.remove('open');
      trigger.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
      trigger.focus();
    }
  }

  /* ── Populate / re-render all text strings ─────── */
  function renderTexts() {
    if (!_overlay) return;

    var lang = getLang();
    var dir  = lang === 'ar' ? 'rtl' : 'ltr';

    /* Mirror direction on both overlay and inner box */
    _overlay.setAttribute('dir', dir);
    document.getElementById('reqModalBox').setAttribute('dir', dir);

    document.getElementById('reqModalTag').textContent   = t('tag');
    document.getElementById('reqModalTitle').textContent = t('title_' + _type);
    document.getElementById('reqModalClose').setAttribute('aria-label', t('close_aria'));
    document.getElementById('reqLblName').textContent    = t('lbl_name');
    document.getElementById('reqLblEmail').textContent   = t('lbl_email');
    document.getElementById('reqLblPhone').textContent   = t('lbl_phone');
    document.getElementById('reqLblMsg').textContent     = t('lbl_message');
    document.getElementById('reqMsg').placeholder        = t('ph_message');
    document.getElementById('reqCC').placeholder         = t('ph_cc');
    document.getElementById('reqSubmitBtn').textContent  = t('submit');

    /* Validation error strings (pre-populated, shown on demand) */
    document.getElementById('reqErrName').textContent    = t('err_name');
    document.getElementById('reqErrEmail').textContent   = t('err_email');
    document.getElementById('reqErrPhone').textContent   = t('err_phone');

    /* Request-type badge */
    var badge = document.getElementById('reqTypeBadge');
    if (_label) {
      document.getElementById('reqTypeLabel').textContent = t('request_label') + ' ';
      document.getElementById('reqTypeValue').textContent = _label;
      badge.hidden = false;
    } else {
      badge.hidden = true;
    }

    /* Sync the hidden type field */
    document.getElementById('reqHiddenType').value = _label || t('title_' + _type);
  }

  /* ── Open ──────────────────────────────────────── */
  function openModal(type, label) {
    buildModal();

    _type  = VALID_TYPES.indexOf(type) !== -1 ? type : 'service';
    _label = (label || '').trim();

    /* Reset form state */
    var form = document.getElementById('reqModalForm');
    form.reset();
    _overlay.querySelectorAll('.req-field-error').forEach(function (el) {
      el.classList.remove('req-visible');
    });
    _overlay.querySelectorAll('.req-error').forEach(function (el) {
      el.classList.remove('req-error');
    });
    var fb = document.getElementById('reqFeedback');
    fb.className   = 'req-modal-feedback';
    fb.textContent = '';

    renderTexts();

    _overlay.classList.add('open');
    document.body.style.overflow = 'hidden';

    /* Focus first input after animation */
    setTimeout(function () {
      var first = document.getElementById('reqName');
      if (first) first.focus();
    }, 120);
  }

  /* ── Close ─────────────────────────────────────── */
  function closeModal() {
    if (!_overlay) return;
    _overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ── Validate one field, return bool ───────────── */
  function validateField(inputEl, errorEl, testFn) {
    var valid = testFn(inputEl.value);
    if (valid) {
      inputEl.classList.remove('req-error');
      errorEl.classList.remove('req-visible');
    } else {
      inputEl.classList.add('req-error');
      errorEl.classList.add('req-visible');
    }
    return valid;
  }

  /* ── Submit handler ────────────────────────────── */
  function handleSubmit(e) {
    e.preventDefault();

    var nameEl   = document.getElementById('reqName');
    var emailEl  = document.getElementById('reqEmail');
    var phoneEl  = document.getElementById('reqPhone');
    var ccEl     = document.getElementById('reqCC');

    var okName  = validateField(nameEl,  document.getElementById('reqErrName'),  function (v) { return v.trim().length > 1; });
    var okEmail = validateField(emailEl, document.getElementById('reqErrEmail'), function (v) { return isValidEmail(v); });
    var okPhone = validateField(phoneEl, document.getElementById('reqErrPhone'), function (v) { return v.trim().length > 3; });

    if (!okName || !okEmail || !okPhone) {
      /* Scroll first error into view inside the modal */
      var firstErr = _overlay.querySelector('.req-error');
      if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }

    var btn      = document.getElementById('reqSubmitBtn');
    var feedback = document.getElementById('reqFeedback');
    var origTxt  = btn.textContent;

    btn.disabled    = true;
    btn.textContent = t('sending');
    feedback.className   = 'req-modal-feedback';
    feedback.textContent = '';

    var form = document.getElementById('reqModalForm');
    var data = new FormData(form);

    /* Merge country-code + number into a readable single field */
    var cc = (ccEl.value || '').trim();
    if (cc) {
      data.append('full_phone', cc + ' ' + phoneEl.value.trim());
    }

    fetch('https://formsubmit.co/ajax/Aujtrust@gmail.com', {
      method:  'POST',
      body:    data,
      headers: { Accept: 'application/json' }
    })
    .then(function (res) {
      return res.json().then(function (json) {
        if (!res.ok || (json.success !== 'true' && json.success !== true)) {
          throw new Error('server');
        }
        return json;
      });
    })
    .then(function () {
      feedback.className   = 'req-modal-feedback req-success';
      feedback.textContent = t('success');
      form.reset();
      /* Auto-close after user reads the success message */
      setTimeout(closeModal, 3800);
    })
    .catch(function () {
      feedback.className   = 'req-modal-feedback req-error-msg';
      feedback.textContent = t('error');
    })
    .finally(function () {
      btn.disabled    = false;
      btn.textContent = origTxt;
    });
  }

  /* ── Wire up data-modal-type triggers ──────────── */
  function attachTriggers() {
    document.querySelectorAll('[data-modal-type]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        openModal(el.dataset.modalType, el.dataset.modalLabel || '');
      });
    });
  }

  /* ── Init ──────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    if (_initialized) return;
    _initialized = true;
    attachTriggers();

    /* Public API for programmatic triggers (e.g. injected buttons) */
    window.openRequestModal = openModal;
  });

})();
