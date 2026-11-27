// Entry point: wires the search box, filters and sort controls to the deal
// list, and renders the first view. All state lives here; filters.js decides
// what matches and render.js decides what the shopper sees.

import { deals, CATEGORIES, STORES, CHECKED_LABEL } from "./deals.js";
import { applyFilters, sortDeals } from "./filters.js";
import { renderDeals, renderCount, renderTopPicks } from "./render.js";

const state = {
  query: "",
  category: "All",
  store: "All",
  minDiscount: "",
  verdictOnly: "",
  sort: "best",
};

const grid = document.getElementById("deal-grid");
const emptyNote = document.getElementById("empty-note");
const countEl = document.getElementById("result-count");
const topStrip = document.getElementById("top-picks");

// refresh re-runs the filters and sort for the current state and paints the
// grid, the count and the top-picks strip.
function refresh() {
  const filtered = applyFilters(deals, state);
  const sorted = sortDeals(filtered, state.sort);
  renderDeals(grid, emptyNote, sorted);
  renderCount(countEl, sorted.length, deals.length);
}

function fillSelect(select, options) {
  for (const option of options) {
    const el = document.createElement("option");
    el.value = option;
    el.textContent = option;
    select.appendChild(el);
  }
}

function buildCategoryChips() {
  const wrap = document.getElementById("category-chips");
  const all = ["All", ...CATEGORIES];
  for (const category of all) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chip" + (category === "All" ? " chip-active" : "");
    button.textContent = category;
    button.setAttribute("aria-pressed", category === "All" ? "true" : "false");
    button.addEventListener("click", () => {
      state.category = category;
      for (const other of wrap.querySelectorAll(".chip")) {
        const active = other === button;
        other.classList.toggle("chip-active", active);
        other.setAttribute("aria-pressed", active ? "true" : "false");
      }
      refresh();
    });
    wrap.appendChild(button);
  }
}

document.getElementById("search-box").addEventListener("input", (event) => {
  state.query = event.target.value;
  refresh();
});

document.getElementById("store-filter").addEventListener("change", (event) => {
  state.store = event.target.value;
  refresh();
});

document.getElementById("discount-filter").addEventListener("change", (event) => {
  state.minDiscount = event.target.value;
  refresh();
});

document.getElementById("verdict-filter").addEventListener("change", (event) => {
  state.verdictOnly = event.target.value;
  refresh();
});

document.getElementById("sort-select").addEventListener("change", (event) => {
  state.sort = event.target.value;
  refresh();
});

document.getElementById("reset-filters").addEventListener("click", () => {
  state.query = "";
  state.category = "All";
  state.store = "All";
  state.minDiscount = "";
  state.verdictOnly = "";
  state.sort = "best";
  document.getElementById("search-box").value = "";
  document.getElementById("store-filter").value = "All";
  document.getElementById("discount-filter").value = "";
  document.getElementById("verdict-filter").value = "";
  document.getElementById("sort-select").value = "best";
  for (const chip of document.querySelectorAll("#category-chips .chip")) {
    const active = chip.textContent === "All";
    chip.classList.toggle("chip-active", active);
    chip.setAttribute("aria-pressed", active ? "true" : "false");
  }
  refresh();
});

fillSelect(document.getElementById("store-filter"), ["All", ...STORES]);
buildCategoryChips();
renderTopPicks(topStrip, deals);
document.getElementById("checked-label").textContent = "All prices checked " + CHECKED_LABEL + " · Sources named on every deal.";
refresh();
