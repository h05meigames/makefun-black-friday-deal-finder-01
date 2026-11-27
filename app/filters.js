// Filtering and sorting for the deal list. Pure functions: given the deals and
// the current filter state, they return the deals to show, in order.

// discountPct returns the whole-number discount of a deal, computed from its
// two prices so the number on screen always matches the prices shown.
export function discountPct(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round((1 - deal.price / deal.was) * 100);
}

// verdictRank orders verdicts for "best deal first": a true low beats a
// strong deal, which beats a routine sale.
export function verdictRank(deal) {
  if (deal.verdict === "true-low") return 0;
  if (deal.verdict === "strong") return 1;
  return 2;
}

// applyFilters keeps the deals that match every active filter: free-text
// search over title and store, one category, one store, and a minimum
// discount. Empty filter values mean "no filter".
export function applyFilters(allDeals, state) {
  const query = (state.query || "").trim().toLowerCase();
  return allDeals.filter((deal) => {
    if (query) {
      const haystack = (deal.title + " " + deal.store + " " + deal.category).toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    if (state.category && state.category !== "All" && deal.category !== state.category) return false;
    if (state.store && state.store !== "All" && deal.store !== state.store) return false;
    if (state.minDiscount && discountPct(deal) < Number(state.minDiscount)) return false;
    if (state.verdictOnly === "true-low" && deal.verdict !== "true-low") return false;
    return true;
  });
}

// sortDeals orders a filtered list by the chosen sort key. "best" puts the
// strongest verdict first, then the biggest discount, then the lowest price.
export function sortDeals(list, sortKey) {
  const copy = list.slice();
  if (sortKey === "discount") {
    copy.sort((a, b) => discountPct(b) - discountPct(a) || a.price - b.price);
  } else if (sortKey === "price-asc") {
    copy.sort((a, b) => a.price - b.price);
  } else if (sortKey === "price-desc") {
    copy.sort((a, b) => b.price - a.price);
  } else if (sortKey === "savings") {
    copy.sort((a, b) => (b.was - b.price) - (a.was - a.price));
  } else {
    copy.sort(
      (a, b) =>
        verdictRank(a) - verdictRank(b) ||
        discountPct(b) - discountPct(a) ||
        a.price - b.price,
    );
  }
  return copy;
}

// money formats a dollar amount the way the site shows it everywhere.
export function money(amount) {
  return "$" + amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
