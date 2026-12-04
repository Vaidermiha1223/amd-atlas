"use strict";

const gpuGenerations = [
  ["all", "Все"], ["400", "RX 400"], ["500", "RX 500 / 500X"],
  ["vega", "Vega / VII"], ["600", "Radeon 600"], ["5000", "RX 5000"],
  ["6000", "RX 6000"], ["7000", "RX 7000"], ["9000", "RX 9000"]
];

// Model, series, compute units, memory in GB, bus in bits, board watts, architecture, memory type.
const historicalGraphics = [
  ["RX 6950 XT", "6000", 80, 16, 256, 335, "RDNA 2", "GDDR6"],
  ["RX 6900 XT", "6000", 80, 16, 256, 300, "RDNA 2", "GDDR6"],
  ["RX 6800 XT", "6000", 72, 16, 256, 300, "RDNA 2", "GDDR6"],
  ["RX 6800", "6000", 60, 16, 256, 250, "RDNA 2", "GDDR6"],
  ["RX 6750 XT", "6000", 40, 12, 192, 250, "RDNA 2", "GDDR6"],
  ["RX 6700 XT", "6000", 40, 12, 192, 230, "RDNA 2", "GDDR6"],
  ["RX 6700", "6000", 36, 10, 160, 175, "RDNA 2", "GDDR6"],
  ["RX 6650 XT", "6000", 32, 8, 128, 180, "RDNA 2", "GDDR6"],
  ["RX 6600 XT", "6000", 32, 8, 128, 160, "RDNA 2", "GDDR6"],
  ["RX 6600", "6000", 28, 8, 128, 132, "RDNA 2", "GDDR6"],
  ["RX 6500 XT", "6000", 16, "4 / 8", 64, 107, "RDNA 2", "GDDR6"],
  ["RX 6400", "6000", 12, 4, 64, 53, "RDNA 2", "GDDR6"],
  ["RX 5700 XT", "5000", 40, 8, 256, 225, "RDNA", "GDDR6"],
  ["RX 5700", "5000", 36, 8, 256, 180, "RDNA", "GDDR6"],
  ["RX 5600 XT", "5000", 36, 6, 192, 150, "RDNA", "GDDR6"],
  ["RX 5500 XT", "5000", 22, "4 / 8", 128, 130, "RDNA", "GDDR6"],
  ["RX 640", "600", 8, null, null, null, "GCN", "GDDR5"],
  ["Radeon 630", "600", 8, null, null, null, "GCN", "GDDR5"],
  ["Radeon VII", "vega", 60, 16, 4096, 300, "Vega", "HBM2"],
  ["RX Vega 64", "vega", 64, 8, 2048, 295, "Vega", "HBM2"],
  ["RX Vega 56", "vega", 56, 8, 2048, 210, "Vega", "HBM2"],
  ["RX 590", "500", 36, 8, 256, 225, "Polaris", "GDDR5"],
  ["RX 580", "500", 36, "4 / 8", 256, 185, "Polaris", "GDDR5"],
  ["RX 570", "500", 32, "4 / 8", 256, 150, "Polaris", "GDDR5"],
  ["RX 560", "500", "14 / 16", "2 / 4", 128, null, "Polaris", "GDDR5"],
  ["RX 550", "500", 8, "2 / 4", 128, 50, "Polaris", "GDDR5"],
  ["RX 580X", "500", 36, null, null, null, "Polaris", "GDDR5"],
  ["RX 570X", "500", 32, null, null, null, "Polaris", "GDDR5"],
  ["RX 480", "400", 36, "4 / 8", 256, 150, "Polaris", "GDDR5"],
  ["RX 470", "400", 32, "4 / 8", 256, 120, "Polaris", "GDDR5"],
  ["RX 460", "400", 14, "2 / 4", 128, null, "Polaris", "GDDR5"]
];

const desktopGenerations = [
  ["all", "Все"], ["early", "Am и K"], ["athlon", "Athlon"], ["phenom", "Phenom"],
  ["fx", "FX / A-Series"], ["1000", "Ryzen 1000"], ["2000", "Ryzen 2000"],
  ["3000", "Ryzen 3000"], ["4000", "Ryzen 4000"], ["5000", "Ryzen 5000"],
  ["7000", "Ryzen 7000"], ["8000", "Ryzen 8000G"], ["9000", "Ryzen 9000"]
];

const mainstreamDesktop = [
  ["Ryzen 9 9950X", "9000", "Zen 5", "AM5", "16 / 32", "DDR5"],
  ["Ryzen 9 9900X", "9000", "Zen 5", "AM5", "12 / 24", "DDR5"],
  ["Ryzen 7 9700X", "9000", "Zen 5", "AM5", "8 / 16", "DDR5"],
  ["Ryzen 5 9600X", "9000", "Zen 5", "AM5", "6 / 12", "DDR5"],
  ["Ryzen 5 9600", "9000", "Zen 5", "AM5", "6 / 12", "DDR5"],
  ["Ryzen 7 8700G", "8000", "Zen 4", "AM5", "8 / 16", "DDR5"],
  ["Ryzen 5 8600G", "8000", "Zen 4", "AM5", "6 / 12", "DDR5"],
  ["Ryzen 5 8500G", "8000", "Zen 4 / Zen 4c", "AM5", "6 / 12", "DDR5"],
  ["Ryzen 9 7950X", "7000", "Zen 4", "AM5", "16 / 32", "DDR5"],
  ["Ryzen 9 7900X", "7000", "Zen 4", "AM5", "12 / 24", "DDR5"],
  ["Ryzen 7 7700X", "7000", "Zen 4", "AM5", "8 / 16", "DDR5"],
  ["Ryzen 5 7600X", "7000", "Zen 4", "AM5", "6 / 12", "DDR5"],
  ["Ryzen 5 7600", "7000", "Zen 4", "AM5", "6 / 12", "DDR5"],
  ["Ryzen 5 7500F", "7000", "Zen 4", "AM5", "6 / 12", "DDR5"],
  ["Ryzen 9 5950X", "5000", "Zen 3", "AM4", "16 / 32", "DDR4"],
  ["Ryzen 9 5900X", "5000", "Zen 3", "AM4", "12 / 24", "DDR4"],
  ["Ryzen 7 5800X", "5000", "Zen 3", "AM4", "8 / 16", "DDR4"],
  ["Ryzen 7 5700X", "5000", "Zen 3", "AM4", "8 / 16", "DDR4"],
  ["Ryzen 5 5600X", "5000", "Zen 3", "AM4", "6 / 12", "DDR4"],
  ["Ryzen 5 5600", "5000", "Zen 3", "AM4", "6 / 12", "DDR4"],
  ["Ryzen 5 5600G", "5000", "Zen 3", "AM4", "6 / 12", "DDR4"],
  ["Ryzen 5 5500", "5000", "Zen 3", "AM4", "6 / 12", "DDR4"],
  ["Ryzen 7 4700G", "4000", "Zen 2", "AM4", "8 / 16", "DDR4"],
  ["Ryzen 5 4600G", "4000", "Zen 2", "AM4", "6 / 12", "DDR4"],
  ["Ryzen 3 4100", "4000", "Zen 2", "AM4", "4 / 8", "DDR4"],
  ["Ryzen 9 3950X", "3000", "Zen 2", "AM4", "16 / 32", "DDR4"],
  ["Ryzen 9 3900X", "3000", "Zen 2", "AM4", "12 / 24", "DDR4"],
  ["Ryzen 7 3700X", "3000", "Zen 2", "AM4", "8 / 16", "DDR4"],
  ["Ryzen 5 3600", "3000", "Zen 2", "AM4", "6 / 12", "DDR4"],
  ["Ryzen 5 3400G", "3000", "Zen+", "AM4", "4 / 8", "DDR4"],
  ["Ryzen 7 2700X", "2000", "Zen+", "AM4", "8 / 16", "DDR4"],
  ["Ryzen 5 2600", "2000", "Zen+", "AM4", "6 / 12", "DDR4"],
  ["Ryzen 5 2400G", "2000", "Zen", "AM4", "4 / 8", "DDR4"],
  ["Ryzen 7 1800X", "1000", "Zen", "AM4", "8 / 16", "DDR4"],
  ["Ryzen 5 1600", "1000", "Zen", "AM4", "6 / 12", "DDR4"],
  ["Ryzen 3 1200", "1000", "Zen", "AM4", "4 / 4", "DDR4"],
  ["FX-8350", "fx", "Piledriver", "AM3+", "8 / 8", "DDR3"],
  ["FX-8150", "fx", "Bulldozer", "AM3+", "8 / 8", "DDR3"],
  ["A10-7850K", "fx", "Steamroller", "FM2+", "4 / 4", "DDR3"],
  ["A8-3850", "fx", "Llano", "FM1", "4 / 4", "DDR3"],
  ["Phenom II X6 1100T", "phenom", "K10", "AM3", "6 / 6", "DDR2 / DDR3"],
  ["Phenom II X4 955", "phenom", "K10", "AM3", "4 / 4", "DDR2 / DDR3"],
  ["Phenom X4 9850", "phenom", "K10", "AM2+", "4 / 4", "DDR2"],
  ["Athlon 64 X2 4800+ (939)", "athlon", "K8", "Socket 939", "2 / 2", "DDR"],
  ["Athlon 64 3200+ (754)", "athlon", "K8", "Socket 754", "1 / 1", "DDR"],
  ["Athlon XP 3200+", "athlon", "Barton", "Socket A", "1 / 1", "DDR"],
  ["AMD K6-III", "early", "K6", "Super Socket 7", "1 / 1", "Зависит от платы"],
  ["AMD K6-2", "early", "K6", "Super Socket 7", "1 / 1", "Зависит от платы"],
  ["AMD K5", "early", "K5", "Socket 5 / 7", "1 / 1", "Зависит от платы"],
  ["Am486 DX2", "early", "Am486", "Socket 3", "1 / 1", "Зависит от платы"],
  ["Am386 DX", "early", "Am386", "Зависит от корпуса", "1 / 1", "Зависит от платы"]
];

const benchmarkSources = {
  "gpu2026": {
    "label": "1080p Ultra · тесты 2026",
    "url": "https://www.tomshardware.com/reviews/gpu-hierarchy,4388.html"
  },
  "gpu2024": {
    "label": "1080p Ultra · тесты 2022–24",
    "url": "https://www.tomshardware.com/reviews/gpu-hierarchy,4388-2.html"
  },
  "gpu2016": { "label": "8 игр · тест 2016", "url": "https://www.techspot.com/review/1198-amd-radeon-rx-480/page8.html" },
  "cpu2026": {
    "label": "6 игр · 1080p Medium · RTX 5090",
    "url": "https://tweakers.net/best-buy-guide/processors/benchmarks"
  }
};

const benchmarks = {
  "gpu": {
    "RX 480": [55, "gpu2016", "8 ГБ"],
    "RX 7900 XTX": [
      161.5,
      "gpu2026"
    ],
    "RX 9070 XT": [
      156.6,
      "gpu2026"
    ],
    "RX 7900 XT": [
      145.4,
      "gpu2026"
    ],
    "RX 9070": [
      140.9,
      "gpu2026"
    ],
    "RX 6950 XT": [
      123.3,
      "gpu2026"
    ],
    "RX 9070 GRE": [
      120.6,
      "gpu2026"
    ],
    "RX 7800 XT": [
      118.4,
      "gpu2026"
    ],
    "RX 6900 XT": [
      117.1,
      "gpu2026"
    ],
    "RX 6800 XT": [
      111.8,
      "gpu2026"
    ],
    "RX 7700 XT": [
      102.9,
      "gpu2026"
    ],
    "RX 9060 XT 16 ГБ": [
      98.3,
      "gpu2026"
    ],
    "RX 9060 XT 8 ГБ": [
      93.2,
      "gpu2026"
    ],
    "RX 7600 XT": [
      102.1,
      "gpu2026"
    ],
    "RX 6750 XT": [
      83.2,
      "gpu2026"
    ],
    "RX 6700 XT": [
      79.2,
      "gpu2026"
    ],
    "RX 7600": [
      69.9,
      "gpu2026"
    ],
    "RX 6650 XT": [
      64.3,
      "gpu2026"
    ],
    "RX 6600 XT": [
      62.7,
      "gpu2026"
    ],
    "RX 6600": [
      51.9,
      "gpu2026"
    ],
    "RX 7900 GRE": [
      135.8,
      "gpu2024"
    ],
    "RX 6800": [
      114.6,
      "gpu2024"
    ],
    "RX 5700 XT": [
      73.3,
      "gpu2024"
    ],
    "Radeon VII": [
      69.5,
      "gpu2024"
    ],
    "RX 5700": [
      64.5,
      "gpu2024"
    ],
    "RX 5600 XT": [
      57.8,
      "gpu2024"
    ],
    "RX Vega 64": [
      56.7,
      "gpu2024"
    ],
    "RX Vega 56": [
      50.6,
      "gpu2024"
    ],
    "RX 5500 XT": [
      39.7,
      "gpu2024",
      "8 ГБ"
    ],
    "RX 590": [
      39.3,
      "gpu2024"
    ],
    "RX 580": [
      35.3,
      "gpu2024",
      "8 ГБ"
    ],
    "RX 6500 XT": [
      30.6,
      "gpu2024",
      "4 ГБ"
    ],
    "RX 570": [
      28.1,
      "gpu2024",
      "4 ГБ"
    ],
    "RX 6400": [
      24.1,
      "gpu2024"
    ]
  },
  "cpu": {
    "Ryzen 9 9950X3D": [
      265.1,
      "cpu2026"
    ],
    "Ryzen 7 9800X3D": [
      268.3,
      "cpu2026"
    ],
    "Ryzen 7 9850X3D": [
      273.6,
      "cpu2026"
    ],
    "Ryzen 9 9950X3D2": [
      267.3,
      "cpu2026"
    ],
    "Ryzen 9 9900X3D": [
      256.6,
      "cpu2026"
    ],
    "Ryzen 7 7800X3D": [
      245.6,
      "cpu2026"
    ],
    "Ryzen 9 9950X": [
      226.7,
      "cpu2026"
    ],
    "Ryzen 5 7500X3D": [
      227.0,
      "cpu2026"
    ],
    "Ryzen 7 9700X": [
      224.8,
      "cpu2026"
    ],
    "Ryzen 7 7700X3D": [
      233.8,
      "cpu2026"
    ],
    "Ryzen 9 9900X": [
      217.7,
      "cpu2026"
    ],
    "Ryzen 5 9600X": [
      216.9,
      "cpu2026"
    ],
    "Ryzen 7 5800X3D": [
      218.8,
      "cpu2026"
    ],
    "Ryzen 5 7600X": [
      200.6,
      "cpu2026"
    ],
    "Ryzen 5 7500F": [
      180.3,
      "cpu2026"
    ],
    "Ryzen 7 5800X": [
      180.0,
      "cpu2026"
    ],
    "Ryzen 5 5600X": [
      161.0,
      "cpu2026"
    ],
    "Ryzen 7 8700G": [
      170.3,
      "cpu2026"
    ],
    "Ryzen 5 8600G": [
      161.7,
      "cpu2026"
    ]
  }
};
