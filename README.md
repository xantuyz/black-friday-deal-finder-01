# DealHound — Real Black Friday Deals 2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/xantuyz/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/xantuyz/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

[![make.fun](https://img.shields.io/badge/make.fun-black--friday--deal--finder--01-blue)](https://make.fun/c/black-friday-deal-finder-01)

DealHound is a static deal finder for Black Friday 2026: **22 real deals** across TVs, headphones, laptops, smart home, kitchen, gaming, wearables, toys and appliances — each checked by hand on Black Friday, 27 November 2026, against the named store or a deals source that names the store.

Every deal card shows the product, the store, the sale price, the usual price, the discount, how much you save, when the price was checked, where it was read, and an honest verdict — **NEW LOW** (lowest price ever tracked), **STRONG** (a big cut on a known brand) or **ROUTINE** (a real cut, but a small one). Search, category chips, store and minimum-discount filters, and four sort orders all work live, and every deal opens its own detail page with a price table and a "Why this is a real deal" note.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Or open `app/index.html` directly from any static server with `app/` at its root. No build step, no network requests: the deals live in `app/data.js`, the pages in `app/views.js`, and the search/filter/sort logic in `app/main.js`.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

## Method

Prices were read on 27 November 2026 (Black Friday) from the named store or from a deals source that names the store — MacRumors, 9to5Toys, AppleInsider, DealNews, CNN Underscored, Popular Science, ScreenRant and others. The site states the check time and the source on every deal. Prices can change or sell out; the store page is the final word.
