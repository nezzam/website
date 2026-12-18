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

  const PAGE_SIZE = 12;
  let page = 1;
  let scrollOnPage = false;

  function matches(card, needle, filter) {
    const isFree = card.getAttribute("data-free") === "true";
    const blob = (card.getAttribute("data-search") || card.textContent || "").toLowerCase();
    const matchesFilter = filter === "all" || (filter === "free" ? isFree : !isFree);
    const matchesQuery = !needle || blob.indexOf(needle) !== -1;
    return matchesFilter && matchesQuery;
  }

  function renderPager(pages) {
    const nav = document.getElementById("products-pager");
    if (!nav) return;
    nav.innerHTML = "";
    if (pages <= 1) {
      nav.hidden = true;
      return;
    }
    nav.hidden = false;
    function button(label, index, opts) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pager__btn" + (opts.current ? " is-current" : "");
      btn.textContent = label;
      if (opts.disabled) btn.disabled = true;
      if (opts.current) btn.setAttribute("aria-current", "page");
      btn.addEventListener("click", function () {
        page = index;
        scrollOnPage = true;
        renderProducts();
      });
      nav.appendChild(btn);
    }
    button(t("products.prev"), page - 1, { disabled: page <= 1 });
    for (let i = 1; i <= pages; i += 1) button(String(i), i, { current: i === page });
    button(t("products.next"), page + 1, { disabled: page >= pages });
  }

  function renderProducts() {
    const grid = document.getElementById("products-grid");
    if (!grid) return;
    const query = (document.getElementById("product-search") || {}).value || "";
    const needle = query.trim().toLowerCase();
    const filter = currentFilter();
    const cards = Array.prototype.slice.call(grid.querySelectorAll(".card"));
    const found = cards.filter(function (card) { return matches(card, needle, filter); });
    const pages = Math.max(1, Math.ceil(found.length / PAGE_SIZE));
    if (page > pages) page = pages;
    if (page < 1) page = 1;
    const start = (page - 1) * PAGE_SIZE;
    const visible = new Set(found.slice(start, start + PAGE_SIZE));
    cards.forEach(function (card) { card.hidden = !visible.has(card); });

    const empty = document.getElementById("products-empty");
    if (empty) empty.hidden = found.length !== 0;
    const count = document.getElementById("products-count");
    if (count) {
      const from = found.length ? start + 1 : 0;
      const to = found.length ? Math.min(start + PAGE_SIZE, found.length) : 0;
      count.textContent = t("products.showing")
        .replace("{from}", String(from))
        .replace("{to}", String(to))
        .replace("{total}", String(found.length));
    }
    const clear = document.querySelector(".search__clear");
    if (clear) clear.hidden = !query;
    renderPager(found.length ? pages : 0);
    bindImageFallback(grid);
    if (scrollOnPage) {
      scrollOnPage = false;
      const target = document.getElementById("apps-directory");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function initProductFilters() {
    const buttons = document.querySelectorAll(".product-filter");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (item) {
          item.setAttribute("aria-pressed", item === btn ? "true" : "false");
        });
        page = 1;
        renderProducts();
      });
    });
    const search = document.getElementById("product-search");
    if (search) {
      search.addEventListener("input", function () {
        page = 1;
        renderProducts();
      });
    }
    const clear = document.querySelector(".search__clear");
    if (clear && search) {
      clear.addEventListener("click", function () {
        search.value = "";
        page = 1;
        search.focus();
        renderProducts();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initProductFilters();
    renderProducts();
  });

  window.renderProducts = renderProducts;
})();
