(function () {
  "use strict";

  function svg(opts) {
    var live = opts.live ? " is-live" : "";
    var focus = opts.focus ? " is-focus-" + opts.focus : "";
    var label = opts.label || "Nezam";
    return (
      '<svg class="emblem' + live + focus + '" viewBox="0 0 360 400" role="img" aria-label="' + label + '">' +
      '<g class="part part-circuits">' +
      '<polygon points="180,28 312,104 312,256 180,332 48,256 48,104" fill="none" stroke="#2AA198" stroke-width="3"/>' +
      '<path class="trace" d="M48 104 H18 M48 256 H18 M312 104 H342 M312 256 H342 M180 28 V6 M180 332 V358" fill="none" stroke="#38C6BD" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path class="trace trace--slow" d="M48 104 L180 28 L312 104 L312 256 L180 332 L48 256 Z" fill="none" stroke="#2AA198" stroke-width="1.2" opacity="0.7"/>' +
      '<circle cx="180" cy="28" r="5" fill="#38C6BD"/>' +
      '<circle cx="312" cy="104" r="5" fill="#2AA198"/>' +
      '<circle cx="312" cy="256" r="5" fill="#38C6BD"/>' +
      '<circle cx="180" cy="332" r="5" fill="#2AA198"/>' +
      '<circle cx="48" cy="256" r="5" fill="#F07829"/>' +
      '<circle cx="48" cy="104" r="5" fill="#38C6BD"/>' +
      '<circle class="node" cx="18" cy="104" r="3.2" fill="#F07829"/>' +
      '<circle class="node" cx="342" cy="256" r="3.2" fill="#FF8A3D"/>' +
      '<circle class="node" cx="180" cy="6" r="3" fill="#38C6BD"/>' +
      '<circle class="spark" cx="0" cy="0" r="3.4" fill="#FF8A3D"/>' +
      "</g>" +
      '<g class="part part-mono">' +
      '<path d="M78 268 V118" stroke="#3E6294" stroke-width="28" stroke-linecap="round"/>' +
      '<path d="M90 132 L156 256" stroke="#3E6294" stroke-width="28" stroke-linecap="round"/>' +
      '<path d="M168 118 V268" stroke="#3E6294" stroke-width="28" stroke-linecap="round"/>' +
      '<path d="M196 132 H292" stroke="#4C70A3" stroke-width="28" stroke-linecap="round"/>' +
      '<path class="z-spark" d="M278 146 L210 252" stroke="#F07829" stroke-width="28" stroke-linecap="round"/>' +
      '<path d="M204 268 H300" stroke="#4C70A3" stroke-width="28" stroke-linecap="round"/>' +
      "</g>" +
      '<g class="part part-server">' +
      '<rect x="158" y="168" width="44" height="72" rx="4" fill="#0E2433" stroke="#2AA198" stroke-width="2"/>' +
      '<rect x="164" y="176" width="32" height="12" rx="2" fill="#071018"/>' +
      '<circle class="led" cx="170" cy="182" r="2.2" fill="#38C6BD"/>' +
      '<rect x="164" y="194" width="32" height="12" rx="2" fill="#071018"/>' +
      '<circle class="led led--b" cx="170" cy="200" r="2.2" fill="#F07829"/>' +
      '<rect x="164" y="212" width="32" height="12" rx="2" fill="#071018"/>' +
      '<circle class="led led--c" cx="170" cy="218" r="2.2" fill="#38C6BD"/>' +
      "</g>" +
      '<g class="part part-hat">' +
      '<path d="M248 108c0-18 12-32 26-32s26 14 26 32v6H248z" fill="#F4FBFA" stroke="#2AA198" stroke-width="2"/>' +
      '<path d="M238 116h72v8c0 4-3 6-6 6h-60c-3 0-6-2-6-6z" fill="#2AA198"/>' +
      '<circle cx="262" cy="92" r="2.2" fill="#38C6BD"/>' +
      '<circle cx="286" cy="90" r="2.2" fill="#F07829"/>' +
      "</g>" +
      '<g class="part part-factory">' +
      '<path d="M228 236h22v-14h10v14h24v28h-56z" fill="#1C6E68" stroke="#38C6BD" stroke-width="1.6"/>' +
      '<rect x="268" y="214" width="6" height="14" fill="#38C6BD"/>' +
      '<rect x="236" y="246" width="7" height="7" fill="#F07829"/>' +
      '<rect x="248" y="246" width="7" height="7" fill="#071018"/>' +
      '<rect x="260" y="246" width="7" height="7" fill="#F4FBFA"/>' +
      "</g>" +
      '<g class="part part-gears">' +
      '<g class="gear">' +
      '<circle cx="150" cy="78" r="26" fill="none" stroke="#2AA198" stroke-width="8" stroke-dasharray="5 4"/>' +
      '<circle cx="150" cy="78" r="16" fill="#070B12" stroke="#38C6BD" stroke-width="2"/>' +
      '<circle cx="150" cy="78" r="4" fill="#38C6BD"/>' +
      "</g>" +
      '<g class="gear gear--b">' +
      '<circle cx="186" cy="64" r="18" fill="none" stroke="#38C6BD" stroke-width="6" stroke-dasharray="4 3.2"/>' +
      '<circle cx="186" cy="64" r="10" fill="#070B12" stroke="#2AA198" stroke-width="1.6"/>' +
      '<circle cx="186" cy="64" r="3" fill="#F07829"/>' +
      "</g>" +
      "</g>" +
      "</svg>"
    );
  }

  function mount() {
    document.querySelectorAll("[data-emblem]").forEach(function (slot) {
      slot.innerHTML = svg({
        live: slot.hasAttribute("data-live"),
        focus: slot.getAttribute("data-focus") || "",
        label: slot.getAttribute("data-label") || "Nezam"
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
