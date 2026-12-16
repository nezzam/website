import fs from "fs";
import path from "path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const HOST = "https://www.nezam.co";
const FONT = "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Source+Sans+3:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap";
const STORE = "https://apps.odoo.com/apps/browse?repo_maintainer_id=814290";
const SAME_AS = [
  "https://www.linkedin.com/company/nezam-systems-solutions/",
  "https://youtube.com/@nezam-co",
  "https://www.facebook.com/share/19yTz2NutZ/",
  "https://github.com/nezzam",
  STORE
];

const PAGES = [
  {
    file: "index.html",
    crumb: null,
    enPath: HOST + "/",
    arPath: HOST + "/ar/",
    enToggle: "ar/index.html",
    arToggle: "../index.html",
    en: {
      title: "Nezam | Odoo Development & Custom Odoo Apps — Cairo",
      description: "Nezam is an Odoo development studio in Cairo, founded in 2022. Ayman Gamal and one colleague build custom Odoo modules and publish 60+ apps on the Odoo App Store."
    },
    ar: {
      title: "نظام Nezam | تطوير Odoo وتطبيقات مخصصة — القاهرة",
      description: "نظام Nezam مكتب تطوير Odoo في القاهرة، تأسس سنة 2022. أيمن جمال وزميل واحد يبنيان وحدات Odoo حسب الطلب، وينشران أكثر من 60 تطبيقًا على متجر تطبيقات Odoo."
    }
  },
  {
    file: "about.html",
    crumb: "nav.about",
    enPath: HOST + "/about.html",
    arPath: HOST + "/ar/about.html",
    enToggle: "ar/about.html",
    arToggle: "../about.html",
    en: {
      title: "About Nezam | Odoo Studio in Cairo",
      description: "About Nezam: a two-person Odoo studio in Cairo, founded in 2022 by Ayman Gamal. Nezam is not an Odoo partner. Custom Odoo modules and apps on the Odoo App Store."
    },
    ar: {
      title: "عن نظام Nezam | مكتب تطوير Odoo في القاهرة",
      description: "عن نظام Nezam: مكتب Odoo من شخصين في القاهرة، تأسس سنة 2022، مؤسسه أيمن جمال. لسنا شركاء لـ Odoo. وحدات مخصصة وتطبيقات على متجر تطبيقات Odoo."
    }
  },
  {
    file: "services.html",
    crumb: "nav.services",
    enPath: HOST + "/services.html",
    arPath: HOST + "/ar/services.html",
    enToggle: "ar/services.html",
    arToggle: "../services.html",
    en: {
      title: "Nezam Odoo Services | Customization, Implementation, Support",
      description: "Odoo services from Nezam in Cairo: customization, implementation, support, migration, training, integration, consultancy, licensing, and hiring an Odoo developer."
    },
    ar: {
      title: "خدمات Odoo من نظام Nezam | تخصيص وتنفيذ ودعم",
      description: "خدمات Odoo من نظام Nezam في القاهرة: تخصيص، تنفيذ، دعم، ترحيل، تدريب، ربط، استشارات، تراخيص، واستئجار مطور Odoo."
    }
  },
  {
    file: "products.html",
    crumb: "nav.products",
    enPath: HOST + "/products.html",
    arPath: HOST + "/ar/products.html",
    enToggle: "ar/products.html",
    arToggle: "../products.html",
    en: {
      title: "Nezam Odoo Apps | Modules on the Odoo App Store",
      description: "Nezam Odoo apps on the Odoo App Store. Custom modules for Odoo, with USD prices and versions as listed on the store on 16 December 2026."
    },
    ar: {
      title: "تطبيقات نظام Nezam | وحدات على متجر Odoo",
      description: "تطبيقات نظام Nezam على متجر تطبيقات Odoo. وحدات مخصصة، بأسعار بالدولار وإصدارات كما ظهرت على المتجر في 16 ديسمبر 2026."
    }
  },
  {
    file: "portfolio.html",
    crumb: "nav.portfolio",
    enPath: HOST + "/portfolio.html",
    arPath: HOST + "/ar/portfolio.html",
    enToggle: "ar/portfolio.html",
    arToggle: "../portfolio.html",
    en: {
      title: "Nezam Clients | Odoo Work in Egypt, Iraq and Saudi Arabia",
      description: "Nine clients of Nezam, the Cairo Odoo studio, in Egypt, Iraq, and Saudi Arabia."
    },
    ar: {
      title: "عملاء نظام Nezam | أعمال Odoo في مصر والعراق والسعودية",
      description: "تسعة عملاء لنظام Nezam، مكتب Odoo في القاهرة، في مصر والعراق والسعودية."
    }
  },
  {
    file: "contact.html",
    crumb: "nav.contact",
    enPath: HOST + "/contact.html",
    arPath: HOST + "/ar/contact.html",
    enToggle: "ar/contact.html",
    arToggle: "../contact.html",
    en: {
      title: "Contact Nezam | Odoo Development in Cairo",
      description: "Contact Nezam in Cairo about Odoo work. Email info@nezam.co, phone and WhatsApp +20 155 093 5225. The form opens WhatsApp or email; it does not send by itself."
    },
    ar: {
      title: "تواصل مع نظام Nezam | تطوير Odoo في القاهرة",
      description: "تواصل مع نظام Nezam في القاهرة بخصوص Odoo. البريد info@nezam.co، والهاتف وواتساب +20 155 093 5225. النموذج يفتح واتساب أو البريد ولا يرسل من نفسه."
    }
  }
];

function readTranslations() {
  const src = fs.readFileSync(path.join(root, "js/i18n.js"), "utf8");
  const start = src.indexOf("const translations = ");
  const end = src.indexOf("\n  function getLang");
  const code = src.slice(start + "const translations = ".length, end).trim().replace(/;$/, "");
  return (0, eval)("(" + code + ")");
}

function readProducts() {
  return JSON.parse(fs.readFileSync(path.join(root, "tools/apps.json"), "utf8"));
}

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function applyPack(html, pack) {
  html = html.replace(/(<[^>]*\sdata-i18n="([^"]+)"[^>]*>)([^<]*)/g, (full, open, key) => {
    if (!Object.prototype.hasOwnProperty.call(pack, key)) return full;
    return open + pack[key].replaceAll("{year}", "2026");
  });
  html = html.replace(/<input\b[^>]*>/g, (tag) => {
    const key = /data-i18n-placeholder="([^"]+)"/.exec(tag);
    if (!key || !Object.prototype.hasOwnProperty.call(pack, key[1])) return tag;
    const value = esc(pack[key[1]]);
    if (/placeholder="/.test(tag)) return tag.replace(/placeholder="[^"]*"/, `placeholder="${value}"`);
    return tag.replace(/<input\b/, `<input placeholder="${value}"`);
  });
  html = html.replace(/<[^>]*\sdata-i18n-aria="([^"]+)"[^>]*>/g, (tag, key) => {
    if (!Object.prototype.hasOwnProperty.call(pack, key)) return tag;
    const value = esc(pack[key]);
    if (/aria-label="/.test(tag)) return tag.replace(/aria-label="[^"]*"/, `aria-label="${value}"`);
    return tag.replace(/>$/, ` aria-label="${value}">`);
  });
  return html;
}

function prefixAssets(html, prefix) {
  if (!prefix) return html;
  return html.replace(
    /(href|src)="(?!\.\.\/|https?:|mailto:|tel:|#|\/\/)((?:assets|css|js|vendor)\/[^"]+|site\.webmanifest)"/g,
    `$1="${prefix}$2"`
  );
}

function socialBlock(pack) {
  const item = (href, key, svg) =>
    `<a href="${href}" data-i18n-aria="${key}" aria-label="${esc(pack[key])}">${svg}</a>`;
  return `<div class="social">
        ${item("https://www.linkedin.com/company/nezam-systems-solutions/", "footer.linkedin", '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.22 8.5h4.56V24H.22V8.5zM8.34 8.5h4.37v2.11h.06c.61-1.16 2.1-2.38 4.32-2.38 4.62 0 5.48 3.04 5.48 7v8.77h-4.56v-7.78c0-1.86-.03-4.25-2.59-4.25-2.59 0-2.99 2.02-2.99 4.11V24H8.34V8.5z"/></svg>')}
        ${item("https://youtube.com/@nezam-co", "footer.youtube", '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.75 15.5v-7l6.5 3.5-6.5 3.5z"/></svg>')}
        ${item("https://github.com/nezzam", "footer.github", '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49v-1.7c-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.32.1-2.75 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.43.2 2.49.1 2.75.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9v2.82c0 .27.18.6.69.49A10.04 10.04 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"/></svg>')}
        ${item("https://www.facebook.com/share/19yTz2NutZ/", "footer.facebook", '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14.2 8.5V6.9c0-.7.2-1.2 1.3-1.2H17V3.1h-1.9C12.2 3.1 11.3 4.4 11.3 6.6v1.9H9.4v2.5h1.9V21h3.2v-9.9h2.2l.3-2.6h-2.8z"/></svg>')}
      </div>`;
}

function replaceSocial(html, pack) {
  const replacement = socialBlock(pack);
  const token = '<div class="social">';
  const at = html.indexOf(token);
  if (at === -1) return html;
  let depth = 0;
  for (let j = at; j < html.length; j++) {
    if (html.startsWith("<div", j)) depth += 1;
    else if (html.startsWith("</div>", j)) {
      depth -= 1;
      if (depth === 0) return html.slice(0, at) + replacement + html.slice(j + 6);
    }
  }
  return html;
}

function productCard(item, lang) {
  const title = lang === "ar" ? item.titleAr : item.title;
  const summary = lang === "ar" ? item.summaryAr : item.summary;
  const price = item.free ? (lang === "ar" ? "مجاني" : "Free") : "USD " + Number(item.price).toFixed(2);
  const versions = (item.versions || []).join(" · ");
  const alt = lang === "ar"
    ? "تطبيق نظام Nezam على متجر Odoo: " + title
    : "Nezam Odoo app on the Odoo App Store: " + title;
  const search = [item.title, item.titleAr, item.summary, item.summaryAr, item.technical].join(" ");
  const go = lang === "ar" ? "متجر Odoo" : "Odoo Apps";
  return `          <a class="card product-card tilt" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer" data-free="${item.free ? "true" : "false"}" data-search="${esc(search)}">
            <span class="tilt__glare" aria-hidden="true"></span>
            <div class="card__media">
              <img src="${esc(item.image)}" alt="${esc(alt)}" width="880" height="440" loading="lazy" decoding="async">
            </div>
            <div class="card__body">
              <div class="card__meta"><span class="card__price">${esc(price)}</span><span class="card__vers">${esc(versions)}</span></div>
              <h3>${esc(title)}</h3>
              ${summary ? `<p>${esc(summary)}</p>` : ""}
              <span class="card__tech">${esc(item.technical)}</span>
              <span class="card__go">${esc(go)}</span>
            </div>
          </a>`;
}

function injectProducts(html, products, lang) {
  if (!html.includes('id="products-grid"')) return html;
  const cards = products.map((item) => productCard(item, lang)).join("\n");
  const block = `<!--products:start-->\n${cards}\n          <!--products:end-->`;
  if (html.includes("<!--products:start-->")) {
    html = html.replace(/<!--products:start-->[\s\S]*?<!--products:end-->/, block);
  } else {
    html = html.replace(
      '<div id="products-grid" class="products"></div>',
      `<div id="products-grid" class="products">\n          ${block}\n        </div>`
    );
  }
  const showing = (lang === "ar" ? "المعروض " : "Showing ") + products.length;
  html = html.replace(
    /<p class="count" id="products-count"[^>]*>[^<]*<\/p>/,
    `<p class="count" id="products-count" aria-live="polite">${showing}</p>`
  );
  return html;
}

function jsonLd(page, lang, products) {
  const meta = page[lang];
  const url = lang === "ar" ? page.arPath : page.enPath;
  const home = lang === "ar" ? HOST + "/ar/" : HOST + "/";
  const graph = [
    {
      "@type": "Organization",
      "@id": HOST + "/#organization",
      name: "Nezam",
      alternateName: "نظام",
      url: HOST + "/",
      logo: HOST + "/assets/logo-full.png",
      foundingDate: "2022",
      email: "info@nezam.co",
      telephone: "+201550935225",
      numberOfEmployees: { "@type": "QuantitativeValue", value: 2 },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cairo",
        addressCountry: "EG"
      },
      founder: {
        "@type": "Person",
        name: "Ayman Gamal",
        jobTitle: "Founder & Odoo Developer"
      },
      sameAs: SAME_AS
    },
    {
      "@type": "WebSite",
      "@id": HOST + "/#website",
      url: HOST + "/",
      name: "Nezam",
      alternateName: "نظام",
      inLanguage: ["en", "ar"],
      publisher: { "@id": HOST + "/#organization" }
    },
    {
      "@type": "WebPage",
      "@id": url + "#webpage",
      url,
      name: meta.title,
      description: meta.description,
      isPartOf: { "@id": HOST + "/#website" },
      about: { "@id": HOST + "/#organization" },
      inLanguage: lang
    }
  ];
  if (page.crumb) {
    const name = lang === "ar" ? page.ar.title : page.en.title;
    graph.push({
      "@type": "BreadcrumbList",
      "@id": url + "#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: lang === "ar" ? "الرئيسية" : "Home", item: home },
        { "@type": "ListItem", position: 2, name, item: url }
      ]
    });
  }
  if (page.file === "products.html") {
    graph.push({
      "@type": "ItemList",
      "@id": url + "#apps",
      name: meta.title,
      numberOfItems: products.length,
      itemListElement: products.map((item, index) => {
        const title = lang === "ar" ? item.titleAr : item.title;
        const description = lang === "ar" ? item.summaryAr : item.summary;
        const entry = {
          "@type": "SoftwareApplication",
          name: title,
          url: item.url,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Odoo",
          offers: {
            "@type": "Offer",
            price: item.free ? "0" : Number(item.price).toFixed(2),
            priceCurrency: "USD"
          }
        };
        if (description) entry.description = description;
        if (item.versions && item.versions.length) entry.softwareVersion = item.versions.join(", ");
        return { "@type": "ListItem", position: index + 1, item: entry };
      })
    });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

function buildHead(page, lang, products) {
  const meta = page[lang];
  const url = lang === "ar" ? page.arPath : page.enPath;
  const prefix = lang === "ar" ? "../" : "";
  const other = lang === "ar" ? "en_US" : "ar_EG";
  const locale = lang === "ar" ? "ar_EG" : "en_US";
  const preconnectStore = page.file === "products.html"
    ? '\n  <link rel="preconnect" href="https://apps.odoocdn.com" crossorigin>'
    : "";
  return `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(meta.title)}</title>
  <meta name="description" content="${esc(meta.description)}">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="en" href="${page.enPath}">
  <link rel="alternate" hreflang="ar" href="${page.arPath}">
  <link rel="alternate" hreflang="x-default" href="${page.enPath}">
  <meta name="theme-color" content="#1a2b49">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nezam">
  <meta property="og:locale" content="${locale}">
  <meta property="og:locale:alternate" content="${other}">
  <meta property="og:title" content="${esc(meta.title)}">
  <meta property="og:description" content="${esc(meta.description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${HOST}/assets/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Nezam — Odoo development in Cairo">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(meta.title)}">
  <meta name="twitter:description" content="${esc(meta.description)}">
  <meta name="twitter:image" content="${HOST}/assets/og.png">
  <link rel="icon" type="image/png" href="${prefix}assets/logo-icon-transparent.png">
  <link rel="apple-touch-icon" href="${prefix}assets/apple-touch-icon.png">
  <link rel="manifest" href="${prefix}site.webmanifest">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>${preconnectStore}
  <link rel="preload" as="style" href="${FONT}">
  <link rel="stylesheet" href="${FONT}" media="print" onload="this.media='all'">
  <noscript><link rel="stylesheet" href="${FONT}"></noscript>
  <link rel="stylesheet" href="${prefix}vendor/lenis.css">
  <link rel="stylesheet" href="${prefix}css/styles.css">
  <script type="application/ld+json">${jsonLd(page, lang, products)}</script>
  <script>
    (function () {
      try {
        var t = localStorage.getItem("nezam-theme");
        if (!t) t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", t);
      } catch (e) {}
    })();
  </script>
</head>`;
}

function prepareBase(html, page) {
  if (page.crumb && !html.includes('class="crumbs"')) {
    const crumbs = `<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="index.html" data-i18n="nav.home">Home</a></li><li aria-current="page" data-i18n="${page.crumb}">Page</li></ol></nav>`;
    html = html.replace(
      /(<section class="page-head">\s*<div class="wrap">)/,
      `$1\n        ${crumbs}`
    );
  }
  if (!html.includes('<li><a href="index.html" data-i18n="nav.home">')) {
    html = html.replace(
      '<li><a href="about.html" data-i18n="nav.about">',
      '<li><a href="index.html" data-i18n="nav.home">Home</a></li>\n          <li><a href="about.html" data-i18n="nav.about">'
    );
  }
  if (page.file === "contact.html" && !html.includes("profile-links")) {
    const block = `
          <p><span data-i18n="contact.profiles">Profiles</span></p>
          <ul class="profile-links">
            <li><a href="https://www.linkedin.com/company/nezam-systems-solutions/">LinkedIn</a></li>
            <li><a href="https://youtube.com/@nezam-co">YouTube</a></li>
            <li><a href="https://github.com/nezzam">GitHub</a></li>
            <li><a href="https://www.facebook.com/share/19yTz2NutZ/">Facebook</a></li>
          </ul>`;
    html = html.replace(
      /(<p><span data-i18n="contact\.place"[\s\S]*?<\/p>)/,
      `$1${block}`
    );
  }
  return html;
}

function finish(html, page, lang, pack, products) {
  html = applyPack(html, pack);
  html = replaceSocial(html, pack);
  const rights = lang === "ar"
    ? "<p>© <span data-year>2026</span> نظام.</p>"
    : "<p>© <span data-year>2026</span> Nezam.</p>";
  html = html.replace(/<p data-i18n="footer\.rights">[^<]*<\/p>/, rights);
  html = html.replace(
    /<(button|a) class="text-btn lang-toggle"[^>]*>[\s\S]*?<\/\1>/,
    lang === "ar"
      ? `<a class="text-btn lang-toggle" href="${page.arToggle}" hreflang="en" lang="en">EN</a>`
      : `<a class="text-btn lang-toggle" href="${page.enToggle}" hreflang="ar" lang="ar">عربي</a>`
  );
  html = injectProducts(html, products, lang);
  if (lang === "ar") {
    html = html.replace("<html lang=\"en\" dir=\"ltr\"", "<html lang=\"ar\" dir=\"rtl\"");
    html = prefixAssets(html, "../");
  }
  const alts = lang === "ar"
    ? [["Al Modlal", "شعار المدلل"], ["Cheeks", "شعار Cheeks"], ["Alpha Gym", "شعار Alpha Gym"], ["Abdala Store", "شعار Abdala Store"], ["Alsidra", "شعار Alsidra"], ["Laportes Doors", "شعار Laportes Doors"], ["WBM Doors", "شعار WBM Doors"], ["Crystal Line", "شعار Crystal Line"], ["Nezam", "شعار نظام Nezam"]]
    : [["Al Modlal", "Al Modlal logo"], ["Cheeks", "Cheeks logo"], ["Alpha Gym", "Alpha Gym logo"], ["Abdala Store", "Abdala Store logo"], ["Alsidra", "Alsidra logo"], ["Laportes Doors", "Laportes Doors logo"], ["WBM Doors", "WBM Doors logo"], ["Crystal Line", "Crystal Line logo"], ["Nezam", "Nezam logo"]];
  alts.forEach(([from, to]) => {
    html = html.replaceAll(`alt="${from}"`, `alt="${to}"`);
  });
  html = html.replace(/aria-label="(?:Filter|Filter apps|تصفية التطبيقات)"/, lang === "ar" ? 'aria-label="تصفية التطبيقات"' : 'aria-label="Filter apps"');
  html = html.replace(/aria-label="(?:Breadcrumb|مسار الصفحة)"/, lang === "ar" ? 'aria-label="مسار الصفحة"' : 'aria-label="Breadcrumb"');
  html = html.replace(/<head>[\s\S]*?<\/head>/, buildHead(page, lang, products));
  html = html.replace(/<script src="([^"]+)"><\/script>/g, '<script src="$1" defer></script>');
  return html;
}

function writeSitemap() {
  const body = PAGES.map((page) => {
    return `  <url>
    <loc>${page.enPath}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${page.enPath}"/>
    <xhtml:link rel="alternate" hreflang="ar" href="${page.arPath}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${page.enPath}"/>
  </url>
  <url>
    <loc>${page.arPath}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${page.enPath}"/>
    <xhtml:link rel="alternate" hreflang="ar" href="${page.arPath}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${page.enPath}"/>
  </url>`;
  }).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${body}
</urlset>
`;
  fs.writeFileSync(path.join(root, "sitemap.xml"), xml);
  fs.writeFileSync(path.join(root, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${HOST}/sitemap.xml\n`);
  const manifest = {
    name: "Nezam",
    short_name: "Nezam",
    description: "Nezam is an Odoo development studio in Cairo.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f6f5f2",
    theme_color: "#1a2b49",
    lang: "en",
    icons: [
      { src: "/assets/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/assets/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/assets/apple-touch-icon.png", sizes: "180x180", type: "image/png" }
    ]
  };
  fs.writeFileSync(path.join(root, "site.webmanifest"), JSON.stringify(manifest, null, 2) + "\n");
}

function write404() {
  const html = `<!DOCTYPE html>
<html lang="en" dir="ltr" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page not found | Nezam</title>
  <meta name="description" content="This page is not on the Nezam site.">
  <meta name="robots" content="noindex">
  <meta name="theme-color" content="#1a2b49">
  <link rel="icon" type="image/png" href="assets/logo-icon-transparent.png">
  <link rel="stylesheet" href="css/styles.css">
  <script>
    (function () {
      try {
        var t = localStorage.getItem("nezam-theme");
        if (!t) t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", t);
      } catch (e) {}
    })();
  </script>
</head>
<body>
  <main id="main" class="section">
    <div class="wrap">
      <p class="kicker">404</p>
      <h1>This page is not on Nezam.</h1>
      <p class="lede">The address does not match a page on this site.</p>
      <div class="actions" style="margin-top:1.5rem">
        <a class="btn btn--solid" href="index.html">Nezam home</a>
        <a class="btn" href="ar/index.html" hreflang="ar" lang="ar">نظام Nezam</a>
      </div>
      <h2 style="margin-top:3rem">هذه الصفحة ليست على نظام Nezam.</h2>
      <p class="lede">العنوان لا يطابق صفحة في هذا الموقع.</p>
    </div>
  </main>
</body>
</html>
`;
  fs.writeFileSync(path.join(root, "404.html"), html);
}

const translations = readTranslations();
const products = readProducts();
fs.mkdirSync(path.join(root, "ar"), { recursive: true });

for (const page of PAGES) {
  const raw = fs.readFileSync(path.join(root, page.file), "utf8");
  const base = prepareBase(raw, page);
  const en = finish(base, page, "en", translations.en, products);
  const ar = finish(base, page, "ar", translations.ar, products);
  fs.writeFileSync(path.join(root, page.file), en);
  fs.writeFileSync(path.join(root, "ar", page.file), ar);
  console.log("wrote", page.file, "and ar/" + page.file);
}

writeSitemap();
write404();
console.log("products", products.length, "pages", PAGES.length);
