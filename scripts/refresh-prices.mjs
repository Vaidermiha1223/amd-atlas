import { readFile, writeFile } from "node:fs/promises";
import { collectPrices } from "./prices.mjs";

const destination = new URL("../public/prices.json", import.meta.url);
const previous = JSON.parse(await readFile(destination, "utf8"));
const fresh = await collectPrices();

if (Object.keys(fresh.prices).length || Object.keys(fresh.cpuPrices).length) {
  fresh.prices = { ...previous.prices, ...fresh.prices };
  fresh.cpuPrices = { ...previous.cpuPrices, ...fresh.cpuPrices };
  await writeFile(destination, JSON.stringify(fresh, null, 2) + "\n");
  console.log("Price data saved for " + Object.keys(fresh.prices).length + " models.");
} else {
  console.log("::warning::KNS returned no usable offers. Keeping the last verified snapshot.");
}
