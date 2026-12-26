(function () {
  "use strict";

  /* About page only. The story arrives as the reader moves through it:
     the paragraphs rise in one after another, and the rail on the
     inline-start edge fills with the reading progress.
     Nothing is pinned, nothing is hijacked, and with reduced motion
     the page is left completely still and complete. */

  var started = false;

  function boot() {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(window.ScrollTrigger);

    var mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", function () {
      var prose = document.querySelector(".about-prose");
      var cleanups = [];

      if (prose) {
        var paras = gsap.utils.toArray(".about-prose > p");
        if (paras.length) {
          gsap.set(paras, { opacity: 1, y: 0 });
          window.ScrollTrigger.batch(paras, {
            start: "top 92%",
            once: true,
            onEnter: function (batch) {
              gsap.from(batch, {
                opacity: 0,
                y: 26,
                duration: 0.72,
                ease: "power2.out",
                stagger: 0.09,
                overwrite: true
              });
            }
          });
        }

        var rail = window.ScrollTrigger.create({
          trigger: prose,
          start: "top 78%",
          end: "bottom 60%",
          scrub: 0.4,
          onUpdate: function (self) {
            prose.style.setProperty("--about-rail", self.progress.toFixed(3));
          },
          onRefresh: function (self) {
            prose.style.setProperty("--about-rail", self.progress.toFixed(3));
          }
        });

        cleanups.push(function () {
          rail.kill();
          prose.style.removeProperty("--about-rail");
        });
      }

      return function () {
        cleanups.forEach(function (fn) { fn(); });
      };
    });

    window.ScrollTrigger.refresh();
  }

  /* Founders row: a single element holds the pair. The row fades the current
     ordering out, waits for the fade to finish, replaces the text, then fades
     it back in. Only one string is ever in the DOM, so two orderings cannot be
     drawn on top of each other in any language or font. The row is measured
     once and fixed to the wider ordering's width, so the table never shifts.
     With reduced motion the first ordering stays put. */
  function swapFoundersText() {
    var el = document.querySelector(".facts__swap-string");
    if (!el) return;
    var a = el.getAttribute("data-order-a");
    var b = el.getAttribute("data-order-b");
    if (!a || !b) return;

    var current = el.textContent;
    el.textContent = a;
    var wa = el.getBoundingClientRect().width;
    el.textContent = b;
    var wb = el.getBoundingClientRect().width;
    el.textContent = current;
    el.style.minWidth = Math.ceil(Math.max(wa, wb)) + "px";

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var showingA = el.textContent === a;
    window.setInterval(function () {
      el.style.opacity = "0";
      window.setTimeout(function () {
        showingA = !showingA;
        el.textContent = showingA ? a : b;
        el.style.opacity = "1";
      }, 360);
    }, 2000);
  }

  function start() {
    if (started) return;
    started = true;
    boot();
    swapFoundersText();
  }

  function arm() {
    if (document.fonts && document.fonts.ready) {
      var timer = window.setTimeout(start, 1400);
      document.fonts.ready.then(function () {
        window.clearTimeout(timer);
        start();
      });
    } else {
      start();
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", arm);
  else arm();
})();
