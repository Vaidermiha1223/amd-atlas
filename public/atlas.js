"use strict";

const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");

const graphics = [
  ["RX 9070 XT", "9000", 64, 16, 256, 304],
  ["RX 9070", "9000", 56, 16, 256, 220],
  ["RX 9070 GRE", "9000", 48, 12, 192, 220],
  ["RX 9060 XT 16 ГБ", "9000", 32, 16, 128, 160],
  ["RX 9060 XT 8 ГБ", "9000", 32, 8, 128, 150],
  ["RX 9060 XT LP", "9000", 32, 16, 128, "до 140"],
  ["RX 9060", "9000", 28, 8, 128, 132],
  ["RX 9050 8 ГБ", "9000", 16, 8, 128, 92],
  ["RX 9050 4 ГБ", "9000", 16, 4, 64, 92],
  ["RX 7900 XTX", "7000", 96, 24, 384, 355],
  ["RX 7900 XT", "7000", 84, 20, 320, 315],
  ["RX 7900 GRE", "7000", 80, 16, 256, 260],
  ["RX 7800 XT", "7000", 60, 16, 256, 263],
  ["RX 7700 XT", "7000", 54, 12, 192, 245],
  ["RX 7700", "7000", 40, 16, 256, 263],
  ["RX 7600 XT", "7000", 32, 16, 128, 190],
  ["RX 7600", "7000", 32, 8, 128, 165],
  ["RX 7400", "7000", 28, 8, 128, 55]
];

const processors = [
  ["Ryzen 9 9950X3D2", "AM5", "Zen 5", "16 / 32", 192, 5.6],
  ["Ryzen 9 9950X3D", "AM5", "Zen 5", "16 / 32", 128, 5.7],
  ["Ryzen 9 9900X3D", "AM5", "Zen 5", "12 / 24", 128, 5.5],
  ["Ryzen 7 9850X3D", "AM5", "Zen 5", "8 / 16", 96, 5.6],
  ["Ryzen 7 9800X3D", "AM5", "Zen 5", "8 / 16", 96, 5.2],
  ["Ryzen 5 9600X3D", "AM5", "Zen 5", "6 / 12", null, null],
  ["Ryzen 9 7950X3D", "AM5", "Zen 4", "16 / 32", 128, 5.7],
  ["Ryzen 9 7900X3D", "AM5", "Zen 4", "12 / 24", 128, 5.6],
  ["Ryzen 7 7800X3D", "AM5", "Zen 4", "8 / 16", 96, 5.0],
  ["Ryzen 7 7700X3D", "AM5", "Zen 4", "8 / 16", 96, 4.5],
  ["Ryzen 5 7600X3D", "AM5", "Zen 4", "6 / 12", 96, 4.7],
  ["Ryzen 5 7500X3D", "AM5", "Zen 4", "6 / 12", 96, 4.5],
  ["Ryzen 7 5800X3D", "AM4", "Zen 3", "8 / 16", 96, 4.5],
  ["Ryzen 7 5700X3D", "AM4", "Zen 3", "8 / 16", 96, 4.1],
  ["Ryzen 5 5600X3D", "AM4", "Zen 3", "6 / 12", 96, 4.4],
  ["Ryzen 5 5500X3D", "AM4", "Zen 3", "6 / 12", 96, 4.0]
];

const milestones = [
  ["1969", "Основание AMD", "Джерри Сандерс и его коллеги основали Advanced Micro Devices в Калифорнии. Компания начинала с интегральных микросхем."],
  ["1975–1997", "Am9080, Am386 и K6", "От совместимого с Intel 8080 Am9080 компания пришла к семейству Am386, затем к Am486, K5 и K6 для настольных ПК."],
  ["1999–2003", "Athlon, Opteron и AMD64", "Athlon на архитектуре K7 стал новым флагманом AMD. В 2003 году серверный Opteron и настольный Athlon 64 вывели AMD64 на рынок."],
  ["2006", "Приобретение ATI", "Radeon и профессиональная графика ATI вошли в портфель AMD. Это заложило основу для объединения процессорной и графической частей в APU."],
  ["2011–2015", "Fusion, FX и GCN", "AMD вывела на рынок APU Fusion и процессоры FX на Bulldozer. В графике переход к GCN начался с Radeon HD 7970 и продолжился у R7/R9. В 2016 году вышли первые Radeon RX на Polaris."],
  ["2017", "Ryzen и возвращение Zen", "Первые Ryzen и серверные EPYC принесли архитектуру Zen. В том же году появились процессоры Ryzen Threadripper для мощных рабочих систем."],
  ["2019–2020", "Чиплеты Zen 2 и графика RDNA", "Ryzen 3000 и EPYC Rome применили чиплеты Zen 2. Игровая графика перешла на RDNA с RX 5000, а RX 6000 на RDNA 2 добавила аппаратную трассировку лучей."],
  ["2022", "Xilinx, AM5 и первый X3D", "AMD завершила покупку Xilinx и Pensando. Ryzen 7 5800X3D первым принёс 3D V-Cache в настольные Ryzen. Затем Zen 4 вышла на AM5, а RDNA 3 — в Radeon RX 7000."],
  ["2024–2025", "Zen 5 и RDNA 4", "Вышли настольные Ryzen 9000, Ryzen AI 300 для ноутбуков и Ryzen 7 9800X3D. В 2025 году стартовала Radeon RX 9000."],
  ["2026", "Два CCD с 3D V-Cache", "В апреле вышел Ryzen 9 9950X3D2 Dual Edition. Дополнительный кэш получили оба вычислительных кристалла, суммарный L3 вырос до 192 МБ."]
];

const families = [
  ["Ryzen", "Настольные ПК и ноутбуки", "Ryzen 3/5/7/9 обозначают классы внутри семейства. У настольных Ryzen 1000 — Zen, 2000 — Zen+, 3000 — Zen 2, 5000 — Zen 3, 7000 — Zen 4, 9000 — Zen 5. В семейство 4000 входят APU на Zen 2, а настольные 8000G используют Zen 4 со встроенной RDNA 3. Номера мобильных моделей следует читать отдельно."],
  ["Ryzen G, GE, мобильные U, H, HS и HX", "APU и мобильные процессоры", "У настольных G-серий, например 5600G и 8700G, усиленная встроенная графика. GE обычно обозначает модели с более низким TDP. U рассчитана на компактные ноутбуки, H и HS — на производительные, HX — на старший мобильный класс. Точные характеристики зависят от модели и ноутбука."],
  ["Ryzen AI и Ryzen PRO", "Ноутбуки и корпоративные ПК", "Ryzen AI включает процессоры с выделенным NPU на архитектуре XDNA, например Ryzen AI 300, Ryzen AI Max и Ryzen AI 400. PRO — варианты для корпоративных систем с функциями безопасности и управления."],
  ["Ryzen X3D", "Процессоры с дополнительным кэшем", "Настольные модели с 3D V-Cache появились на Zen 3 (AM4), затем на Zen 4 и Zen 5 (AM5). Также существуют мобильные HX3D. Подробные характеристики выше."],
  ["Ryzen Threadripper и PRO", "Многопоточные рабочие станции", "Threadripper появился в 2017 году. Современные поколения, включая серию 9000 на Zen 5, рассчитаны на рендеринг, сборку проектов и другие параллельные нагрузки. У PRO больше каналов памяти и линий PCIe на соответствующей платформе."],
  ["EPYC и EPYC Embedded", "Серверы и встраиваемые системы", "Первая серия EPYC 7001 (Naples) вышла на Zen. За ней последовали Rome, Milan, Genoa и Turin. Семейство охватывает облачные платформы, предприятия и ЦОД. Некоторые модели, например Milan-X и Genoa-X, тоже используют 3D V-Cache."],
  ["Am-серии, K5, K6 и Geode", "Ранние x86 и маломощные системы", "Am286, Am386 и Am486 относятся к раннему периоду x86. K5 и K6 сформировали самостоятельные линейки AMD для ПК. Geode применялся в энергоэффективных встраиваемых системах."],
  ["Athlon, Duron, Sempron и Turion", "Исторические потребительские серии", "Athlon охватывал K7, Athlon 64, Athlon X2 и более поздние бюджетные модели. Duron и Sempron занимали доступный сегмент, Turion ориентировался на ноутбуки."],
  ["Opteron, Phenom и FX", "Серверы и ПК до Zen", "Opteron принёс AMD64 на серверы. Phenom и Phenom II развивали многоядерные ПК, а FX эпохи AM3+ использовали Bulldozer и Piledriver. У ранних Athlon 64 FX было то же обозначение FX и другая архитектура."],
  ["Fusion, A-Series и E-Series", "Первые поколения массовых APU", "В 2011 году Fusion объединила CPU и Radeon на одном кристалле. Llano использовался в A-Series для массовых ПК, а Brazos с E- и C-Series — в более экономичных системах. A-Series обновлялась до появления Ryzen."],
  ["Radeon RX", "Игровая дискретная графика", "После Radeon HD, R5/R7/R9 и Radeon Fury появились RX 400/500 (Polaris) и RX Vega. Затем RX 5000 (RDNA), RX 6000 (RDNA 2), RX 7000 (RDNA 3) и RX 9000 (RDNA 4). Мобильные RX M и S — отдельные модели."],
  ["Rage, Radeon, FireGL и FirePro", "Наследие ATI", "ATI выпускала Rage до появления первого Radeon в 2000 году. Позже появились Radeon X и Radeon HD. FireGL и FirePro обслуживали профессиональный рынок, который сегодня представляет Radeon PRO."],
  ["Radeon PRO", "Графика для рабочих станций", "Линейки WX и W предназначены для профессиональной графики, САПР и контента. Серии Radeon PRO V применяются на серверных платформах и в виртуализированных рабочих местах."],
  ["Instinct", "Ускорители ИИ и HPC", "Первые Radeon Instinct опирались на графические архитектуры AMD. Последующие MI100, MI200, MI300 и MI350 ориентированы на вычисления с CDNA. MI300A объединяет CPU и GPU, а MI300X — вычислительный GPU с HBM."],
  ["Versal, Zynq и FPGA", "Адаптивные системы и программируемая логика", "После сделки с Xilinx в портфель вошли Versal, Zynq и Zynq UltraScale+, а также FPGA семейств Spartan, Artix, Kintex и Virtex. Их логика настраивается под конкретные вычислительные задачи и интерфейсы."],
  ["Alveo и Kria", "Ускорители и модули", "Alveo — адаптивные карты для серверных вычислений и сети. Kria — компактные модули с адаптивным процессором для встраиваемых устройств, промышленного зрения и робототехники."],
  ["Pensando", "Сетевая обработка в ЦОД", "DPU Pensando помогают разгружать серверные CPU, беря на себя часть сетевых и инфраструктурных задач. В портфель также входят сетевые адаптеры для кластеров ИИ."],
  ["Ryzen Embedded и полукастомные SoC", "Промышленность, консоли и портативные системы", "Ryzen Embedded используется в промышленных и компактных системах. В полукастомный бизнес входят чипы для игровых консолей. Ryzen Z1 и Z2 — отдельные APU для портативных игровых ПК."]
];

function add(parent, tag, content, attributes = {}) {
  const element = document.createElement(tag);
  element.textContent = content;
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  parent.append(element);
  return element;
}

const format = new Intl.NumberFormat("ru-RU", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const unit = (value, suffix) => value === null ? "—" : value + " " + suffix;

const priceFormat = new Intl.NumberFormat("ru-RU", {
  style: "currency", currency: "RUB", maximumFractionDigits: 0
});
let priceSnapshot;

function addPriceCell(row, model, kind) {
  const cell = add(row, "td", "", { class: "gpu-price" });
  const price = priceSnapshot?.[kind === "gpu" ? "prices" : "cpuPrices"]?.[model];
  if (price) {
    const source = price.source || "KNS";
    add(cell, "a", priceFormat.format(price.average), {
      class: "price-value", href: price.url,
      "aria-label": "Средняя цена " + model + " в " + source + ": " + priceFormat.format(price.average)
    });
    const date = price.date.split("-").reverse().join(".");
    add(cell, "small", source + " · " + price.count + " предл. · " + date, { class: "price-meta" });
  } else {
    add(cell, "span", priceSnapshot ? "Нет данных" : "Проверка цен…");
  }
  const stores = add(cell, "div", "", { class: "price-stores" });
  if (price?.additionalUrl) add(stores, "a", "GpuPrices", { href: price.additionalUrl });
  const query = new URLSearchParams({ q: model.replace("ГБ", "GB") });
  add(stores, "a", "DNS", {
    href: "https://www.dns-shop.ru/search/?" + query,
    "aria-label": "Найти " + model + " в DNS"
  });
  const used = new URLSearchParams({ q: model });
  add(stores, "a", "Avito", {
    href: "https://www.avito.ru/moskva/tovary_dlya_kompyutera?" + used,
    "aria-label": "Найти " + model + " на Avito в Москве"
  });
}

function renderBenchmark(cell, model, kind) {
  const result = benchmarks[kind]?.[model];
  if (!result) {
    cell.textContent = "—";
    cell.title = "Сопоставимый игровой замер не найден";
    return;
  }
  const [fps, source, edition] = result;
  add(cell, "a", format.format(fps) + " FPS", {
    class: "benchmark-value", href: benchmarkSources[source].url
  });
  add(cell, "small", [benchmarkSources[source].label, edition].filter(Boolean).join(" · "), { class: "price-meta" });
}

function catalog(name, entries, columns, options = {}) {
  const filter = document.getElementById(name + "-filter");
  if (options.groups) {
    for (const [value, label] of options.groups) {
      const item = add(filter, "label", "");
      const input = add(item, "input", "", { type: "radio", name, value });
      input.checked = value === "all";
      add(item, "span", label);
    }
  }
  const search = document.getElementById(name + "-search");
  const body = document.getElementById(name + "-body");
  const count = document.getElementById(name + "-count");
  const columnCount = body.closest("table").tHead.rows[0].cells.length;
  const normalize = value => value.toLowerCase().replace(/\s+/g, "");
  let resultsAnimation;
  function render(animate = false) {
    const selection = filter.querySelector(":checked").value;
    const matching = entries.filter(row =>
      (selection === "all" || row[1] === selection) &&
      normalize(row[0]).includes(normalize(search.value))
    );
    body.replaceChildren();
    for (const entry of matching) {
      const row = add(body, "tr", "");
      add(row, "th", entry[0], { scope: "row" });
      for (const value of columns(entry)) add(row, "td", String(value));
      if (options.benchmark) renderBenchmark(add(row, "td", ""), entry[0], options.benchmark);
      if (options.price) addPriceCell(row, entry[0], options.price);
    }
    if (matching.length === 0) {
      add(add(body, "tr", ""), "td", "Модели не найдены. Попробуй изменить запрос или фильтр.", { colspan: String(columnCount) });
    }
    count.textContent = "Показано " + matching.length + " из " + entries.length;
    resultsAnimation?.cancel();
    if (animate && motion.matches && body.animate) {
      resultsAnimation = body.animate([{ opacity: .45 }, { opacity: 1 }], {
        duration: 195,
        easing: "ease-out"
      });
    }
  }
  filter.addEventListener("change", () => render(true));
  search.addEventListener("input", () => render(true));
  render();
  return {
    render,
    select(value) {
      filter.querySelector('[value="' + value + '"]').checked = true;
      search.value = "";
      render(true);
    }
  };
}

const gpuCatalog = catalog("gpu", [...graphics, ...historicalGraphics],
  ([, series, cu, vram, bus, watts, architecture, type = "GDDR6"]) =>
    [architecture || (series === "7000" ? "RDNA 3" : "RDNA 4"), cu ?? "—", vram === null ? type : unit(vram, "ГБ") + " " + type, unit(bus, "бит"), unit(watts, "Вт")],
  { groups: gpuGenerations, benchmark: "gpu", price: "gpu" }
);
const x3dDesktop = processors.map(([model, socket, zen, threads]) => [
  model, model.split(" ").at(-1)[0] + "000", zen, socket, threads, socket === "AM4" ? "DDR4" : "DDR5"
]);
const desktopCatalog = catalog("desktop", [...x3dDesktop, ...mainstreamDesktop].sort((a, b) =>
  desktopGenerations.findIndex(([value]) => value === b[1]) - desktopGenerations.findIndex(([value]) => value === a[1])
), row => row.slice(2), { groups: desktopGenerations, benchmark: "cpu", price: "cpu" });
const x3dCatalog = catalog("cpu", processors, ([, socket, zen, threads, l3, boost]) =>
  [socket + " · " + zen, threads, unit(l3, "МБ"), boost === null ? "—" : unit(format.format(boost), "ГГц")], { benchmark: "cpu", price: "cpu" }
);

for (const [kind, text] of [
  ["gpu", "Замеры зависят от игры, разрешения и настроек. Цифры из разных тестов нельзя сравнивать напрямую."],
  ["desktop", "FPS процессоров — среднее арифметическое по шести играм Tweakers при 1080p Medium и RTX 5090. Цены для новых процессоров включают доступные исполнения BOX и OEM в каталоге KNS."]
]) {
  document.getElementById(kind + "-benchmark-note").textContent = text;
}

for (const link of document.querySelectorAll("[data-gpu]")) {
  link.addEventListener("click", () => gpuCatalog.select(link.dataset.gpu));
}

const timeline = document.getElementById("timeline");
for (const [years, title, description] of milestones) {
  const entry = add(timeline, "li", "");
  add(entry, "time", years, { datetime: years.slice(0, 4) });
  add(entry, "h3", title);
  add(entry, "p", description);
}

const familiesGrid = document.getElementById("family-grid");
for (const [title, category, description] of families) {
  const card = add(familiesGrid, "details", "");
  const summary = add(card, "summary", "");
  add(summary, "span", category);
  add(summary, "strong", title);
  add(card, "p", description);
}





if ("IntersectionObserver" in window) {
  const reveals = document.querySelectorAll(".section-head, .pair, .xfeature, .era-grid > article, .timeline > li, .family-grid > details");
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (motion.matches) entry.target.classList.add("enter-view");
    }
  }, { threshold: 0.14 });
  for (const section of reveals) observer.observe(section);
}


async function loadPrices() {
  const status = document.getElementById("price-status");
  try {
    const response = await fetch("prices.json");
    if (!response.ok) throw new Error("Price service is unavailable");
    priceSnapshot = await response.json();
    const count = Object.keys(priceSnapshot.prices).length;
    status.textContent = count === 0 ? "Пока нет подтверждённых цен на видеокарты."
      : priceSnapshot.date === new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Moscow" }).format() ? "Есть цены для " + count + " видеокарт. Источник и дата проверки указаны в каждой строке."
      : "Показаны последние сохранённые цены. Сегодня источники ещё не подтвердили новые данные.";
  } catch {
    priceSnapshot = { prices: {} };
    status.textContent = "Цены временно недоступны. Можно открыть поиск DNS или Avito в строке модели.";
  }
  gpuCatalog.render();
  desktopCatalog.render();
  x3dCatalog.render();
}
loadPrices();


const sparkToggle = document.querySelector(".sparks-toggle");
const sparkLayer = document.getElementById("hero-sparks");
sparkToggle.addEventListener("click", () => {
  sparkLayer.hidden = !sparkLayer.hidden;
  sparkToggle.setAttribute("aria-pressed", String(!sparkLayer.hidden));
});
sparkToggle.hidden = false;
