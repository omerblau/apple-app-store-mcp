# Apple App Store & Reviews Scraper (Zero Proxy)

Scrape **Apple App Store app metadata, star ratings, pricing, release versions, and paginated user reviews** across any country storefront (`us`, `gb`, `de`, `il`, `jp`, etc.) with **zero proxies**.

## Supported Modes
- **`search`:** Search iOS and macOS apps by keyword (`searchTerm`).
- **`lookup`:** Fetch full metadata for one or more Apple App IDs (`appIds`).
- **`reviews`:** Extract paginated customer reviews, star ratings, app versions, authors, and review bodies.

## Why Use This Actor?
- **Zero Proxy Cost:** Uses official Apple iTunes Search & Customer Reviews RSS JSON endpoints.
- **Multi-Country Storefronts:** Query any ISO-2 country storefront code (`us`, `gb`, `ca`, `au`, `il`, etc.).
- **Product & Competitor Intelligence:** Feed real user complaints, feature requests, and rating trends directly into LLMs or BI dashboards.

## Input Parameters
| Field | Type | Description |
|---|---|---|
| `mode` | String | `reviews`, `search`, or `lookup` |
| `appIds` | Array | Apple App Store numeric IDs (e.g. `["1232780281"]`) |
| `searchTerm` | String | Keyword for `search` mode |
| `country` | String | ISO-2 storefront country code (default `us`) |
| `sortBy` | String | `mostrecent` or `mosthelpful` |
| `maxPages` | Integer | Number of review pages per app (1–10) |
| `maxResults` | Integer | Maximum total items to return |

## Output Fields
Each review item includes `type`, `appId`, `country`, `reviewId`, `author`, `rating`, `version`, `title`, `content`, and `updatedAt`.

## Example Input
```json
{
  "mode": "reviews",
  "appIds": ["1232780281"],
  "country": "us",
  "maxPages": 1,
  "maxResults": 10
}
```

## MCP Server & REST API Integration
- **Actor ID:** `omerblau/apple-app-store-mcp`
- **Sync REST API:** `POST https://api.apify.com/v2/acts/omerblau~apple-app-store-mcp/run-sync-get-dataset-items?token=YOUR_TOKEN`

## Pay-Per-Event Pricing
- `$0.001` Actor start + `$0.001` per `appstore-item` returned.

## FAQ
**Where do I find an app's numeric ID?** In its App Store URL: `apps.apple.com/us/app/notion/id1232780281` -> `1232780281`.
