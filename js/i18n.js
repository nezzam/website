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

      "hero.kicker": "One system",
      "hero.brand": "Nezam",
      "hero.line": "Every moving part of your business, running as one system.",
      "hero.sub": "End-to-end Odoo apps, customization, implementation, and support.",
      "hero.cta.apps": "See the apps",
      "hero.cta.contact": "Talk to us",
      "story.1.kicker": "The gears",
      "story.1.title": "Automation",
      "story.1.text": "Customization and implementation, so the daily work moves together.",
      "story.2.kicker": "The chef's hat",
      "story.2.title": "Restaurants and the counter",
      "story.2.text": "Point of Sale for kitchens, tables, and shops. Real modules on the Odoo App Store.",
      "story.3.kicker": "The server",
      "story.3.title": "The system stays up",
      "story.3.text": "Migration to a current Odoo version, and support once people are using it.",
      "story.4.kicker": "The circuits",
      "story.4.title": "Connected to the rest",
      "story.4.text": "Integrations and consultancy, so Odoo talks to the tools you already run.",
      "story.5.kicker": "The factory",
      "story.5.title": "Stock, production, the whole ERP",
      "story.5.text": "Manufacturing and inventory modules, plus more than 60 apps on the Odoo App Store.",
      "stat.apps.value": "60+",
      "stat.apps.label": "Apps on the Odoo App Store",
      "stat.clients.value": "9",
      "stat.clients.label": "Companies we work with",

      "work.kicker": "How a project runs",
      "work.title": "From the first call to go-live.",
      "work.lede": "You deal with the people who build the system.",
      "work.1.title": "Understand",
      "work.1.text": "We learn how the company works, and where Odoo should fit.",
      "work.2.title": "Agree",
      "work.2.text": "Scope and price are written down before the build starts.",
      "work.3.title": "Build",
      "work.3.text": "You see the work while it is being made, not only at the end.",
      "work.4.title": "Go live",
      "work.4.text": "We install it, train the people who will use it, and stay available.",

      "home.services.kicker": "Services",
      "home.services.title": "Everything your company needs from Odoo.",
      "home.services.lede": "The same services named on our Odoo App Store pages.",
      "home.services.link": "See the services",

      "apps.kicker": "Apps",
      "apps.title": "Ready on the Odoo App Store.",
      "apps.lede": "A few of the modules we publish. The full list is on the apps page.",
      "apps.all": "See all",
      "apps.prev": "Previous app",
      "apps.next": "Next app",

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
      "clients.title": "Companies we work with.",
      "clients.lede": "Nine companies, in Egypt, Iraq, and Saudi Arabia.",
      "clients.note": "Egypt, Iraq, and Saudi Arabia.",

      "closer.title": "Tell us what your company needs from Odoo.",
      "closer.lede": "Call, WhatsApp, or email. We are in Cairo.",
      "closer.cta": "Contact Nezam",

      "footer.blurb": "Odoo solutions for your company. Ready-made apps, customization, implementation, and support.",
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
      "about.title": "Nezam builds Odoo for your company.",
      "about.p1": "Nezam is the Arabic word for system. We named the company that because our goal was never one program: it was that anyone's work has a system that serves it and makes it easier.",
      "about.p2": "We are Ayman & Diap. Neighbours, friends, schoolmates, then the same university, then the same company after graduation, and in 2022 we started Nezam together. Not a partnership on paper only: we consider each other brothers, and everything here is shared.",
      "about.p3": "We are still at the beginning, which is why everything passes through our own hands. We built the first module we published together, and neither of us counts who did what. Every implementation goes through both of us so we are sure it comes out the way we want it: the shape, the efficiency, the quality.",
      "about.p4": "The hardest part at the start was that there was no track record to say who we are or what Nezam is, so companies hesitated. All we needed was for them to try us, so they could judge us properly. The ones who tried know.",
      "about.p5": "More than sixty modules on the Odoo App Store, and we are not an Odoo partner. What we have is work we built ourselves and systems companies use every day. We want Nezam to grow, and we want to build a system for any kind of work: Odoo, a local system, a mobile app, a website, or all of them connected.",
      "about.p6": "If you are reading this while choosing a system for your company, write to us. We will tell you what is worth building, and what is not.",
      "about.fact.founded": "Founded",
      "about.fact.founded.v": "2022",
      "about.fact.place": "Place",
      "about.fact.place.v": "Cairo, Egypt",
      "about.fact.people": "People",
      "about.fact.people.v": "2",
      "about.fact.founders": "Founders",
      "about.fact.founders.v": "Ayman",
      "about.fact.founders.v2": "Diap",
      "about.fact.founders.e1": "Ayman & Diap",
      "about.fact.founders.e2": "Diap & Ayman",
      "about.fact.work": "Work",
      "about.fact.work.v": "Odoo development and custom apps",
      "about.fact.apps": "Apps",
      "about.fact.apps.v": "60+ on the Odoo App Store",
      "about.link": "The story of the mark",
      "storyveil.label": "The story of the mark",
      "storyveil.scroll": "Scroll",
      "storyveil.prev": "Previous step",
      "storyveil.next": "Next step",
      "storyveil.note.1": "We shape Odoo around the way you already work, so the day runs on one system instead of a folder of spreadsheets.",
      "storyveil.note.2": "The counter keeps selling when the internet drops, prints the receipt you want, and shows the same table on every screen.",
      "storyveil.note.3": "We move you to a current version without losing what is in it, then stay close while your team gets used to it.",
      "storyveil.note.4": "Your shop, your books and your warehouse keep talking to each other, so an order in one place shows up everywhere by itself.",
      "storyveil.note.5": "Stock counts, production orders and a warehouse screen your team can run from a tablet on the floor.",
      "storyveil.close": "Close the story",
      "storyveil.back": "Back to About",

      "services.kicker": "Services",
      "services.title": "Odoo services from Nezam.",
      "services.lede": "Customization, implementation, support, migration, training, integration, consultancy, licensing, and hiring a developer. This is the full set named on our Odoo App Store pages.",
      "services.cta": "Ask about a job",

      "products.kicker": "Apps",
      "products.title": "Nezam apps for Odoo.",
      "products.lede": "Every module we currently publish on the Odoo App Store. Prices are USD, as shown on the store on 16 December 2026.",
      "products.search": "Search apps by name...",
      "products.clear": "Clear search",
      "products.prev": "Previous",
      "products.next": "Next",
      "products.filter.all": "All",
      "products.filter.free": "Free",
      "products.filter.paid": "Paid",
      "products.free": "Free",
      "products.view": "Odoo Apps",
      "products.empty": "Nothing matches.",
      "products.showing": "Showing {from}–{to} of {total}",
      "products.store": "Open the store listing",

      "portfolio.kicker": "Clients",
      "portfolio.title": "Companies running Odoo with Nezam.",
      "portfolio.lede": "Nine clients. The logos are theirs. We are not dressing them up as case studies.",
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
      "contact.title": "Talk to Nezam about Odoo.",
      "contact.lede": "The form does not send the message by itself. It opens WhatsApp or your email app with the text filled in.",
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
      "nav.about": "من نحن",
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

      "hero.kicker": "نظام واحد",
      "hero.brand": "نظام",
      "hero.line": "كل قطعة في شركتك، بتتحرك كنظام واحد.",
      "hero.sub": "حلول وتطبيقات \u2066Odoo\u2069 متكاملة: من المطاعم والمصانع للسيرفرات والربط الإلكتروني.",
      "hero.cta.apps": "شاهد التطبيقات",
      "hero.cta.contact": "كلّمنا",
      "story.1.kicker": "التروس",
      "story.1.title": "الأتمتة",
      "story.1.text": "تخصيص وتنفيذ، حتى يتحرك الشغل اليومي كنظام واحد.",
      "story.2.kicker": "قبعة الشيف",
      "story.2.title": "المطاعم ونقطة البيع",
      "story.2.text": "نقاط البيع للمطبخ والطاولات والمتاجر. وحدات حقيقية على متجر \u2066Odoo\u2069.",
      "story.3.kicker": "السيرفر",
      "story.3.title": "النظام يفضل شغال",
      "story.3.text": "ترحيل إلى إصدار أحدث من \u2066Odoo\u2069، ودعم بعد ما يبدأ الناس يستخدمونه.",
      "story.4.kicker": "الوصلات",
      "story.4.title": "مربوط بباقي الأدوات",
      "story.4.text": "ربط واستشارات، حتى يتكلم \u2066Odoo\u2069 مع الأنظمة اللي عندكم.",
      "story.5.kicker": "المصنع",
      "story.5.title": "المخزون والإنتاج والنظام كامل",
      "story.5.text": "وحدات التصنيع والمخازن، وأكثر من 60 تطبيقًا على متجر \u2066Odoo\u2069.",
      "stat.apps.value": "+60",
      "stat.apps.label": "تطبيقًا على متجر Odoo",
      "stat.clients.value": "9",
      "stat.clients.label": "شركات نعمل معها",

      "work.kicker": "كيف يسير المشروع",
      "work.title": "من أول اتصال حتى التشغيل.",
      "work.lede": "تتعامل مع من يبني النظام.",
      "work.1.title": "نفهم",
      "work.1.text": "نعرف كيف تعمل الشركة، وأين يجب أن يدخل Odoo.",
      "work.2.title": "نتفق",
      "work.2.text": "النطاق والسعر مكتوبان قبل أن يبدأ البناء.",
      "work.3.title": "نبني",
      "work.3.text": "ترى الشغل وهو يُصنع، لا في آخر يوم فقط.",
      "work.4.title": "نشغّل",
      "work.4.text": "نثبّت النظام، ندرّب من سيستخدمه، ونبقى متاحين.",

      "home.services.kicker": "الخدمات",
      "home.services.title": "كل ما تحتاجه شركتك من Odoo.",
      "home.services.lede": "نفس الخدمات المذكورة في صفحاتنا على متجر Odoo.",
      "home.services.link": "كل الخدمات",

      "apps.kicker": "التطبيقات",
      "apps.title": "جاهزة على متجر Odoo.",
      "apps.lede": "بعض الوحدات التي ننشرها. القائمة الكاملة في صفحة التطبيقات.",
      "apps.all": "عرض الكل",
      "apps.prev": "التطبيق السابق",
      "apps.next": "التطبيق التالي",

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
      "clients.title": "شركات نعمل معها.",
      "clients.lede": "تسع شركات في مصر والعراق والسعودية.",
      "clients.note": "مصر والعراق والسعودية. لا مكاتب أخرى.",

      "closer.title": "قل لنا ماذا تحتاج شركتك من Odoo.",
      "closer.lede": "اتصل، أو واتساب، أو بريد. نحن في القاهرة.",
      "closer.cta": "تواصل مع نظام",

      "footer.blurb": "حلول Odoo لشركتك. تطبيقات جاهزة، تخصيص، تنفيذ، ودعم.",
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
      "about.title": "نظام يبني Odoo لشركتك.",
      "about.p1": "«نظام» كلمة عربية معناها system. سمّينا الشركة كده لأن هدفنا مش برنامج واحد، لكن إن شغل أي حد يبقى له نظام يخدمه ويسهّل عليه.",
      "about.p2": "إحنا أيمن و دياب. جيران وأصحاب وزملاء مدرسة وكُلية وجامعة واحدة، وبعد الجامعة اشتغلنا مع بعض في شركة واحدة، وفي 2022 بدأنا نظام مع بعض. مش شراكة ورق بس، إحنا اعتبرنا بعض إخوات، وكل حاجة فيها شراكة كاملة.",
      "about.p3": "لسه في البداية، وعشان كده كل حاجة بأيدينا. أول موديول نزلناه على المتجر عملناه سوا، ومحدش فينا بيحسب مين عمل إيه. كل تنفيذ بيعدّي على إيدينا الاتنين عشان نتطمن إنه طالع بالشكل والكفاءة والجودة اللي بنرضاها.",
      "about.p4": "أصعب حاجة في البداية إن مفيش سابقة تحكي إحنا مين ونظام إيه، فالشركات كانت بتقلق. كل اللي كنا محتاجينه إنها تجرّب، عشان تحكم علينا صح. اللي جرّب عرف.",
      "about.p5": "فوق الستين موديول على متجر أودو، ولسنا شركاء لـ Odoo. اللي عندنا شغل بنيناه بإيدينا وأنظمة شركات بتستخدمها كل يوم. وهدفنا إن نظام يكبر، وإننا نعمل نظام لأي شغل: أودو، نظام محلي، تطبيق موبايل، موقع، أو ربطهم كلهم.",
      "about.p6": "لو بتقرأ ده وإنت بتختار نظام لشركتك، اكتب لنا. هنقولك اللي يستحق يتبني واللي مايستحقش.",
      "about.fact.founded": "التأسيس",
      "about.fact.founded.v": "2022",
      "about.fact.place": "المكان",
      "about.fact.place.v": "القاهرة، مصر",
      "about.fact.people": "الفريق",
      "about.fact.people.v": "2",
      "about.fact.founders": "المؤسسان",
      "about.fact.founders.v": "أيمن",
      "about.fact.founders.v2": "دياب",
      "about.fact.founders.e1": "أيمن و دياب",
      "about.fact.founders.e2": "دياب و أيمن",
      "about.fact.work": "الشغل",
      "about.fact.work.v": "تطوير Odoo وتنفيذه وتطبيقات مخصصة",
      "about.fact.apps": "التطبيقات",
      "about.fact.apps.v": "+60 على متجر تطبيقات أودو",
      "about.link": "قصة الشعار",
      "storyveil.label": "قصة الشعار",
      "storyveil.scroll": "مرّر",
      "storyveil.prev": "الخطوة السابقة",
      "storyveil.next": "الخطوة التالية",
      "storyveil.note.1": "نظبط ⁦Odoo⁩ على طريقة شغلكم الحالية، فيمشي اليوم على نظام واحد بدل ملفات متفرقة.",
      "storyveil.note.2": "الكاشير يفضل يبيع لو النت قطع، ويطبع الإيصال اللي إنتو عايزينه، ويعرض نفس الطاولة على كل شاشة.",
      "storyveil.note.3": "ننقلكم لإصدار أحدث من غير ما يضيع اللي جواه، ونفضل جانبكم لحد ما الفريق يتعوّد عليه.",
      "storyveil.note.4": "المتجر والحسابات والمخزن يفضلوا متكلمين مع بعض، فالطلب اللي في مكان يظهر في الباقي لوحده.",
      "storyveil.note.5": "جرد المخزون وأوامر الإنتاج وشاشة مخزن يقدر الفريق يشغلها من تابلت على أرض المصنع.",
      "storyveil.close": "إغلاق القصة",
      "storyveil.back": "رجوع إلى صفحة عن نظام",

      "services.kicker": "الخدمات",
      "services.title": "خدمات Odoo من نظام Nezam.",
      "services.lede": "تخصيص، تنفيذ، دعم، ترحيل، تدريب، ربط، استشارات، تراخيص، واستئجار مطور. هذه القائمة الكاملة المذكورة في صفحاتنا على متجر Odoo.",
      "services.cta": "اسأل عن عمل",

      "products.kicker": "التطبيقات",
      "products.title": "تطبيقات نظام Nezam لـ Odoo.",
      "products.lede": "كل الوحدات التي ننشرها الآن على متجر Odoo. الأسعار بالدولار كما ظهرت على المتجر في 16 ديسمبر 2026.",
      "products.search": "ابحث باسم التطبيق...",
      "products.clear": "مسح البحث",
      "products.prev": "السابق",
      "products.next": "التالي",
      "products.filter.all": "الكل",
      "products.filter.free": "مجاني",
      "products.filter.paid": "مدفوع",
      "products.free": "مجاني",
      "products.view": "متجر أودو",
      "products.empty": "لا توجد نتيجة.",
      "products.showing": "عرض {from}–{to} من {total}",
      "products.store": "فتح القائمة على المتجر",

      "portfolio.kicker": "العملاء",
      "portfolio.title": "شركات تشغّل Odoo مع نظام.",
      "portfolio.lede": "تسعة عملاء. الشعارات شعاراتهم، بلا دراسات حالة مصطنعة.",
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
      "contact.title": "كلّم نظام بخصوص Odoo.",
      "contact.lede": "النموذج لا يرسل الرسالة بنفسه. يفتح واتساب أو البريد والنص مكتوب جاهزًا.",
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

  function pathLang() {
    return /\/ar(\/|$)/.test(location.pathname) ? "ar" : "en";
  }

  function lockLang() {
    var lang = pathLang();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    applyTranslations(lang);
    updateLangToggle(lang);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", lockLang);
  else lockLang();

  window.NezamI18n = { getLang, t };
})();
