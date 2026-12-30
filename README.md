<p align="center">
  <a href="https://www.zaltrack.dev?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=zalando-price-alerts-api"><img src="images/banner.png" alt="Zalando Price Alerts API by ZalTrack" width="100%"></a>
</p>

# Zalando Price Alerts API

[![Get API key](https://img.shields.io/badge/ZalTrack-Get%20an%20API%20key-111827)](https://www.zaltrack.dev/signup?utm_source=github&utm_medium=referral&utm_campaign=zalando-price-alerts-api) [![API docs](https://img.shields.io/badge/Docs-API%20reference-0EA5E9)](https://www.zaltrack.dev/docs?utm_source=github&utm_medium=referral&utm_campaign=zalando-price-alerts-api) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

The **ZalTrack Zalando Price Alerts API** adds a product with a target price and changes its alerts later. ZalTrack emails the account owner when the price drops, reaches the target or the product is back in stock.

- **Track a Product with a Target Price** — Adds an article reference or a Zalando link to your watchlist.
- **Change Alerts** — Target price, drop alerts, check interval, or pause.

Use it to add price alerts to your own product, to buy during sales or to watch restocks of a size.

| Endpoint | Request | Cost |
|---|---|---|
| [Track a Product with a Target Price](#track-a-product-with-a-target-price) | `POST /products` | 1 credit per price check |
| [Change Alerts](#change-alerts) | `PATCH /products/{id}` | No credit |

## Table of contents

- [How it works](#how-it-works)
- [Track a Product with a Target Price](#track-a-product-with-a-target-price)
- [Change Alerts](#change-alerts)
- [Code examples in other languages](#code-examples-in-other-languages)
- [Use cases](#use-cases)
- [Why ZalTrack?](#why-zaltrack)
- [FAQ](#faq)
- [Official SDKs](#official-sdks)
- [Related repositories](#related-repositories)
- [Support](#support)

## How it works

1. **[Create a ZalTrack account](https://www.zaltrack.dev/signup?utm_source=github&utm_medium=referral&utm_campaign=zalando-price-alerts-api)** and copy your API key from [your account](https://www.zaltrack.dev/app?utm_source=github&utm_medium=referral&utm_campaign=zalando-price-alerts-api#api).
2. **Call `https://www.zaltrack.dev/api/v1`** with the header `Authorization: Bearer YOUR_API_KEY`.
3. **Use the result** in your app, or let ZalTrack email you when a price moves.

```bash
export ZALTRACK_API_KEY="your-api-key"
pip install requests        # Python
# TypeScript: Node.js 18+ (native fetch), run with `npx tsx file.ts`
```

## Track a Product with a Target Price

Adds an article reference or a Zalando link to your watchlist. A reference alone works only for an article ZalTrack already knows (a search result, or one added by its link before): otherwise send its link. The first check runs in the background within seconds (checking is true until then): poll GET /products/{id}, or send wait: true to get the answer once it's done (up to 45 seconds). Each price check of a tracked product costs 1 credit; a product checked daily uses about 30 credits a month. Each alert email costs 60 credits on the free plan, 20 with credit packs, 10 on Starter, 3 on Pro, 1 on Business; without enough credits, the alert isn't sent. Without credits the product is added and its first check waits. What Zalando answers shows on the product (last_error), never as an error here. Adding a product you already track returns it unchanged, with status 200.

`POST https://www.zaltrack.dev/api/v1/products` · **1 credit per price check** · [API reference](https://www.zaltrack.dev/docs?utm_source=github&utm_medium=referral&utm_campaign=zalando-price-alerts-api)

### Request parameters

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `product` | body | string | ✅ | article reference (NI112N022-A11) or Zalando product link. A reference alone works only for an article ZalTrack already knows (a search result, or one added by its link before): otherwise send its link. |
| `marketplace` | body | string (`de`, `fr`, `it`, `es`, `co.uk`, `nl`) | — | Zalando store, e.g. de for zalando.de. A product link sets it on its own. |
| `target_price` | body | number | — | Email the owner when the price goes at or below this amount (on the free plan, for the first 5 products with an alert). null removes it. |
| `interval_minutes` | body | integer (`5`, `30`, `60`, `360`, `720`, `1440`) | — | Minutes between two checks (1440 = daily). Checks faster than daily need a plan or a credit pack: every 60 minutes with a pack or Starter, 30 with Pro, 5 with Business. |
| `wait` | body | boolean | — | Answer once the first check is done (up to 45 seconds). Counts as a history read (600 per hour). |

### Python example

```python
import os

import requests

API_KEY = os.environ["ZALTRACK_API_KEY"]
HEADERS = {"Authorization": f"Bearer {API_KEY}"}

response = requests.post(
    "https://www.zaltrack.dev/api/v1/products",
    headers=HEADERS,
    json={'product': 'https://www.zalando.fr/nike-sportswear-air-force-1-07-baskets-basses-white-ni112n022-a11.html', 'target_price': 85},
    timeout=120,
)
response.raise_for_status()

data = response.json()
print(data)
```

### TypeScript example

```typescript
type TrackAProductWithATargetPrice = {
  product_id?: string;
  article_id?: string;
  marketplace?: string;
  url?: string;
  title?: string;
  image?: string;
  brand?: string;
  currency?: string;
  price?: number;
  first_price?: number;
  lowest_price?: number;
  highest_price?: number;
  in_stock?: boolean;
  stock?: string;
  coupon?: string;
  seller?: string;
  best_sellers_rank?: string;
  target_price?: number;
  alert_on_drop?: boolean;
  alerts_paused?: boolean;
  interval_minutes?: number;
  status?: string;
  pause_reason?: string;
  last_error?: string;
  found_on?: string[];
  [key: string]: unknown;
};

const headers = { Authorization: `Bearer ${process.env.ZALTRACK_API_KEY!}`, "Content-Type": "application/json" };

const response = await fetch("https://www.zaltrack.dev/api/v1/products", {
  method: "POST",
  headers,
  body: JSON.stringify({
  "product": "https://www.zalando.fr/nike-sportswear-air-force-1-07-baskets-basses-white-ni112n022-a11.html",
  "target_price": 85
}),
});
if (!response.ok) throw new Error(`HTTP ${response.status}: ${await response.text()}`);

const data = (await response.json()) as TrackAProductWithATargetPrice;
console.log(data);
```

### Output example

Example response from the API reference, abridged.

```json
{
  "product_id": "8f0b3c7e-2a4d-4e51-9c1a-6d2f1b9e7a30",
  "article_id": "NI112N022-A11",
  "marketplace": "de",
  "url": "https://www.zaltrack.dev/go/NI112N022-A11?m=de",
  "title": "Nike Sportswear Trainers",
  "image": "https://img01.ztat.net/article/spp-media-p1/0a1b2c3d4e5f/NI112N022-A11.jpg",
  "brand": "Nike Sportswear",
  "currency": "EUR",
  "price": 99.95,
  "first_price": 119.95,
  "lowest_price": 89.95,
  "highest_price": 119.95,
  "in_stock": true,
  "stock": "In stock",
  "coupon": null,
  "seller": "example",
  "best_sellers_rank": null,
  "target_price": 85,
  "alert_on_drop": true,
  "alerts_paused": false,
  "interval_minutes": 1440,
  "status": "active",
  "pause_reason": null,
  "last_error": null,
  "found_on": []
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `product_id` | string | Id of this watchlist entry |
| `article_id` | string | Zalando's article reference (NI112N022-A11): one article is one color, and every size of it shares that reference and its price |
| `marketplace` | string | Zalando store |
| `url` | string | Product page on Zalando |
| `title` | string | null until the first check |
| `image` | string | Main product image |
| `brand` | string | Brand shown by Zalando |
| `currency` | string | ISO code, e.g. USD, EUR, JPY |
| `price` | number | Latest price; null when there is no offer |
| `first_price` | number | Price at the first check. It starts over, like lowest_price and highest_price, if the price's currency changes. A price the store converted to another currency  |
| `lowest_price` | number | Lowest price seen |
| `highest_price` | number | Highest price seen |
| `in_stock` | boolean | null until the first check |
| `stock` | string | Zalando's availability text |
| `coupon` | string | Always null: Zalando pages show no coupons |
| `seller` | string | Seller of the offer shown (Buy Box) |
| `best_sellers_rank` | string | Always null: Zalando has no Best Sellers Rank |
| `target_price` | number | Alert threshold |
| `alert_on_drop` | boolean | Email when the price drops or the product is back in stock (on the free plan, for the first 5 products with an alert) |
| `alerts_paused` | boolean | true when the product has an alert set (alert_on_drop or target_price) but no email goes: past the free plan's 5 products with an alert. A plan or a credit pack |
| `interval_minutes` | integer | Minutes between two checks |
| `status` | string | Paused products aren't checked |
| `pause_reason` | string | Who paused it: user (you, resumed with paused: false) or team (our team: only we resume it, write to us; paused: false answers paused_by_team). null while activ |
| `last_error` | string | Why the last check didn't go through, if it didn't |
| `found_on` | string[] | Always empty: there is no other marketplace to find it on |

## Change Alerts

Target price, drop alerts, check interval, or pause. Send only what changes. On the free plan, alerts (price drop, back in stock, target price) email for the first 5 products added among the active ones with an alert set; the others stay tracked, without emails (alerts_paused: true), until one of those has its alert turned off or is paused. A plan or a credit pack alerts on every product. alert_on_drop and target_price can be set on any product either way.

`PATCH https://www.zaltrack.dev/api/v1/products/{id}` · **No credit** · [API reference](https://www.zaltrack.dev/docs?utm_source=github&utm_medium=referral&utm_campaign=zalando-price-alerts-api)

### Request parameters

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `id` | path | string | ✅ | product_id returned when the product was added |
| `target_price` | body | number | — | Email the owner when the price goes at or below this amount (on the free plan, for the first 5 products with an alert). null removes it. |
| `interval_minutes` | body | integer (`5`, `30`, `60`, `360`, `720`, `1440`) | — | Minutes between two checks (1440 = daily). Checks faster than daily need a plan or a credit pack: every 60 minutes with a pack or Starter, 30 with Pro, 5 with Business. |
| `alert_on_drop` | body | boolean | — | Email when the price drops or the product is back in stock (on the free plan, for the first 5 products with an alert) |
| `paused` | body | boolean | — | Stop checking (and charging) for now; false resumes, unless our team paused it (paused_by_team) |

### Python example

```python
import os

import requests

API_KEY = os.environ["ZALTRACK_API_KEY"]
HEADERS = {"Authorization": f"Bearer {API_KEY}"}

response = requests.patch(
    "https://www.zaltrack.dev/api/v1/products/8f0b3c7e-2a4d-4e51-9c1a-6d2f1b9e7a30",
    headers=HEADERS,
    json={'target_price': 79.95, 'alert_on_drop': True},
    timeout=120,
)
response.raise_for_status()

data = response.json()
print(data)
```

### TypeScript example

```typescript
type ChangeAlerts = {
  product_id?: string;
  article_id?: string;
  marketplace?: string;
  url?: string;
  title?: string;
  image?: string;
  brand?: string;
  currency?: string;
  price?: number;
  first_price?: number;
  lowest_price?: number;
  highest_price?: number;
  in_stock?: boolean;
  stock?: string;
  coupon?: string;
  seller?: string;
  best_sellers_rank?: string;
  target_price?: number;
  alert_on_drop?: boolean;
  alerts_paused?: boolean;
  interval_minutes?: number;
  status?: string;
  pause_reason?: string;
  last_error?: string;
  found_on?: string[];
  [key: string]: unknown;
};

const headers = { Authorization: `Bearer ${process.env.ZALTRACK_API_KEY!}`, "Content-Type": "application/json" };

const response = await fetch("https://www.zaltrack.dev/api/v1/products/8f0b3c7e-2a4d-4e51-9c1a-6d2f1b9e7a30", {
  method: "PATCH",
  headers,
  body: JSON.stringify({
  "target_price": 79.95,
  "alert_on_drop": true
}),
});
if (!response.ok) throw new Error(`HTTP ${response.status}: ${await response.text()}`);

const data = (await response.json()) as ChangeAlerts;
console.log(data);
```

### Output example

Example response from the API reference, abridged.

```json
{
  "product_id": "8f0b3c7e-2a4d-4e51-9c1a-6d2f1b9e7a30",
  "article_id": "NI112N022-A11",
  "marketplace": "de",
  "url": "https://www.zaltrack.dev/go/NI112N022-A11?m=de",
  "title": "Nike Sportswear Trainers",
  "image": "https://img01.ztat.net/article/spp-media-p1/0a1b2c3d4e5f/NI112N022-A11.jpg",
  "brand": "Nike Sportswear",
  "currency": "EUR",
  "price": 99.95,
  "first_price": 119.95,
  "lowest_price": 89.95,
  "highest_price": 119.95,
  "in_stock": true,
  "stock": "In stock",
  "coupon": null,
  "seller": "example",
  "best_sellers_rank": null,
  "target_price": 85,
  "alert_on_drop": true,
  "alerts_paused": false,
  "interval_minutes": 1440,
  "status": "active",
  "pause_reason": null,
  "last_error": null,
  "found_on": []
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `product_id` | string | Id of this watchlist entry |
| `article_id` | string | Zalando's article reference (NI112N022-A11): one article is one color, and every size of it shares that reference and its price |
| `marketplace` | string | Zalando store |
| `url` | string | Product page on Zalando |
| `title` | string | null until the first check |
| `image` | string | Main product image |
| `brand` | string | Brand shown by Zalando |
| `currency` | string | ISO code, e.g. USD, EUR, JPY |
| `price` | number | Latest price; null when there is no offer |
| `first_price` | number | Price at the first check. It starts over, like lowest_price and highest_price, if the price's currency changes. A price the store converted to another currency  |
| `lowest_price` | number | Lowest price seen |
| `highest_price` | number | Highest price seen |
| `in_stock` | boolean | null until the first check |
| `stock` | string | Zalando's availability text |
| `coupon` | string | Always null: Zalando pages show no coupons |
| `seller` | string | Seller of the offer shown (Buy Box) |
| `best_sellers_rank` | string | Always null: Zalando has no Best Sellers Rank |
| `target_price` | number | Alert threshold |
| `alert_on_drop` | boolean | Email when the price drops or the product is back in stock (on the free plan, for the first 5 products with an alert) |
| `alerts_paused` | boolean | true when the product has an alert set (alert_on_drop or target_price) but no email goes: past the free plan's 5 products with an alert. A plan or a credit pack |
| `interval_minutes` | integer | Minutes between two checks |
| `status` | string | Paused products aren't checked |
| `pause_reason` | string | Who paused it: user (you, resumed with paused: false) or team (our team: only we resume it, write to us; paused: false answers paused_by_team). null while activ |
| `last_error` | string | Why the last check didn't go through, if it didn't |
| `found_on` | string[] | Always empty: there is no other marketplace to find it on |

## Code examples in other languages

Ready-to-run examples live in [`examples/`](examples); each reads your key from `ZALTRACK_API_KEY`.

| Language | `create-alert` | `update-alert` |
|---|---|---|
| cURL (Bash) | [create_alert.sh](examples/curl/create_alert.sh) | [update_alert.sh](examples/curl/update_alert.sh) |
| PHP | [create_alert.php](examples/php/create_alert.php) | [update_alert.php](examples/php/update_alert.php) |
| C# | [CreateAlert.cs](examples/csharp/CreateAlert.cs) | [UpdateAlert.cs](examples/csharp/UpdateAlert.cs) |
| Go | [create_alert.go](examples/go/create_alert.go) | [update_alert.go](examples/go/update_alert.go) |
| Java | [CreateAlertExample.java](examples/java/CreateAlertExample.java) | [UpdateAlertExample.java](examples/java/UpdateAlertExample.java) |
| Ruby | [create_alert.rb](examples/ruby/create_alert.rb) | [update_alert.rb](examples/ruby/update_alert.rb) |
| Node.js | [create_alert.mjs](examples/nodejs/create_alert.mjs) | [update_alert.mjs](examples/nodejs/update_alert.mjs) |

## Use cases

- **Target prices** — Get an email once a product reaches the price you want to pay.
- **Drop alerts** — Hear about every price drop with `alert_on_drop`.
- **Restocks** — Know when a product is back in stock.

## Why ZalTrack?

- **A watchlist that runs on its own** — each product is checked on schedule, from every 5 minutes to every 24 hours depending on the plan.
- **Price history for any article** — read every price ZalTrack has seen, free and without tracking the product.
- **Alerts by email** — price drops, target prices and products back in stock.
- **Pay for what you check** — each price check costs 1 credit (about 30 credits a month for a product checked daily) and failed checks are refunded. Free for 50 products.
- **Use it your way** — the same API key works with the REST API, the MCP server and the Chrome extension.
- **Copy-paste examples** — Python and TypeScript in each README, 7 more languages in `examples/`.

## FAQ

### How do I authenticate?

[Create a ZalTrack account](https://www.zaltrack.dev/signup?utm_source=github&utm_medium=referral&utm_campaign=zalando-price-alerts-api), copy your API key from [your account](https://www.zaltrack.dev/app?utm_source=github&utm_medium=referral&utm_campaign=zalando-price-alerts-api#api) and send it as `Authorization: Bearer YOUR_API_KEY` with every request to `https://www.zaltrack.dev/api/v1`. Keys start with `zal_`.

### How much does it cost?

`POST /products`: 1 credit per price check, `PATCH /products/{id}`: No credit. ZalTrack is free for 50 products; a product checked daily uses about 30 credits a month and failed checks are refunded. See [ZalTrack pricing](https://www.zaltrack.dev/pricing?utm_source=github&utm_medium=referral&utm_campaign=zalando-price-alerts-api).

### Who receives the alerts?

The owner of the account, by email. Each alert email costs 60 credits on the free plan, 20 with credit packs, 10 on Starter, 3 on Pro, 1 on Business; without enough credits, the alert isn't sent. On the free plan, alerts email for the first 5 products with an alert set; a plan or a credit pack alerts on every product.

### How do I remove a target price?

Send `"target_price": null` with `PATCH /products/{id}`.

### Which Zalando stores are supported?

28: zalando.de (`de`), zalando.fr (`fr`), zalando.it (`it`), zalando.es (`es`), zalando.co.uk (`co.uk`), and `nl`, `be`, `at`, `ch`, `pl`, `se`, `dk`, `no`, `fi`, `ie`, `pt`, `cz`, `sk`, `hu`, `ro`, `si`, `hr`, `bg`, `gr`, `lt`, `lv`, `ee` and `lu`, each in its own currency.

### Where do I find the article reference?

It is the code at the end of a Zalando product link, like `NI112N022-A11`. A reference alone works only for an article ZalTrack already knows (a search result, or one added by its link before): otherwise send the link.

### Which languages are supported?

Any language that can make an HTTP request. This README shows Python and TypeScript; the [`examples/`](examples) folder contains cURL, PHP, C#, Go, Java, Ruby and Node.js.

## Official SDKs

Use ZalTrack from your own language with a typed client:

| SDK | Package | Install |
| --- | --- | --- |
| Node.js | [`@zaltrack/sdk`](https://www.npmjs.com/package/@zaltrack/sdk) | `npm install @zaltrack/sdk` |
| Python | [`zaltrack`](https://pypi.org/project/zaltrack/) | `pip install zaltrack` |
| Go | [`zaltrack-go`](https://pkg.go.dev/github.com/zaltrackdev/zaltrack-go) | `go get github.com/zaltrackdev/zaltrack-go` |
| .NET | [`ZalTrack`](https://www.nuget.org/packages/ZalTrack) | `dotnet add package ZalTrack` |
| Ruby | [`zaltrack`](https://rubygems.org/gems/zaltrack) | `gem install zaltrack` |
| PHP | [`zaltrack/sdk`](https://packagist.org/packages/zaltrack/sdk) | `composer require zaltrack/sdk` |
| Java | [`zaltrack-java`](https://github.com/zaltrackdev/zaltrack-java) | build from source, see its README |
| CLI | [`@zaltrack/cli`](https://www.npmjs.com/package/@zaltrack/cli) | `npm install -g @zaltrack/cli` |
| MCP server | [`@zaltrack/mcp`](https://www.npmjs.com/package/@zaltrack/mcp) | `npx -y @zaltrack/mcp` |

## Related repositories

- [Zalando Price Tracker API](https://github.com/zaltrackdev/zalando-price-tracker-api)
- [Zalando Price History API](https://github.com/zaltrackdev/zalando-price-history-api)
- [Zalando Search API](https://github.com/zaltrackdev/zalando-search-api)
- [All ZalTrack repositories](https://github.com/zaltrackdev)

## Support

- 📚 Read the [API reference](https://www.zaltrack.dev/docs?utm_source=github&utm_medium=referral&utm_campaign=zalando-price-alerts-api).
- ✉️ Write to [contact@zaltrack.dev](mailto:contact@zaltrack.dev).
- 🔑 [Get your API key](https://www.zaltrack.dev/signup?utm_source=github&utm_medium=referral&utm_campaign=zalando-price-alerts-api).

---

<p align="center">
  <a href="https://www.zaltrack.dev?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=zalando-price-alerts-api">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="images/logo-dark.svg">
      <img src="images/logo.svg" alt="ZalTrack" height="28">
    </picture>
  </a>
  <br>
  <sub>Built by <a href="https://www.zaltrack.dev?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=zalando-price-alerts-api">ZalTrack</a>. Examples are released under the MIT license.</sub>
</p>
