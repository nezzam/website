(function () {
  "use strict";

  var LAYERS = {
    frame: "layer layer-frame",
    "node-left": "layer layer-node",
    "gear-large": "layer layer-gear layer-gear-large",
    "gear-small": "layer layer-gear layer-gear-small",
    "circuit-trace": "layer layer-circuit",
    "chef-hat": "layer layer-hat",
    "letter-n": "layer layer-n",
    "letter-z-top": "layer layer-z layer-z-top",
    "letter-z-bottom": "layer layer-z layer-z-bottom",
    "server-rack": "layer layer-server",
    factory: "layer layer-factory"
  };

  function assetPath() {
    return (/\/ar\//.test(location.pathname) ? "../" : "") + "assets/nezam-logo.svg";
  }

  function scopeSvg(text, prefix, label, live, focus) {
    var doc = new DOMParser().parseFromString(text, "image/svg+xml");
    var svg = doc.documentElement;
    var ids = [];
    svg.querySelectorAll("[id]").forEach(function (el) { ids.push(el); });
    var map = {};
    ids.forEach(function (el) {
      var next = prefix + el.id;
      map[el.id] = next;
      el.id = next;
    });
    svg.querySelectorAll("*").forEach(function (el) {
      for (var i = 0; i < el.attributes.length; i++) {
        var attr = el.attributes[i];
        if (attr.value.indexOf("url(#") === -1) continue;
        el.setAttribute(attr.name, attr.value.replace(/url\(#([^)]+)\)/g, function (_, id) {
          return "url(#" + (map[id] || (prefix + id)) + ")";
        }));
      }
    });
    Object.keys(LAYERS).forEach(function (name) {
      var el = svg.querySelector("#" + prefix + name);
      if (!el) return;
      el.setAttribute("class", LAYERS[name]);
      el.setAttribute("data-layer", name);
      el.removeAttribute("id");
    });
    svg.querySelectorAll(".layer-server rect").forEach(function (rect) {
      var w = parseFloat(rect.getAttribute("width") || "0");
      if (w > 0 && w < 20) rect.classList.add("led");
    });
    svg.setAttribute("class", "emblem" + (live ? " is-live" : "") + (focus ? " is-focus-" + focus : ""));
    svg.setAttribute("shape-rendering", "geometricPrecision");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", label || "Nezam");
    svg.removeAttribute("width");
    svg.removeAttribute("height");
    return svg;
  }

  var spinning = [];
  var spinStarted = false;

  function armGears(svg) {
    if (!svg.classList.contains("is-live")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    ["gear-large", "gear-small"].forEach(function (name) {
      var el = svg.querySelector(".layer-" + name);
      if (!el || (el.parentNode.dataset && el.parentNode.dataset.spin)) return;
      var box = el.getBBox();
      if (!box.width || !box.height) return;
      var wrap = document.createElementNS(svg.namespaceURI, "g");
      wrap.dataset.spin = name === "gear-large" ? "18" : "-11";
      wrap.dataset.cx = String((box.x + box.width / 2) * 0.1);
      wrap.dataset.cy = String(1600 - (box.y + box.height / 2) * 0.1);
      el.parentNode.insertBefore(wrap, el);
      wrap.appendChild(el);
    });
    spinning.push(svg);
    if (!spinStarted) {
      spinStarted = true;
      requestAnimationFrame(spinFrame);
    }
  }

  function spinFrame(now) {
    spinning.forEach(function (svg) {
      if (!svg.isConnected || !svg.classList.contains("is-alive")) return;
      if (!svg.getClientRects().length) return;
      svg.querySelectorAll("[data-spin]").forEach(function (wrap) {
        var turns = now / (parseFloat(wrap.dataset.spin) * 1000);
        var angle = (turns * 360).toFixed(2);
        wrap.setAttribute("transform", "rotate(" + angle + " " + wrap.dataset.cx + " " + wrap.dataset.cy + ")");
      });
    });
    requestAnimationFrame(spinFrame);
  }

  var FLY = {
    frame: ["-70px", "-36px"],
    node: ["-90px", "10px"],
    "gear-large": ["18px", "-80px"],
    "gear-small": ["-36px", "-70px"],
    circuit: ["64px", "-24px"],
    hat: ["72px", "-48px"],
    n: ["-84px", "18px"],
    "z-top": ["80px", "-12px"],
    "z-bottom": ["76px", "42px"],
    server: ["0px", "28px"],
    factory: ["48px", "72px"]
  };

  function assemble(svg) {
    var names = Object.keys(FLY);
    names.forEach(function (name, index) {
      var el = svg.querySelector(".layer-" + name);
      if (!el) return;
      var target = el.parentNode.classList && el.parentNode.classList.contains("spin") ? el.parentNode : el;
      if (target.parentNode.classList && target.parentNode.classList.contains("fly")) return;
      var fly = document.createElementNS(svg.namespaceURI, "g");
      fly.setAttribute("class", "fly");
      fly.style.setProperty("--dx", FLY[name][0]);
      fly.style.setProperty("--dy", FLY[name][1]);
      fly.style.setProperty("--delay", (index * 0.045) + "s");
      target.parentNode.insertBefore(fly, target);
      fly.appendChild(target);
    });
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      svg.classList.add("is-alive");
      return;
    }
    svg.classList.add("is-assembling");
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        svg.classList.remove("is-assembling");
        svg.classList.add("is-assembled");
        window.setTimeout(function () {
          svg.querySelectorAll(".fly").forEach(function (fly) {
            var parent = fly.parentNode;
            while (fly.firstChild) parent.insertBefore(fly.firstChild, fly);
            parent.removeChild(fly);
          });
          svg.classList.add("is-alive");
          svg.classList.add("is-settled");
        }, 1600);
      });
    });
  }

  function mount(text) {
    var slots = document.querySelectorAll("[data-emblem]");
    slots.forEach(function (slot, index) {
      var svg = scopeSvg(
        text,
        "nz" + index + "-",
        slot.getAttribute("data-label") || "Nezam",
        slot.hasAttribute("data-live"),
        slot.getAttribute("data-focus") || ""
      );
      slot.textContent = "";
      slot.appendChild(svg);
      requestAnimationFrame(function () {
        var small = window.matchMedia("(max-width: 767px)").matches;
        if (!small && svg.classList.contains("is-live")) armGears(svg);
        if (!small && slot.hasAttribute("data-assemble")) assemble(svg);
        else {
          svg.classList.add("is-alive");
          svg.classList.add("is-settled");
        }
      });
    });
  }

  function start() {
    if (!document.querySelector("[data-emblem]")) return;
    fetch(assetPath())
      .then(function (res) { return res.text(); })
      .then(mount)
      .catch(function () {});
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
