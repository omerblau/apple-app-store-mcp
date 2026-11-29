import test from "node:test";
import assert from "node:assert/strict";
import { normalizeReviewsFeed, runAppStore } from "../src/appstore.js";

test("normalizeReviewsFeed parses iTunes RSS JSON cleanly", () => {
  const rows = normalizeReviewsFeed(
    {
      entry: [
        {
          id: { label: "r1" },
          author: { name: { label: "Alice" } },
          "im:rating": { label: "5" },
          "im:version": { label: "2.1" },
          title: { label: "Great app" },
          content: { label: "Works fast" },
          updated: { label: "2026-11-28T00:00:00Z" },
        },
      ],
    },
    "1232780281",
    "us"
  );
  assert.equal(rows.length, 1);
  assert.equal(rows[0].rating, 5);
  assert.equal(rows[0].author, "Alice");
});

test("live smoke test fetches Notion App Store reviews", async () => {
  const rows = await runAppStore({ mode: "reviews", appIds: ["1232780281"], maxPages: 1, maxResults: 5 });
  assert.ok(rows.length > 0, "Expected live App Store reviews");
  assert.ok(rows[0].reviewId && rows[0].title);
});
