(function () {
  "use strict";

  const PHONE = "201550935225";
  const EMAIL = "info@nezam.co";

  function t(key) {
    return window.NezamI18n ? window.NezamI18n.t(key) : key;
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
    const panel = document.getElementById("nav-panel");
    const toggle = document.querySelector(".nav__toggle");
    if (toggle && panel) {
      toggle.setAttribute("aria-label", panel.hidden ? t("nav.open") : t("nav.close"));
    }
  }

  window.NezamUI = { syncChrome };

  function initSpotlight() {
    document.querySelectorAll("[data-spot]").forEach((root) => {
      const cards = [...root.querySelectorAll(".spot__card")];
      const view = root.querySelector(".spot__view");
      const dots = root.querySelector(".spot__dots");
      if (!cards.length || !view) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let index = 0;
      let timer = 0;
      let paused = false;
      const n = cards.length;

      cards.forEach((card, i) => { card.dataset.i = String(i); });

      if (dots) {
        cards.forEach((card, i) => {
          const dot = document.createElement("button");
          dot.type = "button";
          dot.className = "spot__dot";
          dot.setAttribute("aria-label", card.querySelector("strong")?.textContent || String(i + 1));
          dot.addEventListener("click", () => goTo(i));
          dots.appendChild(dot);
        });
      }

      function layout() {
        const viewW = view.clientWidth;
        const narrow = viewW < 700;
        const cardW = Math.round(viewW * (narrow ? 0.74 : 0.45));
        const step = Math.round(cardW * (narrow ? 0.8 : 0.86));
        let tallest = 0;
        cards.forEach((card) => {
          card.style.width = cardW + "px";
          const raw = Number(card.dataset.i) - index;
          let delta = raw;
          if (delta > n / 2) delta -= n;
          if (delta < -n / 2) delta += n;
          const active = delta === 0;
          const near = Math.abs(delta) === 1;
          card.classList.toggle("is-active", active);
          card.classList.toggle("is-near", near);
          card.style.zIndex = active ? "3" : near ? "2" : "0";
          card.style.pointerEvents = Math.abs(delta) > 1 ? "none" : "auto";
          card.style.transition = Math.abs(delta) > 1 || reduce ? "none" : "";
          const scale = active ? 1 : 0.91;
          const opacity = active ? 1 : near ? 0.6 : 0;
          card.style.transform = "translateX(calc(-50% + " + (delta * step) + "px)) scale(" + scale + ")";
          card.style.opacity = String(opacity);
          tallest = Math.max(tallest, card.offsetHeight);
        });
        view.style.height = tallest + "px";
        root.querySelectorAll(".spot__dot").forEach((dot, i) => {
          dot.classList.toggle("is-on", i === index);
          if (i === index) dot.setAttribute("aria-current", "true");
          else dot.removeAttribute("aria-current");
        });
      }

      function goTo(i) {
        index = ((i % n) + n) % n;
        layout();
        arm();
      }

      function arm() {
        window.clearInterval(timer);
        if (reduce || paused) return;
        timer = window.setInterval(() => goTo(index + 1), 4500);
      }

      root.querySelector(".spot__arrow--prev")?.addEventListener("click", () => goTo(index - 1));
      root.querySelector(".spot__arrow--next")?.addEventListener("click", () => goTo(index + 1));
      cards.forEach((card) => {
        card.addEventListener("click", (event) => {
          if (Number(card.dataset.i) !== index) {
            event.preventDefault();
            goTo(Number(card.dataset.i));
          }
        });
      });
      root.addEventListener("keydown", (event) => {
        const rtl = document.documentElement.dir === "rtl";
        if (event.key === "ArrowRight") goTo(index + (rtl ? -1 : 1));
        else if (event.key === "ArrowLeft") goTo(index + (rtl ? 1 : -1));
        else return;
        event.preventDefault();
      });
      const hold = () => { paused = true; arm(); };
      const release = () => { paused = false; arm(); };
      root.addEventListener("mouseenter", hold);
      root.addEventListener("mouseleave", release);
      root.addEventListener("focusin", hold);
      root.addEventListener("focusout", (event) => {
        if (!root.contains(event.relatedTarget)) release();
      });
      root.addEventListener("pointerdown", hold);
      root.addEventListener("pointerup", release);
      root.addEventListener("pointercancel", release);

      let startX = 0;
      root.addEventListener("touchstart", (event) => { startX = event.changedTouches[0].clientX; }, { passive: true });
      root.addEventListener("touchend", (event) => {
        const dx = event.changedTouches[0].clientX - startX;
        if (Math.abs(dx) < 36) return;
        const rtl = document.documentElement.dir === "rtl";
        const forward = dx < 0;
        goTo(index + (forward === !rtl ? 1 : -1));
      }, { passive: true });

      window.addEventListener("resize", layout);
      layout();
      arm();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initYear();
    initMenu();
    markCurrent();
    initNavScroll();
    initForm();
    initFilters();
    initSpotlight();
    syncChrome();
  });
})();
