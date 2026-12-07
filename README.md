# Threadline ERP Lite

A simplified, open-source ERP demo for **apparel & footwear supply chains** — built with
Vue 3.5 + TypeScript + Vite.

Live demo: *(add your deployment URL here after deploying — e.g. Vercel / Netlify / GitHub Pages)*

> **Why this exists:** real clothing and footwear ERPs are hard to show in public — the
> production systems are private, and the product model is genuinely different from a generic
> inventory app. This repo is a clean, desensitised miniature of that world, so the domain
> model can be read, run and learned from without any company data.

## Why SPU → SKC → SKU matters

Apparel and footwear do not sell "a product". They sell one variant of one colourway of a
product — and only that variant carries stock, cost and price:

| Level | Meaning | Example | Carries stock? |
|-------|---------|---------|----------------|
| **SPU** | Standard Product Unit — the product itself | Urban Shell Jacket (`JKT-101`) | No |
| **SKC** | Standard Key Colour — one colourway | Black (`JKT-101-BLK`) | No |
| **SKU** | Stock Keeping Unit — one sellable variant | Black / M (`JKT-101-BLK-M`) | **Yes** |

Every feature in this app — purchase orders, inventory, low-stock alerts — references SKUs.
Getting this model wrong is the most common mistake when building a fashion ERP, and the
most expensive one to fix later.

## Features

- **Dashboard** — KPI cards (total SKUs, inventory value at cost, open purchase orders,
  stock alerts), inbound vs outbound chart (CSS, no chart library), low-stock watchlist,
  recent purchase orders.
- **Products** — SPU → SKC → SKU browser. Expand an SPU to see its colourways and SKUs;
  search by SKU / product / colour / size; filter by category (Apparel / Footwear) and
  stock status (in stock / low stock / out of stock).
- **Purchase Orders** — filter by status (draft / submitted / confirmed / received), click
  a row for a line-item detail modal with totals. Advancing an order moves it through the
  workflow — marking a confirmed order *received* books the goods into inventory.
- **Inventory** — stock levels per warehouse with safety-stock bars, low-stock warnings,
  and working stock-in (+50) / stock-out (−10) actions. State is shared with the product
  catalogue, so the Dashboard KPIs update immediately.
- **Suppliers** — qualified vendors with rating, lead time, on-time delivery rate and
  active orders; sortable by rating, on-time rate or lead time.

All data is fictional mock data (6 SPUs, 36 SKUs, 6 purchase orders, 5 suppliers,
2 warehouses). No real company, supplier, price or order is used. State lives in memory —
refresh the page to reset to the mock snapshot.

## Tech stack

- **Vue 3.5** — Composition API, `<script setup>`, SFCs
- **TypeScript** — strict mode; domain types in `src/types/index.ts`
- **Vite 6** — dev server and build, no heavy UI framework
- **Plain CSS** — no component library, so the repo stays small and installs fast

Deliberately minimal dependencies: `vue` is the only runtime dependency.

## How to run

```bash
# install
npm install
# or: pnpm install

# dev server — http://localhost:5173
npm run dev

# production build
npm run build

# preview the production build
npm run preview

# typecheck
npm run typecheck
```

Requires Node.js 18+.

## Project structure

```
threadline-erp-lite/
├── index.html
├── src/
│   ├── main.ts                  # app entry
│   ├── App.vue                  # top nav + view switching
│   ├── style.css                # all styling (plain CSS)
│   ├── types/index.ts           # SPU / SKC / SKU, PO, inventory, supplier types
│   ├── data/mock.ts             # fictional mock data + shared reactive store
│   └── components/
│       ├── Dashboard.vue        # KPIs, chart, alerts, recent orders
│       ├── ProductTable.vue     # SPU → SKC → SKU browser + flat SKU table
│       ├── PurchaseOrders.vue   # PO list, status filter, detail modal, workflow
│       ├── Inventory.vue        # warehouse stock, safety stock, in/out actions
│       └── Suppliers.vue        # supplier list, ratings, lead time
└── README.md
```

## Roadmap

- [ ] Persist inventory movements as an auditable stock ledger (in/out history per SKU)
- [ ] Purchase-order approval step and supplier price lists
- [ ] Sales orders + allocation against available stock
- [ ] BOM (bill of materials) per SPU — fabric, trims, consumption per size
- [ ] Export: purchase orders and stock reports to CSV
- [ ] i18n (English / Chinese)

Contributions welcome — open an issue first for anything larger than a typo fix.

## License

MIT — see [LICENSE](LICENSE).

---

## 中文简介

Threadline ERP Lite 是一个面向**服装 / 鞋帽供应链**的精简开源 ERP 演示项目，用 Vue 3.5 +
TypeScript + Vite 实现。

核心是服装行业特有的三级产品模型 **SPU → SKC → SKU**：SPU 是款（如 Urban Shell Jacket），
SKC 是颜色（如黑色），SKU 才是真正有库存、成本和售价的可售规格（如黑色 / M）。
采购单、库存、缺货预警都挂在 SKU 上。

功能包括：Dashboard（KPI、入出库图表、缺货提醒）、产品三级浏览与搜索筛选、采购单
（状态流转，确认收货自动入库）、库存（分仓、安全库存、模拟出入库）、供应商
（评分、交期、准时率）。全部为虚构演示数据，不含任何真实公司数据。

运行方式：`npm install` → `npm run dev`，详见上文英文部分。

Built with Grok.
