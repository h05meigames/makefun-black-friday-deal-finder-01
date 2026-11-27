// Rendering for the deal list: turns deal objects into the cards the shopper
// sees, and keeps the result count and the "best of the day" strip in sync.

import { discountPct, money } from "./filters.js";

// verdictLabel is the short verdict text shown as a badge on each card.
export function verdictLabel(verdict) {
  if (verdict === "true-low") return "True low";
  if (verdict === "strong") return "Strong deal";
  return "Routine sale";
}

// verdictClass picks the badge colour: gold for a true low, green for a
// strong deal, grey for a routine sale.
export function verdictClass(verdict) {
  if (verdict === "true-low") return "verdict verdict-true-low";
  if (verdict === "strong") return "verdict verdict-strong";
  return "verdict verdict-routine";
}

// dealCard builds one deal card. Every fact a shopper needs is on the card:
// product, store, sale price, usual price, discount, the store link, when the
// price was checked, where it was read, and the honest verdict with its
// evidence.
export function dealCard(deal) {
  const pct = discountPct(deal);
  const saved = deal.was - deal.price;
  const article = document.createElement("article");
  article.className = "deal-card";
  article.id = "deal-" + deal.id;
  article.dataset.dealId = deal.id;

  const badge = document.createElement("span");
  badge.className = verdictClass(deal.verdict);
  badge.textContent = verdictLabel(deal.verdict) + " · " + pct + "% off";
  article.appendChild(badge);

  const title = document.createElement("h3");
  title.textContent = deal.title;
  article.appendChild(title);

  const meta = document.createElement("p");
  meta.className = "deal-meta";
  meta.textContent = deal.store + " · " + deal.category;
  article.appendChild(meta);

  const prices = document.createElement("p");
  prices.className = "deal-prices";
  const sale = document.createElement("span");
  sale.className = "sale-price";
  sale.textContent = money(deal.price);
  const was = document.createElement("s");
  was.className = "was-price";
  was.textContent = money(deal.was);
  const save = document.createElement("span");
  save.className = "save-amount";
  save.textContent = "Save " + money(saved);
  prices.append(sale, document.createTextNode(" "), was, document.createTextNode(" "), save);
  article.appendChild(prices);

  const evidence = document.createElement("p");
  evidence.className = "deal-evidence";
  evidence.textContent = deal.evidence;
  article.appendChild(evidence);

  if (deal.note) {
    const note = document.createElement("p");
    note.className = "deal-note";
    note.textContent = deal.note;
    article.appendChild(note);
  }

  const foot = document.createElement("div");
  foot.className = "deal-foot";
  const link = document.createElement("a");
  link.className = "store-link";
  link.href = deal.url;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "View at " + deal.store + " ↗";
  const checked = document.createElement("span");
  checked.className = "checked-at";
  checked.textContent = "Checked 27 Nov 2026, 14:00 WIB";
  foot.append(link, checked);
  article.appendChild(foot);

  const source = document.createElement("p");
  source.className = "deal-source";
  source.textContent = "Price read from: " + deal.source;
  article.appendChild(source);

  return article;
}

// renderDeals replaces the grid contents with the given deals, or an empty
// message when nothing matches the filters.
export function renderDeals(grid, emptyNote, list) {
  grid.textContent = "";
  if (list.length === 0) {
    emptyNote.hidden = false;
    return;
  }
  emptyNote.hidden = true;
  for (const deal of list) grid.appendChild(dealCard(deal));
}

// renderCount writes "Showing X of Y deals" above the grid.
export function renderCount(countEl, shown, total) {
  countEl.textContent = "Showing " + shown + " of " + total + " deals";
}

// renderTopPicks fills the "best of the day" strip with the strongest deals:
// true lows first, then the biggest discounts, at most four.
export function renderTopPicks(strip, allDeals) {
  const rank = { "true-low": 0, strong: 1, routine: 2 };
  const picks = allDeals
    .slice()
    .sort((a, b) => rank[a.verdict] - rank[b.verdict] || discountPct(b) - discountPct(a))
    .slice(0, 4);
  strip.textContent = "";
  for (const deal of picks) {
    const chip = document.createElement("a");
    chip.className = "pick-chip";
    chip.href = "#deal-" + deal.id;
    const pct = discountPct(deal);
    chip.innerHTML = "";
    const name = document.createElement("strong");
    name.textContent = deal.title;
    const detail = document.createElement("span");
    detail.textContent = money(deal.price) + " · " + pct + "% off at " + deal.store;
    chip.append(name, detail);
    strip.appendChild(chip);
  }
}
