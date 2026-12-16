(function () {
  "use strict";

  const translations = {
    en: {
      "nav.home": "Home",
      "nav.about": "About",
      "nav.services": "Services",
      "nav.products": "Apps",
      "nav.portfolio": "Clients",
      "nav.contact": "Contact",
      "nav.brand": "Nezam",
      "nav.open": "Open menu",
      "nav.close": "Close menu",
      "nav.theme.dark": "Switch to dark",
      "nav.theme.light": "Switch to light",
      "skip": "Skip to content",

      "hero.kicker": "Odoo studio · Cairo",
      "hero.title1": "Nezam writes Odoo",
      "hero.title2": "modules in Cairo.",
      "hero.lede": "Nezam is a two-person studio. Ayman Gamal and one colleague have built custom Odoo modules since 2022, and publish apps on the Odoo App Store. Nezam — نظام — is the Arabic word for system.",
      "hero.cta.apps": "See the apps",
      "hero.cta.contact": "Write to us",
      "stat.founded.value": "2022",
      "stat.founded.label": "Founded in Cairo",
      "stat.apps.value": "60+",
      "stat.apps.label": "Apps on the Odoo App Store",
      "stat.clients.value": "9",
      "stat.clients.label": "Clients on this site",

      "work.kicker": "How we work",
      "work.title": "Four steps, then the code.",
      "work.lede": "You talk to the people who write the module. There is no account manager in between.",
      "work.1.title": "Listen",
      "work.1.text": "You tell us what is stuck. If you want, we look at the database with you.",
      "work.2.title": "Agree",
      "work.2.text": "We write down what we will build, and what it costs, before we start.",
      "work.3.title": "Build",
      "work.3.text": "You see the module while it is still being written, not only on the last day.",
      "work.4.title": "Hand over",
      "work.4.text": "We install it, walk through it with you, and answer when something is off.",

      "home.services.kicker": "Services",
      "home.services.title": "What you can hire us for.",
      "home.services.lede": "The same list we put at the end of our app pages on the Odoo App Store.",
      "home.services.link": "What each one means",

      "svc.1.title": "Odoo Customization",
      "svc.2.title": "Odoo Implementation",
      "svc.3.title": "Odoo Support",
      "svc.4.title": "Odoo Migration",
      "svc.5.title": "Odoo Training",
      "svc.6.title": "Odoo Integration",
      "svc.7.title": "Odoo Consultancy",
      "svc.8.title": "Odoo Licensing",
      "svc.9.title": "Hire Odoo Developer",
      "svc.1.text": "Modules and changes so Odoo follows the way the company already works.",
      "svc.2.text": "Installing and configuring Odoo, and staying through go-live.",
      "svc.3.text": "Fixes and small changes after the system is in use.",
      "svc.4.text": "Moving an Odoo database to a newer version, or bringing existing data into Odoo.",
      "svc.5.text": "A walkthrough for the people who will use what we built.",
      "svc.6.text": "Connecting Odoo to another system the company already runs.",
      "svc.7.text": "A look at the problem, and a straight answer about what is worth building.",
      "svc.8.text": "Help working out the Odoo edition and the number of users.",
      "svc.9.text": "Hire the studio to write a module, or to work inside your database.",

      "clients.kicker": "Clients",
      "clients.title": "Nine companies.",
      "clients.lede": "Companies the studio has worked with.",
      "clients.note": "Egypt, Iraq, and Saudi Arabia. No other offices.",

      "closer.title": "If you have an Odoo problem, write to us.",
      "closer.lede": "Call, WhatsApp, or email. It reaches us in Cairo.",
      "closer.cta": "Contact",

      "footer.blurb": "Odoo modules, written in Cairo.",
      "footer.visit": "Visit",
      "footer.contact": "Contact",
      "footer.rights": "© {year} Nezam.",
      "footer.github": "Nezam on GitHub",
      "footer.facebook": "Nezam on Facebook",
      "footer.linkedin": "Nezam on LinkedIn",
      "footer.youtube": "Nezam on YouTube",
      "contact.profiles": "Profiles",
      "crumb.label": "Breadcrumb",

      "about.kicker": "About",
      "about.title": "Nezam, an Odoo studio in Cairo.",
      "about.p1": "Nezam (نظام) is the Arabic word for system. We took it as the name because the work is making Odoo fit a real company.",
      "about.p2": "The studio opened in Cairo in 2022. It is two people today: Ayman Gamal, founder and Odoo developer, and one colleague. We plan to grow. We have not grown past that yet.",
      "about.p3": "We are not an Odoo partner. We write custom modules for clients, and we publish our own apps on the Odoo App Store.",
      "about.fact.founded": "Founded",
      "about.fact.founded.v": "2022",
      "about.fact.place": "Place",
      "about.fact.place.v": "Cairo, Egypt",
      "about.fact.people": "People",
      "about.fact.people.v": "2",
      "about.fact.founder": "Founder",
      "about.fact.founder.v": "Ayman Gamal",
      "about.fact.role": "Role",
      "about.fact.role.v": "Odoo developer",
      "about.fact.apps": "Apps",
      "about.fact.apps.v": "60+ on the Odoo App Store",
      "about.link": "How a job runs",

      "services.kicker": "Services",
      "services.title": "Odoo services from Nezam.",
      "services.lede": "Taken from the services block at the end of our module descriptions on the Odoo App Store. A few older apps print a shorter block. This is the full set.",
      "services.cta": "Ask about a job",

      "products.kicker": "Apps",
      "products.title": "Nezam apps for Odoo.",
      "products.lede": "Every module we currently publish there. Prices are USD, as shown on the store on 16 December 2026.",
      "products.search": "Search apps",
      "products.filter.all": "All",
      "products.filter.free": "Free",
      "products.filter.paid": "Paid",
      "products.free": "Free",
      "products.view": "Odoo Apps",
      "products.empty": "Nothing matches.",
      "products.showing": "Showing {n}",
      "products.store": "Open the store listing",

      "portfolio.kicker": "Clients",
      "portfolio.title": "Odoo clients of Nezam.",
      "portfolio.lede": "The logos and the places are the ones we work with. We are not writing case studies on top of them.",
      "portfolio.filter.all": "All",
      "portfolio.filter.food": "Food",
      "portfolio.filter.retail": "Retail",
      "portfolio.filter.manufacturing": "Manufacturing",
      "portfolio.filter.services": "Services",
      "place.eg": "Egypt",
      "place.iq": "Iraq",
      "place.sa": "Saudi Arabia",
      "client.1": "Al Modlal",
      "client.2": "Cheeks",
      "client.3": "Alpha Gym",
      "client.4": "Abdala Store",
      "client.5": "Alsidra",
      "client.6": "Sedal",
      "client.7": "Laportes Doors",
      "client.8": "WBM Doors",
      "client.9": "Crystal Line",

      "contact.kicker": "Contact",
      "contact.title": "Contact Nezam about Odoo.",
      "contact.lede": "The form does not send anything by itself. It opens WhatsApp or your email app with the message filled in.",
      "contact.email": "Email",
      "contact.phone": "Phone",
      "contact.whatsapp": "WhatsApp",
      "contact.place": "Place",
      "contact.place.v": "Cairo, Egypt",
      "contact.form.name": "Name",
      "contact.form.email": "Email",
      "contact.form.phone": "Phone",
      "contact.form.service": "Service",
      "contact.form.service.placeholder": "Choose",
      "contact.form.unsure": "Not sure yet",
      "contact.form.message": "Message",
      "contact.form.whatsapp": "Open WhatsApp",
      "contact.form.emailbtn": "Open email",
      "contact.opened.whatsapp": "WhatsApp is open with your message. It is not delivered until you press send there.",
      "contact.opened.email": "Your email app should open with this message. It is not delivered until you send it.",
      "contact.blocked": "The browser blocked the new tab. Use the link below.",
      "contact.blocked.link": "Open WhatsApp",
      "contact.subject": "Message from the Nezam website"
    },

    ar: {
      "nav.home": "الرئيسية",
      "nav.about": "عن المكتب",
      "nav.services": "الخدمات",
      "nav.products": "التطبيقات",
      "nav.portfolio": "العملاء",
      "nav.contact": "تواصل",
      "nav.brand": "نظام",
      "nav.open": "فتح القائمة",
      "nav.close": "إغلاق القائمة",
      "nav.theme.dark": "التبديل إلى الداكن",
      "nav.theme.light": "التبديل إلى الفاتح",
      "skip": "تجاوز إلى المحتوى",

      "hero.kicker": "مكتب أودو · القاهرة",
      "hero.title1": "نظام Nezam",
      "hero.title2": "يكتب وحدات Odoo في القاهرة.",
      "hero.lede": "المكتب من شخصين. أيمن جمال وزميل واحد يبنيان وحدات أودو حسب الطلب منذ 2022، وينشران تطبيقات على متجر تطبيقات أودو. اسمنا «نظام».",
      "hero.cta.apps": "التطبيقات",
      "hero.cta.contact": "راسلنا",
      "stat.founded.value": "2022",
      "stat.founded.label": "التأسيس في القاهرة",
      "stat.apps.value": "+60",
      "stat.apps.label": "تطبيقًا على متجر أودو",
      "stat.clients.value": "9",
      "stat.clients.label": "عملاء في هذا الموقع",

      "work.kicker": "كيف نعمل",
      "work.title": "أربع خطوات، ثم الكود.",
      "work.lede": "تتكلم مع من يكتب الوحدة. لا يوجد مدير حساب في الوسط.",
      "work.1.title": "نسمع",
      "work.1.text": "تقول لنا أين تقف المشكلة. وإذا رغبت، نطّلع على قاعدة البيانات معك.",
      "work.2.title": "نتفق",
      "work.2.text": "نكتب ما سنبنيه وتكلفته قبل أن نبدأ.",
      "work.3.title": "نبني",
      "work.3.text": "ترى الوحدة وهي تُكتب، لا في آخر يوم فقط.",
      "work.4.title": "نسلّم",
      "work.4.text": "نثبّتها، نشرحها معك، ونرد إذا ظهر شيء غير مضبوط.",

      "home.services.kicker": "الخدمات",
      "home.services.title": "ما يمكن أن تستأجرنا له.",
      "home.services.lede": "نفس القائمة التي نضعها في آخر صفحات تطبيقاتنا على متجر أودو.",
      "home.services.link": "ماذا تعني كل خدمة",

      "svc.1.title": "تخصيص أودو",
      "svc.2.title": "تنفيذ أودو",
      "svc.3.title": "دعم أودو",
      "svc.4.title": "ترحيل أودو",
      "svc.5.title": "تدريب أودو",
      "svc.6.title": "ربط أودو",
      "svc.7.title": "استشارات أودو",
      "svc.8.title": "تراخيص أودو",
      "svc.9.title": "استئجار مطور أودو",
      "svc.1.text": "وحدات وتعديلات حتى يعمل أودو بالطريقة التي تعمل بها الشركة.",
      "svc.2.text": "تثبيت أودو وضبطه، والبقاء حتى يبدأ الناس باستخدامه.",
      "svc.3.text": "إصلاح الأعطال والتعديلات الصغيرة بعد تشغيل النظام.",
      "svc.4.text": "نقل قاعدة بيانات أودو إلى إصدار أحدث، أو إدخال بيانات موجودة إلى أودو.",
      "svc.5.text": "شرح عملي لمن سيستخدمون ما بنيناه.",
      "svc.6.text": "وصل أودو بنظام آخر تعمل به الشركة.",
      "svc.7.text": "ننظر في المشكلة ونقول بصراحة ما يستحق أن يُبنى.",
      "svc.8.text": "المساعدة في تحديد إصدار أودو وعدد المستخدمين.",
      "svc.9.text": "يمكن استئجار المكتب لكتابة وحدة، أو للعمل داخل قاعدة البيانات.",

      "clients.kicker": "العملاء",
      "clients.title": "تسع شركات.",
      "clients.lede": "شركات عمل معها المكتب.",
      "clients.note": "مصر والعراق والسعودية. لا مكاتب أخرى.",

      "closer.title": "إذا عندك مشكلة في أودو، راسلنا.",
      "closer.lede": "اتصل، أو واتساب، أو بريد. تصلنا في القاهرة.",
      "closer.cta": "تواصل",

      "footer.blurb": "وحدات أودو تُكتب في القاهرة.",
      "footer.visit": "الصفحات",
      "footer.contact": "التواصل",
      "footer.rights": "© {year} نظام.",
      "footer.github": "نظام Nezam على GitHub",
      "footer.facebook": "نظام Nezam على فيسبوك",
      "footer.linkedin": "نظام Nezam على LinkedIn",
      "footer.youtube": "نظام Nezam على YouTube",
      "contact.profiles": "الحسابات",
      "crumb.label": "مسار الصفحة",

      "about.kicker": "عن المكتب",
      "about.title": "نظام Nezam، مكتب Odoo في القاهرة.",
      "about.p1": "Nezam وبالعربية «نظام»، وهي الكلمة التي تصف الشغل: جعل أودو يناسب شركة حقيقية.",
      "about.p2": "افتُتح المكتب في القاهرة سنة 2022. الفريق اليوم شخصان: أيمن جمال، المؤسس ومطور أودو، وزميل واحد. ننوي أن نكبر، ولم نتجاوز هذا العدد بعد.",
      "about.p3": "لسنا شركاء لـ Odoo. نكتب وحدات خاصة للعملاء، وننشر تطبيقاتنا على متجر تطبيقات أودو.",
      "about.fact.founded": "التأسيس",
      "about.fact.founded.v": "2022",
      "about.fact.place": "المكان",
      "about.fact.place.v": "القاهرة، مصر",
      "about.fact.people": "الفريق",
      "about.fact.people.v": "2",
      "about.fact.founder": "المؤسس",
      "about.fact.founder.v": "أيمن جمال",
      "about.fact.role": "الدور",
      "about.fact.role.v": "مطور أودو",
      "about.fact.apps": "التطبيقات",
      "about.fact.apps.v": "+60 على متجر تطبيقات أودو",
      "about.link": "كيف يسير العمل",

      "services.kicker": "الخدمات",
      "services.title": "خدمات Odoo من نظام Nezam.",
      "services.lede": "مأخوذة من خانة الخدمات في آخر وصف وحداتنا على متجر تطبيقات أودو. بعض التطبيقات الأقدم تعرض قائمة أقصر. هذه هي القائمة الكاملة.",
      "services.cta": "اسأل عن عمل",

      "products.kicker": "التطبيقات",
      "products.title": "تطبيقات نظام Nezam لـ Odoo.",
      "products.lede": "كل الوحدات التي ننشرها هناك الآن. الأسعار بالدولار الأمريكي كما ظهرت على المتجر في 16 ديسمبر 2026.",
      "products.search": "ابحث في التطبيقات",
      "products.filter.all": "الكل",
      "products.filter.free": "مجاني",
      "products.filter.paid": "مدفوع",
      "products.free": "مجاني",
      "products.view": "متجر أودو",
      "products.empty": "لا توجد نتيجة.",
      "products.showing": "المعروض {n}",
      "products.store": "فتح القائمة على المتجر",

      "portfolio.kicker": "العملاء",
      "portfolio.title": "عملاء Odoo لدى نظام Nezam.",
      "portfolio.lede": "الشعارات والأماكن للشركات التي نعمل معها. لا نكتب فوقها دراسات حالة.",
      "portfolio.filter.all": "الكل",
      "portfolio.filter.food": "أغذية",
      "portfolio.filter.retail": "تجزئة",
      "portfolio.filter.manufacturing": "تصنيع",
      "portfolio.filter.services": "خدمات",
      "place.eg": "مصر",
      "place.iq": "العراق",
      "place.sa": "السعودية",
      "client.1": "المدلل",
      "client.2": "Cheeks",
      "client.3": "Alpha Gym",
      "client.4": "Abdala Store",
      "client.5": "Alsidra",
      "client.6": "Sedal",
      "client.7": "Laportes Doors",
      "client.8": "WBM Doors",
      "client.9": "Crystal Line",

      "contact.kicker": "تواصل",
      "contact.title": "تواصل مع نظام Nezam بخصوص Odoo.",
      "contact.lede": "النموذج لا يرسل شيئًا من نفسه. يفتح واتساب أو برنامج البريد والنص مكتوب جاهزًا.",
      "contact.email": "البريد",
      "contact.phone": "الهاتف",
      "contact.whatsapp": "واتساب",
      "contact.place": "المكان",
      "contact.place.v": "القاهرة، مصر",
      "contact.form.name": "الاسم",
      "contact.form.email": "البريد",
      "contact.form.phone": "الهاتف",
      "contact.form.service": "الخدمة",
      "contact.form.service.placeholder": "اختر",
      "contact.form.unsure": "لم أحدد بعد",
      "contact.form.message": "الرسالة",
      "contact.form.whatsapp": "افتح واتساب",
      "contact.form.emailbtn": "افتح البريد",
      "contact.opened.whatsapp": "واتساب مفتوح ورسالتك مكتوبة فيه. لن تصلنا قبل أن تضغط إرسال هناك.",
      "contact.opened.email": "يفترض أن يفتح برنامج البريد بهذه الرسالة. لن تصلنا قبل أن ترسلها.",
      "contact.blocked": "المتصفح منع فتح اللسان. استخدم الرابط أدناه.",
      "contact.blocked.link": "فتح واتساب",
      "contact.subject": "رسالة من موقع نظام"
    }
  };

  function getLang() {
    return document.documentElement.lang === "ar" ? "ar" : "en";
  }

  function t(key, lang) {
    const pack = translations[lang || getLang()] || translations.en;
    const year = String(new Date().getFullYear());
    const value = pack[key];
    if (value === undefined) return translations.en[key] || "";
    return value.replaceAll("{year}", year);
  }

  function applyTranslations(lang) {
    const year = String(new Date().getFullYear());
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const pack = translations[lang] || translations.en;
      if (pack[key] === undefined) return;
      el.textContent = pack[key].replaceAll("{year}", year);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const value = t(key, lang);
      if (value) el.setAttribute("placeholder", value);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      const value = t(key, lang);
      if (value) el.setAttribute("aria-label", value);
    });
    const titleEl = document.querySelector("[data-i18n-title]");
    if (titleEl) {
      document.title = titleEl.getAttribute("data-i18n-title-" + lang)
        || titleEl.getAttribute("data-i18n-title-en")
        || "Nezam";
    }
  }

  function updateLangToggle(lang) {
    document.querySelectorAll(".lang-toggle").forEach((btn) => {
      btn.textContent = lang === "en" ? "عربي" : "EN";
      btn.setAttribute("aria-label", lang === "en" ? "العربية" : "English");
    });
  }

  function setLang(lang) {
    localStorage.setItem("nezam-lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    applyTranslations(lang);
    updateLangToggle(lang);
    if (typeof window.renderProducts === "function") window.renderProducts();
    if (window.NezamMotion && typeof window.NezamMotion.refresh === "function") {
      window.NezamMotion.refresh({ replayIntro: true });
    }
    if (window.NezamUI && typeof window.NezamUI.syncChrome === "function") {
      window.NezamUI.syncChrome();
    }
  }

  function toggleLang() {
    setLang(getLang() === "en" ? "ar" : "en");
  }

  window.NezamI18n = { getLang, t };
})();
