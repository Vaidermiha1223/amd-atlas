const origin = "https://www.kns.ru";
const prefix = "/catalog/komplektuyuschie/videokarty/_graficheskij-protsessor_";

const cards = [
  ["RX 9070 XT", "9070-xt"], ["RX 9070", "9070"],
  ["RX 9070 GRE", "9070-gre"], ["RX 9060 XT 16 ГБ", "9060-xt", 16],
  ["RX 9060 XT 8 ГБ", "9060-xt", 8], ["RX 9060 XT LP", "9060-xt-lp"],
  ["RX 9060", "9060"], ["RX 9050 8 ГБ", "9050", 8],
  ["RX 9050 4 ГБ", "9050", 4], ["RX 7900 XTX", "7900-xtx"],
  ["RX 7900 XT", "7900-xt"], ["RX 7900 GRE", "7900-gre"], ["RX 7800 XT", "7800-xt"],
  ["RX 7700 XT", "7700-xt"], ["RX 7700", "7700"], ["RX 7600 XT", "7600-xt"],
  ["RX 7600", "7600"], ["RX 7400", "7400"]
];

const dateFormatter = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Moscow" });
export const priceDay = (date = new Date()) => dateFormatter.format(date);

export function parseOffers(html) {
  const offers = [];
  for (const [, fields] of html.matchAll(/<div\b[^>]*itemprop="offers"[^>]*>([\s\S]*?)(?=<div\b)/gi)) {
    const path = fields.match(/itemprop="url"\s+content="(\/product\/[a-z0-9-]+\/)"/i)?.[1];
    const amount = Number(fields.match(/itemprop="price"\s+content="(\d+)"/i)?.[1]);
    const inStock = /itemprop="availability"[^>]*schema\.org\/InStock"/i.test(fields);
    const newItem = /itemprop="itemCondition"[^>]*schema\.org\/NewCondition"/i.test(fields);
    if (path && Number.isFinite(amount) && amount > 0 && inStock && newItem && /itemprop="priceCurrency"\s+content="RUB"/i.test(fields)) {
      offers.push({ path, amount });
    }
  }
  return offers;
}

function matches(path, slug, vram) {
  const rx = path.match(/-rx-(\d{4})(?:-(xtx|xt|gre)(?=-|\/))?(-lp(?=-|\/))?/i);
  if (!rx) return false;
  const chip = [rx[1], rx[2], rx[3]?.slice(1)].filter(Boolean).join("-").toLowerCase();
  return chip === slug && (!vram || new RegExp("-" + vram + "(?:gb|g)(?:-|/)", "i").test(path));
}

async function loadCategory(path, fetchPage, maxPages) {
  const offers = new Map();
  for (let page = 1; page <= maxPages; page++) {
    const url = origin + path + (page === 1 ? "" : "page" + page + "/");
    const response = await fetchPage(url, {
      headers: { Accept: "text/html" },
      signal: AbortSignal.timeout(6500)
    });
    if (!response.ok || (response.url && new URL(response.url).pathname !== new URL(url).pathname)) break;
    const html = await response.text();
    for (const offer of parseOffers(html)) offers.set(offer.path, offer.amount);
    if (!/<link\b[^>]*rel="next"/i.test(html)) break;
  }
  return offers;
}


const marketOrigin = "https://www.gpuprices.ru";
const alternateModels = new Set(["7900-xtx","7900-xt","7900-gre","7800-xt","7700-xt","7600-xt","9070-xt","9070","9070-gre","9060-xt"]);


function marketOffers(html, slug) {
  const rows = html.match(/<article class="home-table__row"[^>]*>[\s\S]*?<\/article>/gi) ?? [];
  const offers = new Map();
  for (const row of rows) {
    const product = row.match(/href="([^"#]+)"[^>]*>\s*<strong\b[^>]*>([^<]+)<\/strong>/i);
    const shop = row.match(/data-label="Магазин">\s*([^<]+)</i)?.[1]?.trim();
    const amount = Number(row.match(/data-label="Цена">\s*([\d\s\u00a0\u202f]+)\s*₽/i)?.[1]?.replace(/\s/g, ""));
    if (!product || !shop || !Number.isFinite(amount) || amount <= 0 || /^(?:kns|кнс)$/i.test(shop)) continue;
    const [, path, name] = product;
    const chip = name.match(/\bRX[\s-]*(\d{4})[\s-]*(XTX|XT|GRE)?(?![a-z])/i);
    if (!chip || [chip[1], chip[2]?.toLowerCase()].filter(Boolean).join("-") !== slug) continue;
    offers.set(path + "|" + shop, { name, amount });
  }
  return [...offers.values()];
}

async function marketPrices(slug, models, fetchPage, now) {
  const url = marketOrigin + "/series/rx-" + slug;
  const response = await fetchPage(url, { headers: { Accept: "text/html" }, signal: AbortSignal.timeout(5000) });
  if (!response.ok || (response.url && new URL(response.url).pathname.replace(/\/$/, "") !== new URL(url).pathname)) return {};
  const offers = marketOffers(await response.text(), slug);
  const results = {};
  for (const [name, , vram] of models) {
    const matching = offers.filter(offer =>
      !vram || new RegExp("\\b" + vram + "\\s*(?:GB|ГБ)(?=[^a-zа-я]|$)", "i").test(offer.name)
    );
    if (!matching.length) continue;
    results[name] = {
      sum: matching.reduce((sum, offer) => sum + offer.amount, 0),
      count: matching.length, source: "GpuPrices", url, date: priceDay(now)
    };
  }
  return results;
}

async function collectCpuPrices(fetchPage, now) {
  const root = "/catalog/komplektuyuschie/protsessory/amd/";
  const prices = {};
  await Promise.all(["am4", "am5"].map(async socket => {
    const path = root + "_socket_" + socket + "/";
    try {
      const offers = await loadCategory(path, fetchPage, 3);
      const grouped = new Map();
      for (const [product, amount] of offers) {
        const match = product.match(/\/product\/processor-amd-ryzen-([3579])-([a-z0-9]+)(?:-|\/)/i);
        if (!match) continue;
        const name = "Ryzen " + match[1] + " " + match[2].toUpperCase();
        if (!grouped.has(name)) grouped.set(name, []);
        grouped.get(name).push(amount);
      }
      for (const [name, values] of grouped) {
        prices[name] = {
          average: Math.round(values.reduce((sum, amount) => sum + amount, 0) / values.length),
          count: values.length, source: "KNS", url: origin + path, date: priceDay(now)
        };
      }
    } catch {
      // Retain last successful data for an unavailable socket category.
    }
  }));
  return prices;
}


export async function collectPrices(fetchPage = fetch, now = new Date()) {
  const groups = new Map();
  for (const card of cards) {
    const slug = card[1];
    if (!groups.has(slug)) groups.set(slug, []);
    groups.get(slug).push(card);
  }
  const cpuPricesPromise = collectCpuPrices(fetchPage, now);
  const prices = {};
  const pending = [...groups.entries()];
  while (pending.length) {
    await Promise.all(pending.splice(0, 4).map(async ([slug, models]) => {
      try {
        const offers = await loadCategory(prefix + "rx-" + slug + "/", fetchPage, 2);
        for (const [model, , vram] of models) {
          const matching = [...offers].filter(([path]) => matches(path, slug, vram));
          if (!matching.length) continue;
          const sum = matching.reduce((total, [, amount]) => total + amount, 0);
          prices[model] = {
            average: Math.round(sum / matching.length), sum,
            count: matching.length,
            source: "KNS",
            url: origin + prefix + "rx-" + slug + "/",
            date: priceDay(now)
          };
        }
      } catch {
        // A failed category does not remove its last successful price.
      }
      if (alternateModels.has(slug)) {
        try {
          const secondary = await marketPrices(slug, models, fetchPage, now);
          for (const [name, listing] of Object.entries(secondary)) {
            const primary = prices[name];
            const count = (primary?.count ?? 0) + listing.count;
            prices[name] = {
              average: Math.round(((primary?.sum ?? 0) + listing.sum) / count),
              count, source: primary ? "KNS + GpuPrices" : listing.source,
              url: primary?.url ?? listing.url,
              additionalUrl: primary ? listing.url : undefined,
              date: listing.date
            };
          }
        } catch {
          // KNS results remain usable if the second catalog is unavailable.
        }
      }
      for (const [name] of models) if (prices[name]) delete prices[name].sum;

    }));
  }
  return { date: priceDay(now), updatedAt: now.toISOString(), prices, cpuPrices: await cpuPricesPromise };
}
