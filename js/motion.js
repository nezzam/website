(function () {
  "use strict";

  const fineQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const wideQuery = window.matchMedia("(min-width: 960px)");

  let lenis = null;
  let intro = null;
  let cursorEl = null;
  let pointerRaf = 0;
  let pointerX = 0;
  let pointerY = 0;
  let cursorScale = 1;
  let activeTilt = null;
  let activeMagnet = null;
  let mouseOn = false;

  function rtl() {
    return document.documentElement.dir === "rtl";
  }

  let mouseArmed = false;

  function allowMouse() {
    return mouseArmed;
  }

  function ensureCursor() {
    if (cursorEl) return cursorEl;
    cursorEl = document.createElement("div");
    cursorEl.className = "cursor";
    cursorEl.setAttribute("aria-hidden", "true");
    document.body.appendChild(cursorEl);
    return cursorEl;
  }

  function paintPointer() {
    pointerRaf = 0;
    if (!mouseOn) return;
    const cursor = ensureCursor();
    cursor.style.transform = "translate3d(" + pointerX + "px," + pointerY + "px,0) translate(-50%,-50%) scale(" + cursorScale + ")";

    const hero = document.querySelector(".hero");
    if (hero) {
      const rect = hero.getBoundingClientRect();
      const inside = pointerX >= rect.left && pointerX <= rect.right && pointerY >= rect.top && pointerY <= rect.bottom;
      hero.style.setProperty("--mx", (pointerX - rect.left) + "px");
      hero.style.setProperty("--my", (pointerY - rect.top) + "px");
      const year = hero.querySelector("[data-parallax]");
      if (year && inside) {
        const nx = (pointerX - rect.left) / rect.width - 0.5;
        const ny = (pointerY - rect.top) / rect.height - 0.5;
        year.style.transform = "translate3d(" + (-nx * 16) + "px," + (-ny * 10) + "px,0)";
      }
    }

    if (activeTilt) {
      const rect = activeTilt.getBoundingClientRect();
      const px = (pointerX - rect.left) / rect.width;
      const py = (pointerY - rect.top) / rect.height;
      const rx = (0.5 - py) * 8;
      let ry = (px - 0.5) * 10;
      if (rtl()) ry = -ry;
      activeTilt.style.transform = "rotateX(" + rx + "deg) rotateY(" + ry + "deg)";
      activeTilt.style.setProperty("--gx", (px * 100) + "%");
      activeTilt.style.setProperty("--gy", (py * 100) + "%");
      const glare = activeTilt.querySelector(".tilt__glare");
      if (glare) glare.style.opacity = "1";
    }

    if (activeMagnet) {
      const rect = activeMagnet.getBoundingClientRect();
      const dx = pointerX - (rect.left + rect.width / 2);
      const dy = pointerY - (rect.top + rect.height / 2);
      activeMagnet.style.transform = "translate3d(" + (dx * 0.22) + "px," + (dy * 0.28) + "px,0)";
    }
  }

  function requestPaint() {
    if (!pointerRaf) pointerRaf = requestAnimationFrame(paintPointer);
  }

  function resetTilt(card) {
    if (!card) return;
    card.style.transition = "transform 0.45s ease";
    card.style.transform = "";
    const glare = card.querySelector(".tilt__glare");
    if (glare) glare.style.opacity = "0";
    if (activeTilt === card) activeTilt = null;
  }

  function resetMagnet(btn) {
    if (!btn) return;
    btn.style.transition = "transform 0.45s ease";
    btn.style.transform = "";
    if (activeMagnet === btn) activeMagnet = null;
  }

  function setMouse(on) {
    mouseOn = on && allowMouse();
    document.documentElement.classList.toggle("has-cursor", mouseOn);
    if (!mouseOn) {
      resetTilt(activeTilt);
      resetMagnet(activeMagnet);
      const year = document.querySelector("[data-parallax]");
      if (year) year.style.transform = "";
    }
  }

  function bindPointer() {
    document.addEventListener("pointermove", (event) => {
      if (!allowMouse()) return;
      if (!mouseOn) setMouse(true);
      pointerX = event.clientX;
      pointerY = event.clientY;
      const typing = event.target.closest && event.target.closest("input, textarea, select, label");
      if (cursorEl) cursorEl.style.opacity = typing ? "0" : "1";
      const interactive = event.target.closest && event.target.closest("a, button");
      cursorScale = interactive && !typing ? 2.1 : 1;

      const tilt = event.target.closest && event.target.closest(".tilt");
      if (activeTilt && activeTilt !== tilt) resetTilt(activeTilt);
      if (tilt && !tilt.hidden) {
        tilt.style.transition = "none";
        activeTilt = tilt;
      }

      const magnet = event.target.closest && event.target.closest(".magnetic");
      if (activeMagnet && activeMagnet !== magnet) resetMagnet(activeMagnet);
      if (magnet) {
        magnet.style.transition = "none";
        activeMagnet = magnet;
      }
      requestPaint();
    }, { passive: true });

    document.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "touch") setMouse(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Tab") setMouse(false);
    });

    document.documentElement.addEventListener("mouseleave", () => {
      if (cursorEl) cursorEl.style.opacity = "0";
      resetTilt(activeTilt);
      resetMagnet(activeMagnet);
    });
  }

  function killScroll() {
    if (window.ScrollTrigger) {
      window.ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    }
    if (intro) {
      intro.kill();
      intro = null;
    }
    document.querySelectorAll("[data-split]").forEach(unwrap);
  }

  function unwrap(el) {
    const lines = el.querySelectorAll(".split-line__inner");
    if (!lines.length) return;
    el.textContent = Array.from(lines).map((line) => line.textContent).join(" ");
  }

  function splitElement(el) {
    unwrap(el);
    const text = (el.textContent || "").trim().replace(/\s+/g, " ");
    if (!text) return;
    const words = text.split(" ");
    el.textContent = "";
    const measurers = words.map((word) => {
      const span = document.createElement("span");
      span.textContent = word;
      span.style.display = "inline-block";
      el.appendChild(span);
      return span;
    });
    el.appendChild(document.createTextNode(""));
    measurers.forEach((span, index) => {
      if (index < measurers.length - 1) span.after(document.createTextNode(" "));
    });
    const lines = [];
    let currentTop = null;
    let bucket = [];
    measurers.forEach((span) => {
      const top = span.offsetTop;
      if (currentTop === null || Math.abs(top - currentTop) < 3) {
        bucket.push(span.textContent);
        currentTop = top;
      } else {
        lines.push(bucket);
        bucket = [span.textContent];
        currentTop = top;
      }
    });
    if (bucket.length) lines.push(bucket);
    el.textContent = "";
    lines.forEach((lineWords) => {
      const mask = document.createElement("span");
      mask.className = "split-line";
      const inner = document.createElement("span");
      inner.className = "split-line__inner";
      inner.textContent = lineWords.join(" ");
      mask.appendChild(inner);
      el.appendChild(mask);
    });
  }

  let media = null;

  function setupScroll() {
    if (media) {
      media.revert();
      media = null;
    }
    document.querySelectorAll("[data-split]").forEach(unwrap);
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(window.ScrollTrigger);
    media = gsap.matchMedia();

    media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      mouseArmed = true;
      return () => {
        mouseArmed = false;
        setMouse(false);
      };
    });

    media.add("(prefers-reduced-motion: no-preference)", () => {
      document.querySelectorAll("[data-split]").forEach(splitElement);

    const heroLines = document.querySelectorAll(".hero .split-line__inner");
    if (heroLines.length) {
      gsap.set(heroLines, { clearProps: "transform" });
      intro = gsap.from(heroLines, {
        yPercent: 110,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08,
        overwrite: true
      });
    }

    document.querySelectorAll("[data-split]").forEach((el) => {
      const inners = el.querySelectorAll(".split-line__inner");
      if (!inners.length) return;
      gsap.from(inners, {
        yPercent: 110,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.06,
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          once: true
        }
      });
    });

    const reveals = gsap.utils.toArray(".reveal-in").filter((el) => !el.hidden);
    if (reveals.length) {
      gsap.set(reveals, { opacity: 1, y: 0 });
      window.ScrollTrigger.batch(reveals, {
        start: "top 90%",
        once: true,
        onEnter: (batch) => {
          gsap.from(batch, {
            opacity: 0,
            y: function (index, el) { return el.classList.contains("tilt") ? 0 : 18; },
            duration: 0.7,
            ease: "power2.out",
            stagger: 0.05,
            overwrite: true
          });
        }
      });
    }

    return () => {
        document.querySelectorAll("[data-split]").forEach(unwrap);
      };
    });

    media.add("(min-width: 960px) and (prefers-reduced-motion: no-preference)", () => {
      const pin = document.querySelector(".story__pin");
      if (!pin) return;
      const cards = pin.querySelectorAll(".story__card");
      const count = cards.length || 1;
      pin.dataset.step = "0";
      const trigger = window.ScrollTrigger.create({
        trigger: pin,
        start: "top top",
        end: () => "+=" + window.innerHeight * (count - 1),
        pin: true,
        scrub: 0.45,
        invalidateOnRefresh: true,
        onUpdate(self) {
          const index = Math.min(count - 1, Math.floor(self.progress * count * 0.999));
          if (pin.dataset.step !== String(index)) pin.dataset.step = String(index);
        }
      });
      return () => trigger.kill();
    });

    media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const stage = document.querySelector("[data-tilt]");
      if (!stage) return;
      function move(event) {
        const rect = stage.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        const dir = rtl() ? -1 : 1;
        stage.style.setProperty("--rx", (-y * 9).toFixed(2) + "deg");
        stage.style.setProperty("--ry", (dir * x * 12).toFixed(2) + "deg");
      }
      function leave() {
        stage.style.removeProperty("--rx");
        stage.style.removeProperty("--ry");
      }
      stage.addEventListener("pointermove", move);
      stage.addEventListener("pointerleave", leave);
      return () => {
        stage.removeEventListener("pointermove", move);
        stage.removeEventListener("pointerleave", leave);
        leave();
      };
    });

    window.ScrollTrigger.refresh();
  }

  function bindScrollProgress() {
    const bar = document.querySelector(".progress");
    const nav = document.querySelector(".nav");
    let last = 0;
    let ticking = false;

    function apply(scroll, limit, direction) {
      if (bar && limit > 0) {
        const progress = Math.min(1, Math.max(0, scroll / limit));
        bar.style.transform = "scaleX(" + progress + ")";
      }
      if (!nav || reduceQuery.matches || document.body.classList.contains("menu-open")) return;
      if (scroll < 48) nav.classList.remove("is-hidden");
      else nav.classList.toggle("is-hidden", direction > 0);
    }

    if (lenis) {
      lenis.on("scroll", (event) => {
        apply(event.scroll, event.limit, event.direction);
      });
      return;
    }

    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const y = window.scrollY || 0;
        const limit = document.documentElement.scrollHeight - window.innerHeight;
        const direction = y > last ? 1 : -1;
        last = y;
        apply(y, limit, direction);
      });
    }, { passive: true });
  }

  function setupLenis() {
    if (reduceQuery.matches || typeof window.Lenis !== "function") return;
    if (lenis) return;
    lenis = new window.Lenis({
      duration: 1.05,
      smoothWheel: true,
      syncTouch: false
    });
    lenis.on("scroll", function () { window.ScrollTrigger.update(); });
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
    window.NezamMotion.lenis = lenis;
  }

  function boot() {
    if (!window.gsap) {
      bindScrollProgress();
      return;
    }
    gsap.registerPlugin(window.ScrollTrigger);
    setupLenis();
    setupScroll();
    if (!boot.progressBound) {
      bindScrollProgress();
      boot.progressBound = true;
    }
  }

  let started = false;

  window.NezamMotion = {
    lenis: null,
    refresh() {
      if (!started) return;
      boot();
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    bindPointer();
    setMouse(false);
    if (document.fonts && document.fonts.ready) {
      const timer = setTimeout(() => { started = true; boot(); }, 1200);
      document.fonts.ready.then(() => {
        clearTimeout(timer);
        started = true;
        boot();
      });
    } else {
      started = true;
      boot();
    }
  });

  reduceQuery.addEventListener("change", () => {
    if (lenis && reduceQuery.matches) {
      lenis.destroy();
      lenis = null;
      window.NezamMotion.lenis = null;
    }
    boot();
  });
})();
