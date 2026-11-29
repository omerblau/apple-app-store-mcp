const USER_AGENT = "apple-app-store-mcp/1.0 (+https://apify.com)";

async function fetchJsonSafe(url) {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": USER_AGENT, Accept: "application/json" },
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export function normalizeApp(a) {
  return {
    type: "app",
    appId: String(a.trackId),
    bundleId: a.bundleId || "",
    name: a.trackName || "",
    developer: a.artistName || "",
    price: a.price ?? 0,
    currency: a.currency || "USD",
    rating: a.averageUserRating ?? null,
    ratingCount: a.userRatingCount ?? 0,
    version: a.version || "",
    primaryGenre: a.primaryGenreName || "",
    releaseDate: a.releaseDate || null,
    currentVersionReleaseDate: a.currentVersionReleaseDate || null,
    url: a.trackViewUrl || "",
    description: (a.description || "").slice(0, 600),
  };
}

export function normalizeReviewsFeed(feed, appId, country) {
  const entries = Array.isArray(feed?.entry) ? feed.entry : feed?.entry ? [feed.entry] : [];
  return entries
    .filter((e) => e && e.author && e["im:rating"])
    .map((e) => ({
      type: "review",
      appId: String(appId),
      country,
      reviewId: e.id?.label || "",
      author: e.author?.name?.label || "",
      rating: Number(e["im:rating"]?.label || 0),
      version: e["im:version"]?.label || "",
      title: e.title?.label || "",
      content: e.content?.label || "",
      updatedAt: e.updated?.label || null,
      voteCount: Number(e["im:voteCount"]?.label || 0),
    }));
}

export async function runAppStore({
  mode = "reviews",
  appIds = ["1232780281"],
  searchTerm = "ai notes",
  country = "us",
  sortBy = "mostrecent",
  maxPages = 2,
  maxResults = 100,
} = {}) {
  const cc = (country || "us").toLowerCase();
  const limit = Math.max(1, Math.min(Number(maxResults) || 100, 2000));

  if (mode === "search") {
    const data = await fetchJsonSafe(
      `https://itunes.apple.com/search?term=${encodeURIComponent(searchTerm)}&entity=software&country=${encodeURIComponent(cc)}&limit=${Math.min(limit, 200)}`
    );
    return (data?.results || []).map(normalizeApp).slice(0, limit);
  }

  const ids = (Array.isArray(appIds) ? appIds : [appIds]).map((x) => String(x).trim()).filter(Boolean);
  if (mode === "lookup") {
    const data = await fetchJsonSafe(
      `https://itunes.apple.com/lookup?id=${encodeURIComponent(ids.join(","))}&country=${encodeURIComponent(cc)}`
    );
    return (data?.results || []).map(normalizeApp).slice(0, limit);
  }

  const pages = Math.max(1, Math.min(Number(maxPages) || 2, 10));
  const all = [];
  for (const id of ids) {
    for (let p = 1; p <= pages; p++) {
      const url = `https://itunes.apple.com/${encodeURIComponent(cc)}/rss/customerreviews/page=${p}/id=${encodeURIComponent(id)}/sortby=${encodeURIComponent(sortBy)}/json`;
      const data = await fetchJsonSafe(url);
      const rows = normalizeReviewsFeed(data?.feed, id, cc);
      if (rows.length === 0) break;
      all.push(...rows);
      if (all.length >= limit) return all.slice(0, limit);
    }
  }
  return all.slice(0, limit);
}
