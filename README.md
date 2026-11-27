[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/h05meigames/makefun-black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/h05meigames/makefun-black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# DealBeacon — Black Friday 2026 Deal Finder

An entry for the [black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01) bounty on make.fun.

DealBeacon lists **37 real Black Friday 2026 deals** from Amazon, Best Buy and Walmart. Every deal was found and checked in one session on **27 November 2026** (prices read 13:40–14:00 WIB): the price was read at the store named, or in a deals roundup that names the store and the price. Each card shows the product, the store, the sale price, the usual price, the discount, a link to the product at the store, when the price was checked, and where it was read — plus an honest verdict:

- **True low** — the source calls it the lowest price ever, or the lowest of the year.
- **Strong deal** — a deep, real cut on the usual price.
- **Routine sale** — a small cut on a product that is often discounted.

## What it does

- Search across products, stores and categories.
- Filter by category (Tech, TVs, Home, Kitchen, Gaming), store, minimum discount, and true lows only.
- Sort by best deal first, biggest discount, biggest saving in dollars, or price.
- A "Best of the day" strip up top: true lows first, then the biggest discounts.
- Works on desktop and on a phone; no build step, no network request at runtime — the deals are data in `app/deals.js`.

## Run it

Serve `app/` with any static server and open `index.html`:

```sh
cd app && python3 -m http.server 8080
```

## How the deals were checked

See [RESEARCH.md](RESEARCH.md) for the full list of deals, their sources, and the check time for each.

https://make.fun/r/0ene8b3q
