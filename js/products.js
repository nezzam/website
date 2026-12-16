(function () {
  "use strict";

  function t(key) {
    return window.NezamI18n ? window.NezamI18n.t(key) : key;
  }

  function currentFilter() {
    const active = document.querySelector(".product-filter[aria-pressed='true']");
    return active ? active.getAttribute("data-filter") : "all";
  }

  function bindImageFallback(grid) {
    grid.querySelectorAll("img").forEach(function (img) {
      if (img.dataset.fallbackBound) return;
      img.dataset.fallbackBound = "1";
      img.addEventListener("error", function () {
        const media = img.parentElement;
        if (!media) return;
        media.classList.add("is-fallback");
        const fallback = document.createElement("span");
        fallback.className = "card__fallback";
        fallback.textContent = img.alt || "Nezam";
        img.replaceWith(fallback);
      });
    });
  }

  function renderProducts() {
    const grid = document.getElementById("products-grid");
    if (!grid) return;
    const query = (document.getElementById("product-search") || {}).value || "";
    const needle = query.trim().toLowerCase();
    const filter = currentFilter();
    const cards = Array.prototype.slice.call(grid.querySelectorAll(".card"));
    let shown = 0;

    cards.forEach(function (card) {
      const isFree = card.getAttribute("data-free") === "true";
      const blob = (card.getAttribute("data-search") || card.textContent || "").toLowerCase();
      const matchesFilter = filter === "all" || (filter === "free" ? isFree : !isFree);
      const matchesQuery = !needle || blob.indexOf(needle) !== -1;
      const show = matchesFilter && matchesQuery;
      card.hidden = !show;
      if (show) shown += 1;
    });

    const empty = document.getElementById("products-empty");
    if (empty) empty.hidden = shown !== 0;
    const count = document.getElementById("products-count");
    if (count) count.textContent = t("products.showing").replace("{n}", String(shown));
    bindImageFallback(grid);
  }

  function initProductFilters() {
    const buttons = document.querySelectorAll(".product-filter");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (item) {
          item.setAttribute("aria-pressed", item === btn ? "true" : "false");
        });
        renderProducts();
      });
    });
    const search = document.getElementById("product-search");
    if (search) search.addEventListener("input", renderProducts);
  }

  document.addEventListener("DOMContentLoaded", function () {
    initProductFilters();
    renderProducts();
  });

  window.renderProducts = renderProducts;
})();
