# Apple App Store & Reviews Scraper (Zero Proxy)

Scrape **Apple App Store app metadata, ratings, pricing, versions, and paginated user reviews** across any country storefront (`us`, `gb`, `de`, `il`, etc.) with **zero proxies**.

## Supported Modes
- **`search`:** Search iOS/macOS apps by keyword.
- **`lookup`:** Fetch full metadata for one or more Apple App IDs.
- **`reviews`:** Extract paginated user reviews, star ratings, app versions, and review text.

## Key Features
- **Zero Proxy Cost:** Direct official iTunes Search & RSS Review feeds.
- **Multi-Country Storefronts:** Query any ISO-2 country code.
- **Pay-Per-Event Pricing:** Only `$0.001` per app or review item returned.

## Example Input
```json
{
  "mode": "reviews",
  "appIds": ["389801252"],
  "country": "us",
  "maxPages": 2
}
```

## Use with AI Agents (MCP) & REST API
- **Actor ID:** `omerblau/apple-app-store-mcp`
- **Sync Run API:** `POST https://api.apify.com/v2/acts/omerblau~apple-app-store-mcp/run-sync-get-dataset-items?token=YOUR_TOKEN`
