(function () {
  "use strict";

  const PHONE = "201550935225";
  const EMAIL = "info@nezam.co";

  function t(key) {
    return window.NezamI18n ? window.NezamI18n.t(key) : key;
  }

  function syncThemeIcon() {
    const theme = document.documentElement.getAttribute("data-theme") || "light";
    const label = theme === "dark" ? t("nav.theme.light") : t("nav.theme.dark");
    document.querySelectorAll(".theme-toggle").forEach((btn) => {
      btn.setAttribute("aria-label", label);
      btn.innerHTML = theme === "dark"
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5z"/></svg>';
    });
  }

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("nezam-theme", theme);
    syncThemeIcon();
  }

  function initTheme() {
    document.querySelectorAll(".theme-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        setTheme(current === "dark" ? "light" : "dark");
      });
    });
    syncThemeIcon();
  }

  function initYear() {
    const year = String(new Date().getFullYear());
    document.querySelectorAll("[data-year]").forEach((el) => {
      el.textContent = year;
    });
  }

  function initMenu() {
    const toggle = document.querySelector(".nav__toggle");
    const panel = document.getElementById("nav-panel");
    if (!toggle || !panel) return;

    function close() {
      panel.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", t("nav.open"));
      document.body.classList.remove("menu-open");
      if (window.NezamMotion && window.NezamMotion.lenis) window.NezamMotion.lenis.start();
    }

    function open() {
      panel.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", t("nav.close"));
      document.body.classList.add("menu-open");
      if (window.NezamMotion && window.NezamMotion.lenis) window.NezamMotion.lenis.stop();
    }

    toggle.addEventListener("click", () => {
      if (panel.hidden) open();
      else close();
    });

    panel.querySelectorAll("a").forEach((link) => link.addEventListener("click", close));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });

    window.NezamUI = window.NezamUI || {};
    window.NezamUI.closeMenu = close;
  }

  function markCurrent() {
    const page = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav__links a, #nav-panel a").forEach((link) => {
      const href = link.getAttribute("href");
      if (href === page || ((page === "" || page === "/") && href === "index.html")) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function initNavScroll() {
    const nav = document.querySelector(".nav");
    if (!nav) return;
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      nav.classList.toggle("is-scrolled", y > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function composeMessage(form) {
    const lang = document.documentElement.lang === "ar" ? "ar" : "en";
    const labels = lang === "ar"
      ? { name: "الاسم", email: "البريد", phone: "الهاتف", service: "الخدمة", message: "الرسالة" }
      : { name: "Name", email: "Email", phone: "Phone", service: "Service", message: "Message" };
    const service = form.elements.service;
    const serviceText = service && service.selectedOptions[0]
      ? service.selectedOptions[0].textContent.trim()
      : "";
    const value = (name) => (form.elements[name].value || "").trim();
    return [
      labels.name + ": " + value("name"),
      labels.email + ": " + value("email"),
      labels.phone + ": " + (value("phone") || "—"),
      labels.service + ": " + serviceText,
      labels.message + ":",
      value("message")
    ].join("\n");
  }

  function setStatus(form, message, linkHref, linkLabel) {
    const status = form.querySelector(".form-status");
    if (!status) return;
    status.replaceChildren();
    status.append(document.createTextNode(message));
    if (linkHref) {
      status.append(document.createElement("br"));
      const link = document.createElement("a");
      link.href = linkHref;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = linkLabel;
      status.append(link);
    }
  }

  function initForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;
    const emailBtn = document.getElementById("email-send");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const text = composeMessage(form);
      const url = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text);
      window.open(url, "_blank", "noopener,noreferrer");
      setStatus(form, t("contact.opened.whatsapp"), url, t("contact.blocked.link"));
    });

    if (emailBtn) {
      emailBtn.addEventListener("click", () => {
        if (!form.reportValidity()) return;
        const text = composeMessage(form);
        const href = "mailto:" + EMAIL
          + "?subject=" + encodeURIComponent(t("contact.subject"))
          + "&body=" + encodeURIComponent(text);
        window.location.href = href;
        setStatus(form, t("contact.opened.email"));
      });
    }
  }

  function initFilters() {
    const buttons = document.querySelectorAll("[data-filter]");
    const cards = document.querySelectorAll("[data-category]");
    if (!buttons.length || !cards.length) return;
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");
        buttons.forEach((item) => item.setAttribute("aria-pressed", item === btn ? "true" : "false"));
        cards.forEach((card) => {
          const show = filter === "all" || card.getAttribute("data-category") === filter;
          card.hidden = !show;
        });
      });
    });
  }

  function syncChrome() {
    syncThemeIcon();
    const panel = document.getElementById("nav-panel");
    const toggle = document.querySelector(".nav__toggle");
    if (toggle && panel) {
      toggle.setAttribute("aria-label", panel.hidden ? t("nav.open") : t("nav.close"));
    }
  }

  window.NezamUI = { syncChrome };

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initYear();
    initMenu();
    markCurrent();
    initNavScroll();
    initForm();
    initFilters();
    syncChrome();
  });
})();
