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
      if (el) el.setAttribute("class", LAYERS[name]);
    });
    svg.querySelectorAll(".layer-server rect").forEach(function (rect) {
      var w = parseFloat(rect.getAttribute("width") || "0");
      if (w > 0 && w < 20) rect.classList.add("led");
    });
    svg.setAttribute("class", "emblem" + (live ? " is-live" : "") + (focus ? " is-focus-" + focus : ""));
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", label || "Nezam");
    svg.removeAttribute("width");
    svg.removeAttribute("height");
    return svg;
  }

  function armGears(svg) {
    ["gear-large", "gear-small"].forEach(function (name) {
      var el = svg.querySelector(".layer-" + name);
      if (!el || el.parentNode.classList.contains("spin")) return;
      var box = el.getBBox();
      if (!box.width || !box.height) return;
      var cx = (box.x + box.width / 2) * 0.1;
      var cy = 1600 - (box.y + box.height / 2) * 0.1;
      var wrap = document.createElementNS(svg.namespaceURI, "g");
      wrap.setAttribute("class", "spin spin-" + (name === "gear-large" ? "large" : "small"));
      el.parentNode.insertBefore(wrap, el);
      wrap.appendChild(el);
      var vb = svg.viewBox.baseVal;
      wrap.style.transformBox = "view-box";
      wrap.style.transformOrigin = (cx / vb.width * 100) + "% " + (cy / vb.height * 100) + "%";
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
      requestAnimationFrame(function () { armGears(svg); });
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
