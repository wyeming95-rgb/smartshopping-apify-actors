# Cashback Rate Comparison — Rakuten, TopCashback & more

**Find which cashback site pays the most for any store, in the US, UK and Australia, in one run.**

Give it a list of stores (Nike, ASOS, Amazon, walmart.com…). It checks each one on the main cashback portals in each country and returns the current cashback rate on every portal that carries it, plus the **best rate per store per country**.

| Country | Portals |
|---|---|
| 🇺🇸 US | Rakuten, TopCashback, BeFrugal, Capital One Shopping, Mr. Rebates |
| 🇬🇧 UK | TopCashback |
| 🇦🇺 Australia | TopCashback, ShopBack |

## What you can do with it

- 💸 **Pay less:** see which portal pays the most before you buy.
- 📈 **Track rate changes:** schedule it daily and catch boosts such as "8% cash back, was 2%".
- 🧾 **Comparison sites and newsletters:** feed a cashback comparison table or a weekly "best cashback deals" post.
- 🤖 **AI shopping agents:** "Where do I get the most cashback at Nike?" as one tool call.

## Input

```json
{ "merchants": ["Nike", "ASOS", "Amazon"], "countries": ["US", "UK", "AU"] }
```

| Field | What it does | Default |
|---|---|---|
| `merchants` | Store names or domains | required |
| `countries` | `US`, `UK`, `AU` | all three |
| `portals` | Limit to specific portals | all |
| `includeNotListed` | Also return free rows for portals that don't carry the store | `false` |

## Output

One row per store per portal that carries it:

```json
{
  "merchant": "Nike",
  "matchedName": "Nike",
  "portal": "rakuten-us",
  "portalName": "Rakuten",
  "country": "US",
  "status": "ok",
  "rateText": "8%",
  "rateType": "percent",
  "rateValue": 8,
  "currency": null,
  "isUpTo": false,
  "previousRateText": "2%",
  "url": "https://www.rakuten.com/shop/nike",
  "checkedAt": "2026-09-27T09:00:00.000Z"
}
```

- `rateType` is `percent` or `fixed`. Fixed amounts carry a `currency` (USD, GBP, AUD).
- `isUpTo` marks "up to X%" rates, which vary by product category.
- `status` is `ok`, `paused` (the portal lists the store but cashback is temporarily unavailable), `rate-not-found`, `not-listed` or `error` (the portal could not be checked; `error` says why).

The `SUMMARY` record in the key-value store holds the best rate for each store in each country, and `unavailablePortals` names any portal that could not be checked in that run.

**TopCashback UK and AU (December 2026):** both sites currently refuse automated requests with a "Having trouble accessing TopCashback?" page, which they describe as a temporary security measure. Until they lift it, their rows come back as `error` with that reason, and you are not charged for them. TopCashback US and the other portals are not affected.

## Pricing

Pay per result: you are charged only for rates found. Portals that don't carry a store, or show no rate, are free.

## Notes

- Rates are read from each portal's public store pages; no logins.
- Rates change often, sometimes daily, so check `checkedAt`.
- Store names are matched to each portal's store page by name. If a store isn't found, try its domain (e.g. `marksandspencer.com`).

## Related Actors

- [Cashback Boost Monitor](https://apify.com/Smart-Shopping-Data/cashback-boost-monitor): alerts when cashback rates for your stores go up, go down or appear.
- [Rakuten Cashback Scraper](https://apify.com/Smart-Shopping-Data/rakuten-cashback-scraper): every Rakuten (US) store with its current rate.
- [TopCashback Scraper](https://apify.com/Smart-Shopping-Data/topcashback-scraper): every TopCashback store in the US, UK and Australia with its current rate.
- [Deal Scraper](https://apify.com/Smart-Shopping-Data/deal-community-scraper): the latest Slickdeals, hotukdeals and OzBargain deals, with keyword alerts.
- [Black Friday & Store Sales Tracker](https://apify.com/Smart-Shopping-Data/black-friday-sales-tracker): sales, coupon codes and Black Friday offers for any store (US, UK, AU), with the cashback on top.

## Support

Found a bug or need a portal added? Open an issue on the **Issues** tab.
