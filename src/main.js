import { Actor } from "apify";
import { runAppStore } from "./appstore.js";

await Actor.init();
const input = (await Actor.getInput()) || {};
const items = await runAppStore(input);
console.log(`Fetched ${items.length} App Store items.`);

const BATCH_SIZE = 25;
let pushed = 0;
for (let i = 0; i < items.length; i += BATCH_SIZE) {
  const batch = items.slice(i, i + BATCH_SIZE);
  const res = await Actor.pushData(batch, "appstore-item");
  pushed += batch.length;
  if (res?.eventChargeLimitReached) break;
}
await Actor.exit();
