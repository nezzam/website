(function () {
  "use strict";

  /* The story of the mark, opened from the About page.
     The veil is a fixed layer with its own scroller. Inside it a sticky
     viewport holds the emblem above the text; scrolling advances the five
     steps one at a time, lighting the matching part of the mark, exactly the
     sequence the home page runs at 960px and wider. Reaching the end closes
     the veil and returns the reader to where they were on the About page.
     With reduced motion the steps are simply stacked and nothing moves. */

  var veil = document.getElementById("storyveil");
  if (!veil) return;

  var track = veil.querySelector(".storyveil__track");
  var stage = veil.querySelector(".storyveil__stage");
  var cards = Array.prototype.slice.call(veil.querySelectorAll(".storyveil__card"));
  var openLink = document.querySelector(".story-open");
  var closeBtn = veil.querySelector(".storyveil__close");
  var backBtn = veil.querySelector(".storyveil__back");
  var bar = veil.querySelector(".storyveil__bar span");
  var countEl = veil.querySelector("[data-story-count]");
  var foot = veil.querySelector(".storyveil__foot");
  var prevBtn = veil.querySelector("[data-story-prev]");
  var nextBtn = veil.querySelector("[data-story-next]");

  if (!track || !cards.length) return;

  var FOCUS = ["gears", "hat", "server", "circuits", "factory"];
  var N = cards.length;
  /* One step of the story takes the same scroll distance as every other step:
     a fixed share of the visible height, measured live so a phone whose
     toolbar collapses mid-story keeps the steps even. */
  var STEP = 0.6;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var isOpen = false;
  var closing = false;
  var index = -1;
  var goal = 0;
  var anim = 0;
  var savedY = 0;
  var emblem = null;

  function mark() {
    if (!emblem && stage) emblem = stage.querySelector(".emblem");
    return emblem;
  }

  function setEmblem(i) {
    var el = mark();
    if (!el) return;
    FOCUS.forEach(function (f) { el.classList.remove("is-focus-" + f); });
    if (FOCUS[i]) el.classList.add("is-focus-" + FOCUS[i]);
  }

  function label(key) {
    return (window.NezamI18n && window.NezamI18n.t) ? window.NezamI18n.t(key) : "";
  }

  function setIndex(i) {
    if (i === index) return;
    index = i;
    cards.forEach(function (card, k) { card.classList.toggle("is-on", k === i); });
    setEmblem(i);
    if (countEl) countEl.textContent = String(i + 1);
    veil.classList.toggle("is-past-first", i > 0);
    var last = i >= N - 1;
    if (prevBtn) prevBtn.disabled = i <= 0;
    if (nextBtn) {
      nextBtn.classList.toggle("is-back", last);
      var text = label(last ? "storyveil.back" : "storyveil.next");
      if (text) nextBtn.setAttribute("aria-label", text);
    }
    if (foot) foot.classList.toggle("is-invite", i === 0);
  }

  /* The arrows walk the story the same way a scroll does: they move the
     panel's scroll position, and the steps change as it passes them. */
  function goTo(i) {
    var target = Math.max(0, Math.min(N - 1, i)) * stepSize() + 1;
    var start = veil.scrollTop;
    var dist = target - start;
    if (Math.abs(dist) < 2) return;
    if (anim) { window.cancelAnimationFrame(anim); anim = 0; }
    if (reduce.matches) { veil.scrollTop = target; onScroll(); return; }
    var from = start;
    var t0 = 0;
    var dur = 430;
    function run(now) {
      if (!t0) t0 = now;
      var k = Math.min(1, (now - t0) / dur);
      var e = 1 - Math.pow(1 - k, 3);
      veil.scrollTop = from + dist * e;
      if (k < 1) { anim = window.requestAnimationFrame(run); }
      else { anim = 0; onScroll(); }
    }
    anim = window.requestAnimationFrame(run);
  }

  function goNext() {
    if (index >= N - 1) { close(); return; }
    goal = Math.max(goal, index) + 1;
    goTo(goal);
  }

  function goPrev() {
    if (index <= 0) return;
    goal = Math.min(goal, index) - 1;
    goTo(goal);
  }

  function stopAnim() {
    if (anim) { window.cancelAnimationFrame(anim); anim = 0; }
  }

  function viewH() {
    return veil.clientHeight || window.innerHeight;
  }

  function stepSize() {
    return Math.max(120, viewH() * STEP);
  }

  function layout() {
    if (reduce.matches) { track.style.height = ""; return; }
    track.style.height = (viewH() + stepSize() * N) + "px";
  }

  function onScroll() {
    var max = veil.scrollHeight - veil.clientHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, veil.scrollTop / max)) : 0;
    if (bar) bar.style.transform = "scaleX(" + p.toFixed(4) + ")";
    if (reduce.matches) return;
    var s = stepSize();
    setIndex(Math.min(N - 1, Math.floor(veil.scrollTop / s)));
    if (!anim) goal = index;
    if (isOpen && !closing && max > 0 && veil.scrollTop >= max - 2) close();
  }

  /* The page behind has to be pinned while the veil is open, or a phone
     spends the first swipes scrolling About underneath and the story looks
     stuck on its first step. */
  function lockPage(on) {
    var b = document.body;
    b.classList.toggle("storyveil-open", on);
    if (on) {
      b.style.position = "fixed";
      b.style.top = (-savedY) + "px";
      b.style.left = "0";
      b.style.right = "0";
      b.style.width = "100%";
      b.style.overflow = "hidden";
    } else {
      b.style.position = "";
      b.style.top = "";
      b.style.left = "";
      b.style.right = "";
      b.style.width = "";
      b.style.overflow = "";
      window.scrollTo(0, savedY);
    }
    if (window.NezamMotion && window.NezamMotion.lenis) {
      if (on) window.NezamMotion.lenis.stop();
      else window.NezamMotion.lenis.start();
    }
  }

  function focusEl(el) {
    if (!el) return;
    try { el.focus({ preventScroll: true }); } catch (err) { el.focus(); }
  }

  function open(event) {
    if (event) event.preventDefault();
    if (isOpen || closing) return;
    isOpen = true;
    savedY = window.pageYOffset || document.documentElement.scrollTop || 0;
    lockPage(true);
    veil.setAttribute("aria-hidden", "false");
    layout();
    index = -1;
    goal = 0;
    veil.classList.remove("is-past-first");
    setIndex(0);
    if (bar) bar.style.transform = "scaleX(0)";
    window.requestAnimationFrame(function () {
      veil.classList.add("is-open");
      veil.scrollTop = 0;
      onScroll();
    });
    focusEl(veil);
  }

  function close() {
    if (!isOpen || closing) return;
    closing = true;
    stopAnim();
    lockPage(false);
    veil.classList.remove("is-open");
    veil.setAttribute("aria-hidden", "true");
    window.setTimeout(function () {
      veil.scrollTop = 0;
      isOpen = false;
      closing = false;
      focusEl(openLink);
    }, 320);
  }

  if (openLink) openLink.addEventListener("click", open);
  if (closeBtn) closeBtn.addEventListener("click", close);
  if (backBtn) backBtn.addEventListener("click", close);
  if (nextBtn) nextBtn.addEventListener("click", goNext);
  if (prevBtn) prevBtn.addEventListener("click", goPrev);

  veil.addEventListener("scroll", onScroll, { passive: true });
  veil.addEventListener("touchstart", stopAnim, { passive: true });
  veil.addEventListener("wheel", stopAnim, { passive: true });

  veil.addEventListener("keydown", function (event) {
    if (event.key === "Escape") { event.preventDefault(); close(); }
  });

  window.addEventListener("resize", function () {
    if (!isOpen) return;
    layout();
    onScroll();
  });

  if (reduce.addEventListener) {
    reduce.addEventListener("change", function () {
      if (!isOpen) return;
      layout();
      onScroll();
    });
  }
})();
