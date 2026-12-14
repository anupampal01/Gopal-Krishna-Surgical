/* ==========================================================================
   Gopal Krishna Surgical & Maternity Clinic — Interactive Application Logic
   ========================================================================== */

(function () {
  'use strict';

  // ------------------------------------------------------------------------
  // 1. Bilingual Translations Dictionary (EN / हिंदी)
  // ------------------------------------------------------------------------
  const translations = {
    en: {
      util_address: '127W-1/63, Juhi Kalan, Saket Nagar, Kanpur',
      util_hours: 'Open 24 Hours (24/7 Emergency)',
      util_emergency: 'Emergency:',
      nav_services: 'Services',
      nav_doctor: 'Dr. Kamlesh',
      nav_booking: 'Smart Booking',
      nav_reviews: 'Patient Stories',
      nav_location: 'Location',
      nav_cta: 'Book Priority Slot',
      hero_pill: '4.8 Rated by 382+ Families in Kanpur',
      hero_title: 'Compassionate Maternity & <span class="accent-teal">Surgical Excellence</span>, 24/7',
      hero_subtitle_hi: 'मातृत्व एवं शल्य चिकित्सा में विश्वास का प्रतीक — गोपाल कृष्ण क्लिनिक, साकेत नगर',
      hero_lead: 'Led by <strong>Dr. Kamlesh</strong> (Senior Gynecologist &amp; Obstetrician), we combine ethical normal-delivery specialization, spotless surgical suites, and deeply personal maternal care—open round the clock for Kanpur families.',
      hero_cta_book: 'Book Priority Appointment',
      hero_cta_call: 'Call 24/7 Helpline',
      badge_women: 'Women-Owned Healthcare',
      badge_lgbtq: 'LGBTQ+ Friendly',
      badge_247: '24/7 Safe &amp; Compassionate Care',
      float_rating_title: '4.8 / 5.0 Google Rating',
      float_rating_sub: '382+ Verified Patient Reviews',
      float_token_title: 'Zero-Wait Smart Token',
      float_token_sub: 'Book Online • &lt; 10 Min OPD Wait',
      metric_1: 'Google Patient Rating',
      metric_2: 'Happy Kanpur Families',
      metric_3: 'Emergency &amp; Labor Care',
      metric_4: 'Hygienic &amp; Modern Facility',
      services_eyebrow: 'Centers of Excellence',
      services_title: 'Comprehensive Maternity, Gynecology &amp; Surgical Care',
      services_sub: 'Every mother and patient receives unhurried, respectful medical guidance in a spotless clinical environment designed for comfort and rapid recovery.',
      tag_maternity: 'Maternity Priority',
      tag_gynec: "Women's Health",
      tag_surgery: 'Surgical Wing',
      tag_emergency: 'Open 24/7',
      tag_prenatal: 'Diagnostics',
      tag_postnatal: 'Mother &amp; Baby',
      svc1_title: 'Maternity &amp; Safe Normal Delivery',
      svc1_desc: 'Ethical, mother-first labor management prioritizing safe normal delivery, painless options, and compassionate delivery-room support.',
      svc2_title: 'Comprehensive Gynecology Care',
      svc2_desc: 'Evidence-based treatment for PCOS/PCOD, menstrual disorders, hormonal balance, fertility guidance, and preventive screenings.',
      svc3_title: 'General &amp; Minimally Invasive Surgery',
      svc3_desc: 'Sterile modern OT equipped for safe C-sections, laparoscopic procedures, cyst removals, and general surgical interventions.',
      svc4_title: '24/7 Emergency Obstetric &amp; Trauma Care',
      svc4_desc: 'Immediate round-the-clock admission for active labor, high-risk obstetric emergencies, and stabilized neonatal warmer care.',
      svc5_title: 'Prenatal Checkups &amp; Fetal Monitoring',
      svc5_desc: 'Trimester-by-trimester antenatal monitoring, fetal growth tracking, gestational nutrition counseling, and high-risk pregnancy care.',
      svc6_title: "Postnatal Recovery &amp; Women's Wellness",
      svc6_desc: 'Dedicated post-delivery healing checkups, lactation support, newborn wellness tracking, and confidential family planning guidance.',
      view_details_book: 'View Details &amp; Book',
      doc_eyebrow: 'Meet Our Lead Specialist',
      doc_role: 'Senior Gynecologist &amp; Obstetrician',
      doc_title: 'Trusted by Kanpur Mothers for Calm, Ethical &amp; Safe Care',
      doc_bio: 'In Saket Nagar and across Kanpur, <strong>Dr. Kamlesh</strong> is deeply respected for her soft-spoken reassurance, honest clinical guidance, and unwavering commitment to prioritizing safe <strong>normal deliveries</strong> whenever medically viable—giving expectant mothers both medical safety and emotional strength.',
      pillar1_title: 'Normal Delivery First',
      pillar1_desc: 'Patient, encouraging labor support focused on natural birth whenever safe.',
      pillar2_title: 'Polite &amp; Clear Counseling',
      pillar2_desc: 'Every scan, report, and option explained calmly without rush or fear.',
      pillar3_title: 'Spotless Clinical Hygiene',
      pillar3_desc: 'Sanitized wards, courteous nursing staff, and infection-controlled OT.',
      pillar4_title: 'Effective Gynec Treatments',
      pillar4_desc: "Targeted women's health recovery with minimal unnecessary medication.",
      doc_quote: "“Dr. Kamlesh ma'am is so soft-spoken and supportive—she gave us complete confidence throughout pregnancy and encouraged a safe normal delivery. The nursing staff and cleanliness are truly comforting.”",
      doc_quote_cite: '— Verified Patient Family Review, Saket Nagar, Kanpur (4.8★ Google)',
      doc_cta: 'Consult Dr. Kamlesh — Book Priority Slot',
      booking_eyebrow: 'Digital Patient Experience',
      booking_title: 'Smart Zero-Wait Priority Appointment Pass',
      booking_sub: 'Skip waiting room queues. Reserve your OPD or Urgent Care token online in 30 seconds and receive an instant Digital Pass with WhatsApp confirmation.',
      form_heading: 'Reserve Your Priority Token',
      form_subheading: 'Instant queue confirmation • No advance payment required',
      lbl_dept: 'Select Department',
      lbl_date: 'Preferred Visit Date',
      lbl_name: 'Patient Full Name',
      lbl_slot: 'Preferred Time Slot',
      slot_morning: 'Morning OPD',
      slot_evening: 'Evening OPD',
      slot_urgent: 'Urgent Visit',
      lbl_phone: 'WhatsApp / Mobile Number',
      btn_confirm_token: 'Confirm Priority Token',
      pass_token_label: 'Digital Token ID',
      btn_whatsapp_sim: 'Send Confirmation via WhatsApp',
      token_note: 'Show this Digital Token ID at the reception desk on arrival for priority entry.',
      reviews_eyebrow: '4.8 ★ Google Verified Reputation',
      reviews_title: 'Words of Gratitude from 382+ Kanpur Families',
      reviews_sub: "Real feedback highlighting Dr. Kamlesh's supportive counseling, successful normal deliveries, effective gynecology treatments, and spotless hospital hygiene.",
      tab_all: 'All Reviews',
      tab_maternity: 'Maternity &amp; Delivery',
      tab_gynec: 'Gynecology',
      tab_clean: 'Cleanliness &amp; Staff',
      faq_eyebrow: 'Patient Clarity',
      faq_title: 'Quick Answers Before Your Visit',
      faq1_q: 'Is maternity and emergency care available at night or on Sundays?',
      faq1_a: 'Yes. Gopal Krishna Surgical &amp; Maternity Clinic is open 24 hours a day, 7 days a week—including nights, Sundays, and public holidays—for labor admissions, deliveries, and urgent surgical care. Call 089578 58306 anytime.',
      faq2_q: 'Does Dr. Kamlesh prioritize normal delivery?',
      faq2_a: 'Yes. Dr. Kamlesh is widely known in Kanpur for patiently supporting expectant mothers through safe normal deliveries whenever medically appropriate, recommending C-section only when essential for mother or baby safety.',
      faq3_q: 'How does the Smart Zero-Wait Priority Token work?',
      faq3_a: 'Simply select your department and preferred OPD slot above to generate an instant Digital Token ID (e.g., GKS-2408). Present the token at our Saket Nagar reception to keep waiting times under 10 minutes.',
      loc_eyebrow: 'Visit Us Anytime',
      loc_title: '24/7 Clinic Location in Saket Nagar, Kanpur',
      loc_sub: 'Easily accessible from Juhi Kalan, Kidwai Nagar, Govind Nagar, and Barra with rapid 24-hour emergency admission access.',
      loc_addr_lbl: 'Clinic Address',
      loc_phone_lbl: '24/7 Emergency Helpline',
      loc_hours_lbl: 'Operating Hours',
      loc_hours_val: 'Open 24 Hours — Emergency Maternity, Labor &amp; Surgical Care',
      btn_directions: 'Get Google Maps Directions',
      btn_call_clinic: 'Call 089578 58306',
      footer_emg_title: '24/7 Maternity Labor &amp; Surgical Emergency Desk',
      footer_emg_sub: 'Immediate admission &amp; doctor guidance day or night in Saket Nagar, Kanpur.',
      mob_call: 'Call 24/7',
      mob_book: 'Book Slot'
    },
    hi: {
      util_address: '127W-1/63, जूही कलां, साकेत नगर, कानपुर',
      util_hours: '24 घंटे खुला (आपातकालीन सेवा उपलब्ध)',
      util_emergency: 'इमरजेंसी:',
      nav_services: 'सेवाएं',
      nav_doctor: 'डॉ. कमलेश',
      nav_booking: 'स्मार्ट बुकिंग',
      nav_reviews: 'मरीजों के अनुभव',
      nav_location: 'पता व मैप',
      nav_cta: 'प्रायोरिटी स्लॉट बुक करें',
      hero_pill: 'कानपुर के 382+ परिवारों द्वारा 4.8★ रेटिंग',
      hero_title: 'संवेदनशील मातृत्व एवं <span class="accent-teal">शल्य चिकित्सा</span> सेवाएं, 24/7',
      hero_subtitle_hi: 'गोपाल कृष्ण सर्जिकल &amp; मैटरनिटी क्लिनिक — सुरक्षित नॉर्मल डिलीवरी व महिला स्वास्थ्य का विश्वसनीय केंद्र',
      hero_lead: 'वरिष्ठ स्त्री रोग एवं प्रसूति विशेषज्ञ <strong>डॉ. कमलेश</strong> के नेतृत्व में सुरक्षित नॉर्मल डिलीवरी, स्वच्छ आधुनिक ऑपरेशन थिएटर और अपनत्व भरी देखभाल—कानपुर के परिवारों के लिए 24 घंटे उपलब्ध।',
      hero_cta_book: 'प्रायोरिटी अपॉइंटमेंट बुक करें',
      hero_cta_call: '24/7 हेल्पलाइन पर कॉल करें',
      badge_women: 'महिला संचालित क्लिनिक',
      badge_lgbtq: 'LGBTQ+ मित्रवत एवं सुरक्षित',
      badge_247: '24/7 संवेदनशील देखभाल',
      float_rating_title: '4.8 / 5.0 गूगल रेटिंग',
      float_rating_sub: '382+ सत्यापित मरीजों की समीक्षाएं',
      float_token_title: 'जीरो-वेट स्मार्ट टोकन',
      float_token_sub: 'ऑनलाइन बुकिंग • &lt; 10 मिनट प्रतीक्षा',
      metric_1: 'गूगल पेशेंट रेटिंग',
      metric_2: 'संतुष्ट कानपुर परिवार',
      metric_3: 'इमरजेंसी व प्रसव सेवा',
      metric_4: 'स्वच्छ व आधुनिक परिसर',
      services_eyebrow: 'हमारी प्रमुख सेवाएं',
      services_title: 'संपूर्ण मातृत्व, स्त्री रोग एवं सर्जरी देखभाल',
      services_sub: 'प्रत्येक माता और मरीज को बिना जल्दबाजी के सम्मानजनक परामर्श और स्वच्छ, सुरक्षित वातावरण में त्वरित स्वास्थ्य लाभ मिलता है।',
      tag_maternity: 'मातृत्व प्राथमिकता',
      tag_gynec: 'महिला स्वास्थ्य',
      tag_surgery: 'सर्जरी विभाग',
      tag_emergency: '24/7 खुला',
      tag_prenatal: 'जांच व मॉनिटरिंग',
      tag_postnatal: 'माता व शिशु',
      svc1_title: 'मातृत्व एवं सुरक्षित नॉर्मल डिलीवरी',
      svc1_desc: 'सुरक्षित नॉर्मल डिलीवरी को प्राथमिकता देने वाली नैतिक प्रसव देखभाल और डिलीवरी रूम में पूरा सहयोग।',
      svc2_title: 'संपूर्ण स्त्री रोग (गायनेकोलॉजी) उपचार',
      svc2_desc: 'पीसीओएस/पीसीओडी, अनियमित माहवारी, हार्मोनल असंतुलन, और प्रजनन स्वास्थ्य का प्रभावी उपचार।',
      svc3_title: 'जनरल एवं लैप्रोस्कोपिक सर्जरी',
      svc3_desc: 'सुरक्षित सिजेरियन, दूरबीन विधि से सर्जरी, सिस्ट रिमूवल व अन्य शल्य चिकित्सा के लिए आधुनिक स्टरलाइज्ड OT।',
      svc4_title: '24/7 आपातकालीन प्रसूति व ट्रॉमा केयर',
      svc4_desc: 'प्रसव पीड़ा, हाई-रिस्क प्रेग्नेंसी इमरजेंसी और नवजात शिशु वार्मर केयर के लिए 24 घंटे तत्काल भर्ती।',
      svc5_title: 'प्रसवपूर्व जांच व फीटल मॉनिटरिंग',
      svc5_desc: 'गर्भावस्था के हर तिमाही में शिशु के विकास की जांच, पोषण परामर्श और सुरक्षित प्रेग्नेंसी देखभाल।',
      svc6_title: 'प्रसवोत्तर देखभाल व महिला कल्याण',
      svc6_desc: 'डिलीवरी के बाद माता की रिकवरी, स्तनपान मार्गदर्शन, शिशु जांच और परिवार नियोजन परामर्श।',
      view_details_book: 'विवरण देखें व बुक करें',
      doc_eyebrow: 'हमारी प्रमुख विशेषज्ञ',
      doc_role: 'वरिष्ठ स्त्री रोग एवं प्रसूति विशेषज्ञ',
      doc_title: 'शांत, नैतिक व सुरक्षित देखभाल के लिए कानपुर में विश्वसनीय नाम',
      doc_bio: 'साकेत नगर और पूरे कानपुर में <strong>डॉ. कमलेश</strong> अपने विनम्र व्यवहार, स्पष्ट परामर्श और चिकित्सकीय रूप से संभव होने पर सुरक्षित <strong>नॉर्मल डिलीवरी</strong> को प्राथमिकता देने के लिए जानी जाती हैं।',
      pillar1_title: 'नॉर्मल डिलीवरी को प्राथमिकता',
      pillar1_desc: 'सुरक्षित होने पर प्राकृतिक प्रसव के लिए धैर्यपूर्ण मार्गदर्शन और सहयोग।',
      pillar2_title: 'विनम्र व स्पष्ट परामर्श',
      pillar2_desc: 'हर रिपोर्ट और उपचार विकल्प को शांत और सरल भाषा में समझाया जाता है।',
      pillar3_title: 'उत्कृष्ट स्वच्छता मानक',
      pillar3_desc: 'सैनिटाइज्ड वार्ड, सहयोगी नर्सिंग स्टाफ और संक्रमण-मुक्त ऑपरेशन थिएटर।',
      pillar4_title: 'प्रभावी स्त्री रोग उपचार',
      pillar4_desc: 'बिना अनावश्यक दवाओं के सटीक और भरोसेमंद महिला स्वास्थ्य उपचार।',
      doc_quote: '“डॉ. कमलेश मैम बहुत ही मृदुभाषी और सहयोगी हैं—उन्होंने पूरी गर्भावस्था में हमारा आत्मविश्वास बनाए रखा और सुरक्षित नॉर्मल डिलीवरी कराई। यहां का स्टाफ और सफाई बहुत सराहनीय है।”',
      doc_quote_cite: '— सत्यापित मरीज परिवार समीक्षा, साकेत नगर, कानपुर (4.8★ गूगल)',
      doc_cta: 'डॉ. कमलेश से परामर्श — प्रायोरिटी स्लॉट बुक करें',
      booking_eyebrow: 'डिजिटल पेशेंट सुविधा',
      booking_title: 'स्मार्ट जीरो-वेट प्रायोरिटी अपॉइंटमेंट पास',
      booking_sub: 'लंबी कतार से बचें। 30 सेकंड में अपना OPD या इमरजेंसी टोकन बुक करें और तुरंत डिजिटल पास प्राप्त करें।',
      form_heading: 'अपना प्रायोरिटी टोकन बुक करें',
      form_subheading: 'तुरंत कतार पुष्टि • कोई अग्रिम शुल्क नहीं',
      lbl_dept: 'विभाग चुनें',
      lbl_date: 'आने की तिथि',
      lbl_name: 'मरीज का पूरा नाम',
      lbl_slot: 'पसंदीदा समय चुनें',
      slot_morning: 'सुबह OPD',
      slot_evening: 'शाम OPD',
      slot_urgent: 'तत्काल विजिट',
      lbl_phone: 'व्हाट्सएप / मोबाइल नंबर',
      btn_confirm_token: 'प्रायोरिटी टोकन कन्फर्म करें',
      pass_token_label: 'डिजिटल टोकन नंबर',
      btn_whatsapp_sim: 'व्हाट्सएप पर पास भेजें',
      token_note: 'प्राथमिकता प्रवेश के लिए रिसेप्शन पर यह डिजिटल टोकन आईडी दिखाएं।',
      reviews_eyebrow: '4.8 ★ गूगल सत्यापित विश्वास',
      reviews_title: '382+ कानपुर परिवारों के अनुभव व आभार',
      reviews_sub: 'डॉ. कमलेश के विनम्र परामर्श, सफल नॉर्मल डिलीवरी, प्रभावी स्त्री रोग उपचार और स्वच्छ क्लिनिक माहौल पर आधारित वास्तविक समीक्षाएं।',
      tab_all: 'सभी समीक्षाएं',
      tab_maternity: 'मातृत्व व डिलीवरी',
      tab_gynec: 'स्त्री रोग',
      tab_clean: 'स्वच्छता व स्टाफ',
      faq_eyebrow: 'मरीजों के प्रश्न',
      faq_title: 'क्लिनिक आने से पहले प्रमुख जानकारी',
      faq1_q: 'क्या रात में या रविवार को भी डिलीवरी व इमरजेंसी सेवा उपलब्ध है?',
      faq1_a: 'जी हां। गोपाल कृष्ण सर्जिकल &amp; मैटरनिटी क्लिनिक सप्ताह के सातों दिन 24 घंटे खुला है। प्रसव या किसी भी इमरजेंसी के लिए 089578 58306 पर कभी भी कॉल करें।',
      faq2_q: 'क्या डॉ. कमलेश नॉर्मल डिलीवरी को प्राथमिकता देती हैं?',
      faq2_a: 'जी हां। डॉ. कमलेश सुरक्षित होने पर नॉर्मल डिलीवरी को प्रोत्साहित करने के लिए जानी जाती हैं और सिजेरियन केवल माता या शिशु की सुरक्षा के लिए आवश्यक होने पर ही सुझाती हैं।',
      faq3_q: 'स्मार्ट जीरो-वेट प्रायोरिटी टोकन कैसे काम करता है?',
      faq3_a: 'ऊपर अपना विभाग और समय चुनकर सबमिट करें। तुरंत एक डिजिटल टोकन नंबर (जैसे GKS-2408) मिलेगा, जिसे दिखाकर आप 10 मिनट से कम प्रतीक्षा में परामर्श ले सकते हैं।',
      loc_eyebrow: '24/7 सेवा उपलब्ध',
      loc_title: 'साकेत नगर, कानपुर में हमारा क्लिनिक',
      loc_sub: 'जूही कलां, किदवई नगर, गोविंद नगर और बर्रा से आसान पहुंच एवं 24 घंटे आपातकालीन प्रवेश सुविधा।',
      loc_addr_lbl: 'क्लिनिक का पता',
      loc_phone_lbl: '24/7 इमरजेंसी हेल्पलाइन',
      loc_hours_lbl: 'खुलने का समय',
      loc_hours_val: '24 घंटे खुला — आपातकालीन मातृत्व, प्रसव व सर्जरी सेवा',
      btn_directions: 'गूगल मैप्स से रास्ता देखें',
      btn_call_clinic: 'कॉल करें: 089578 58306',
      footer_emg_title: '24/7 मातृत्व प्रसव एवं सर्जिकल इमरजेंसी डेस्क',
      footer_emg_sub: 'साकेत नगर, कानपुर में दिन-रात तत्काल भर्ती और डॉक्टर परामर्श।',
      mob_call: '24/7 कॉल',
      mob_book: 'स्लॉट बुक करें'
    }
  };

  let currentLang = 'en';

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = translations[lang] || translations.en;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang'));
      showToast(btn.getAttribute('data-lang') === 'hi'
        ? 'भाषा हिंदी में बदल दी गई है'
        : 'Language switched to English');
    });
  });

  // ------------------------------------------------------------------------
  // 2. Sticky Header Shadow & Mobile Drawer Menu
  // ------------------------------------------------------------------------
  const siteHeader = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 24) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  }, { passive: true });

  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const closeMobileMenu = document.getElementById('closeMobileMenu');

  function toggleMobileDrawer(open) {
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
  }

  mobileMenuBtn.addEventListener('click', () => toggleMobileDrawer(true));
  closeMobileMenu.addEventListener('click', () => toggleMobileDrawer(false));
  mobileDrawer.addEventListener('click', (e) => {
    if (e.target === mobileDrawer) toggleMobileDrawer(false);
  });
  document.querySelectorAll('.drawer-link').forEach((link) => {
    link.addEventListener('click', () => toggleMobileDrawer(false));
  });

  // ------------------------------------------------------------------------
  // 3. Scroll Reveal Observer
  // ------------------------------------------------------------------------
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // ------------------------------------------------------------------------
  // 4. Service Details Modal (6 Centers of Excellence)
  // ------------------------------------------------------------------------
  const servicesCatalog = {
    maternity: {
      tag: 'Maternity Priority',
      title: 'Maternity & Safe Normal Delivery',
      image: 'assets/service-maternity.jpg',
      alt: 'Newborn baby tiny hand held by mother in recovery room',
      departmentValue: 'Maternity & Normal Delivery',
      desc: 'Dr. Kamlesh and our dedicated labor nursing team provide continuous, respectful monitoring focused on encouraging safe normal delivery whenever clinically safe, backed by immediate OT readiness if needed.',
      highlights: [
        'Normal delivery prioritization',
        '24/7 continuous labor monitoring',
        'Calm family-friendly birthing support',
        'Private clean recovery rooms'
      ]
    },
    gynecology: {
      tag: "Women's Health",
      title: 'Comprehensive Gynecology Care',
      image: 'assets/service-gynecology.jpg',
      alt: 'Female gynecologist reviewing wellness reports with patient',
      departmentValue: "Gynecology & Women's Health",
      desc: 'Confidential, unhurried consultations for adolescent, reproductive, and menopausal women’s health—combining accurate diagnostics with minimal, effective treatment plans.',
      highlights: [
        'PCOS / PCOD & hormonal balance',
        'Menstrual & pelvic pain relief',
        'Fertility & preconception counseling',
        'Preventive cervical & breast screening'
      ]
    },
    surgery: {
      tag: 'Surgical Wing',
      title: 'General & Minimally Invasive Surgery',
      image: 'assets/service-surgery.jpg',
      alt: 'Sterile modern surgical operating theater',
      departmentValue: 'General & Laparoscopic Surgery',
      desc: 'Infection-controlled, modern operating theater equipped for safe C-sections, gynecological laparoscopy, ovarian cyst / fibroid removal, and general surgical procedures.',
      highlights: [
        'Sterile HEPA-clean OT standards',
        'Safe emergency & planned C-sections',
        'Minimally invasive laparoscopic care',
        '24/7 post-operative nursing care'
      ]
    },
    emergency: {
      tag: 'Open 24/7',
      title: '24/7 Emergency Obstetric & Trauma Care',
      image: 'assets/service-emergency.jpg',
      alt: 'Medical team attending beside modern neonatal care warmer',
      departmentValue: '24/7 Emergency / Urgent Care',
      desc: 'Round-the-clock emergency admission desk for active labor at night, sudden pregnancy complications, acute abdominal pain, and stabilized newborn warmer support.',
      highlights: [
        'Zero-delay night & holiday admission',
        'Modern neonatal radiant warmer',
        'On-call obstetric & surgical backup',
        'Direct helpline: 089578 58306'
      ]
    },
    prenatal: {
      tag: 'Diagnostics',
      title: 'Prenatal Checkups & Fetal Monitoring',
      image: 'assets/service-ultrasound.jpg',
      alt: 'Obstetrician performing prenatal ultrasound for expectant mother',
      departmentValue: 'Maternity & Normal Delivery',
      desc: 'Structured trimester-by-trimester antenatal visits tracking maternal vitals, fetal growth, blood sugar/BP screening, and high-risk pregnancy prevention.',
      highlights: [
        'Trimester growth & Doppler tracking',
        'High-risk pregnancy monitoring',
        'Maternal nutrition & iron guidance',
        'Clear report explanation by Dr. Kamlesh'
      ]
    },
    postnatal: {
      tag: 'Mother & Baby',
      title: "Postnatal Recovery & Women's Wellness",
      image: 'assets/service-postnatal.jpg',
      alt: 'Happy mother holding smiling baby during postnatal checkup',
      departmentValue: "Gynecology & Women's Health",
      desc: 'Supportive post-delivery healing visits ensuring smooth physical recovery for mothers, confident breastfeeding guidance, and newborn milestone checks.',
      highlights: [
        'Post-delivery wound & pelvic check',
        'Lactation & newborn feeding support',
        'Postpartum emotional wellness care',
        'Safe contraception & family planning'
      ]
    }
  };

  const serviceModal = document.getElementById('serviceModal');
  const modalImage = document.getElementById('modalImage');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalBookBtn = document.getElementById('modalBookBtn');
  const closeServiceModal = document.getElementById('closeServiceModal');
  let activeModalDept = 'Maternity & Normal Delivery';

  function openServiceModal(serviceId) {
    const item = servicesCatalog[serviceId];
    if (!item) return;

    activeModalDept = item.departmentValue;
    modalImage.src = item.image;
    modalImage.alt = item.alt;
    modalTag.textContent = item.tag;
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.desc;
    modalHighlights.innerHTML = item.highlights
      .map((h) => `<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0F4C5C" stroke-width="2.5" aria-hidden="true"><path d="m9 12 2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg><span>${h}</span></li>`)
      .join('');

    serviceModal.classList.add('open');
    serviceModal.setAttribute('aria-hidden', 'false');
    closeServiceModal.focus();
  }

  function closeModal(modalEl) {
    modalEl.classList.remove('open');
    modalEl.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.service-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      openServiceModal(btn.getAttribute('data-service-id'));
    });
  });

  closeServiceModal.addEventListener('click', () => closeModal(serviceModal));
  serviceModal.addEventListener('click', (e) => {
    if (e.target === serviceModal) closeModal(serviceModal);
  });

  modalBookBtn.addEventListener('click', () => {
    closeModal(serviceModal);
    const deptSelect = document.getElementById('bookDept');
    deptSelect.value = activeModalDept;
    updatePassPreview();
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('bookName').focus(), 450);
  });

  // ------------------------------------------------------------------------
  // 5. Smart Zero-Wait Appointment Booking & Digital Token Generator
  // ------------------------------------------------------------------------
  const bookingForm = document.getElementById('smartBookingForm');
  const bookDept = document.getElementById('bookDept');
  const bookDate = document.getElementById('bookDate');
  const bookName = document.getElementById('bookName');
  const bookPhone = document.getElementById('bookPhone');
  const bookingError = document.getElementById('bookingError');

  const tokenPassCard = document.getElementById('tokenPassCard');
  const tokenStatusText = document.getElementById('tokenStatusText');
  const passTokenId = document.getElementById('passTokenId');
  const passWaitTime = document.getElementById('passWaitTime');
  const passPatientName = document.getElementById('passPatientName');
  const passDept = document.getElementById('passDept');
  const passDateSlot = document.getElementById('passDateSlot');

  // Initialize today's date in date input
  const todayISO = new Date().toISOString().split('T')[0];
  bookDate.value = todayISO;
  bookDate.min = todayISO;

  let currentTokenState = {
    tokenId: 'GKS-2408',
    name: 'Guest Patient',
    phone: '',
    dept: bookDept.value,
    date: todayISO,
    slot: 'Morning OPD (10:00 AM - 1:30 PM)',
    confirmed: false
  };

  function formatDisplayDate(isoStr) {
    if (!isoStr) return 'Today';
    const d = new Date(isoStr + 'T00:00:00');
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function getSelectedSlot() {
    const checked = bookingForm.querySelector('input[name="timeSlot"]:checked');
    return checked ? checked.value : 'Morning OPD (10:00 AM - 1:30 PM)';
  }

  function updatePassPreview() {
    const slotVal = getSelectedSlot();
    const shortSlot = slotVal.split('(')[0].trim();
    const nameVal = bookName.value.trim() || 'Guest Patient';

    passPatientName.textContent = nameVal;
    passDept.textContent = bookDept.value;
    passDateSlot.textContent = `${formatDisplayDate(bookDate.value)} • ${shortSlot}`;
    passWaitTime.textContent = slotVal.includes('Urgent') ? 'Immediate (< 5m)' : '< 10 mins';

    currentTokenState.name = nameVal;
    currentTokenState.dept = bookDept.value;
    currentTokenState.date = bookDate.value;
    currentTokenState.slot = slotVal;
    currentTokenState.phone = bookPhone.value.trim();
  }

  [bookDept, bookDate, bookName, bookPhone].forEach((input) => {
    input.addEventListener('input', updatePassPreview);
    input.addEventListener('change', updatePassPreview);
  });
  bookingForm.querySelectorAll('input[name="timeSlot"]').forEach((radio) => {
    radio.addEventListener('change', updatePassPreview);
  });
  updatePassPreview();

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    bookingError.textContent = '';

    const rawName = bookName.value.trim();
    const digitsPhone = bookPhone.value.replace(/\D/g, '');

    if (rawName.length < 2) {
      bookingError.textContent = currentLang === 'hi'
        ? 'कृपया मरीज का पूरा नाम दर्ज करें।'
        : 'Please enter the patient’s full name.';
      bookName.focus();
      return;
    }

    if (digitsPhone.length < 10) {
      bookingError.textContent = currentLang === 'hi'
        ? 'कृपया मान्य 10-अंकीय मोबाइल/व्हाट्सएप नंबर दर्ज करें।'
        : 'Please enter a valid 10-digit WhatsApp / mobile number.';
      bookPhone.focus();
      return;
    }

    // Generate realistic unique Digital Token ID
    const randomNum = Math.floor(1100 + Math.random() * 8800);
    const newToken = `GKS-${randomNum}`;
    currentTokenState.tokenId = newToken;
    currentTokenState.confirmed = true;

    updatePassPreview();
    passTokenId.textContent = newToken;
    tokenStatusText.textContent = currentLang === 'hi' ? 'टोकन कन्फर्म ✓' : 'Confirmed Pass ✓';

    tokenPassCard.classList.remove('generated');
    void tokenPassCard.offsetWidth; // trigger CSS reflow for pop animation
    tokenPassCard.classList.add('generated');

    showToast(currentLang === 'hi'
      ? `प्रायोरिटी टोकन ${newToken} तैयार है!`
      : `Priority Token ${newToken} confirmed! Ready for reception.`);
  });

  // WhatsApp Confirmation Simulation Modal
  const sendWhatsappBtn = document.getElementById('sendWhatsappBtn');
  const whatsappModal = document.getElementById('whatsappModal');
  const closeWaModal = document.getElementById('closeWaModal');
  const waMessagePreview = document.getElementById('waMessagePreview');
  const waExternalLink = document.getElementById('waExternalLink');
  const copyWaMsgBtn = document.getElementById('copyWaMsgBtn');

  function buildWhatsappText() {
    return [
      '🏥 *Gopal Krishna Surgical & Maternity Clinic*',
      '_(गोपाल कृष्ण सर्जिकल & मैटरनिटी क्लिनिक)_',
      '━━━━━━━━━━━━━━━━━━',
      `🎫 *Priority Token ID:* ${currentTokenState.tokenId}`,
      `👤 *Patient:* ${currentTokenState.name}`,
      `🩺 *Department:* ${currentTokenState.dept}`,
      `👩‍⚕️ *Specialist:* Dr. Kamlesh (Senior OB-GYN)`,
      `📅 *Visit:* ${formatDisplayDate(currentTokenState.date)} — ${currentTokenState.slot}`,
      `⏱️ *Est. Wait:* ${currentTokenState.slot.includes('Urgent') ? 'Immediate Priority' : '< 10 mins'}`,
      '📍 *Address:* 127W-1/63, Juhi Kalan, Saket Nagar, Kanpur 208014 (C8Q5+VR)',
      '📞 *24/7 Helpline:* +91 89578 58306'
    ].join('\n');
  }

  sendWhatsappBtn.addEventListener('click', () => {
    const msg = buildWhatsappText();
    waMessagePreview.textContent = msg;
    waExternalLink.href = `https://wa.me/918957858306?text=${encodeURIComponent(msg)}`;
    whatsappModal.classList.add('open');
    whatsappModal.setAttribute('aria-hidden', 'false');
    closeWaModal.focus();
  });

  closeWaModal.addEventListener('click', () => closeModal(whatsappModal));
  whatsappModal.addEventListener('click', (e) => {
    if (e.target === whatsappModal) closeModal(whatsappModal);
  });

  copyWaMsgBtn.addEventListener('click', () => {
    const text = waMessagePreview.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast('Digital Appointment Pass copied to clipboard!');
      }).catch(() => {
        showToast('Pass ready — select text to copy.');
      });
    } else {
      showToast('Pass ready — select text to copy.');
    }
  });

  // ------------------------------------------------------------------------
  // 6. Verified Patient Stories Filter Tabs
  // ------------------------------------------------------------------------
  const filterTabs = document.querySelectorAll('.filter-tab');
  const reviewCards = document.querySelectorAll('.review-card');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.getAttribute('data-filter');

      filterTabs.forEach((t) => {
        const isCurrent = t === tab;
        t.classList.toggle('active', isCurrent);
        t.setAttribute('aria-selected', String(isCurrent));
      });

      reviewCards.forEach((card) => {
        const matches = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('hidden', !matches);
        if (matches) card.classList.add('visible');
      });
    });
  });

  // ------------------------------------------------------------------------
  // 7. Smooth FAQ Accordion
  // ------------------------------------------------------------------------
  document.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.faq-trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ------------------------------------------------------------------------
  // 8. Toast Helper & Escape Key Accessibility
  // ------------------------------------------------------------------------
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 3400);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (serviceModal.classList.contains('open')) closeModal(serviceModal);
      if (whatsappModal.classList.contains('open')) closeModal(whatsappModal);
      if (mobileDrawer.classList.contains('open')) toggleMobileDrawer(false);
    }
  });
})();
