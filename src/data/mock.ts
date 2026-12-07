import { reactive } from 'vue'
import type { InventoryItem, PurchaseOrder, Spu, Supplier } from '../types'

/**
 * All data below is fictional mock data, created for this demo.
 * No real company, supplier, price or order from any production system
 * is used here. Prices are in CNY.
 */

// ---------------------------------------------------------------------------
// Products — SPU → SKC → SKU
// ---------------------------------------------------------------------------

export const initialSpus: Spu[] = [
  {
    code: 'JKT-101',
    name: 'Urban Shell Jacket',
    category: 'Apparel',
    brand: 'Threadline',
    season: 'AW26',
    skcs: [
      {
        code: 'JKT-101-BLK',
        colour: 'Black',
        colourHex: '#1f2937',
        skus: [
          { code: 'JKT-101-BLK-S', size: 'S', cost: 186.0, price: 459.0, stock: 42, safetyStock: 20 },
          { code: 'JKT-101-BLK-M', size: 'M', cost: 186.0, price: 459.0, stock: 18, safetyStock: 20 },
          { code: 'JKT-101-BLK-L', size: 'L', cost: 192.0, price: 459.0, stock: 0, safetyStock: 20 },
          { code: 'JKT-101-BLK-XL', size: 'XL', cost: 192.0, price: 459.0, stock: 27, safetyStock: 15 }
        ]
      },
      {
        code: 'JKT-101-NVY',
        colour: 'Navy',
        colourHex: '#1e3a5f',
        skus: [
          { code: 'JKT-101-NVY-M', size: 'M', cost: 186.0, price: 459.0, stock: 64, safetyStock: 20 },
          { code: 'JKT-101-NVY-L', size: 'L', cost: 192.0, price: 459.0, stock: 51, safetyStock: 20 },
          { code: 'JKT-101-NVY-XL', size: 'XL', cost: 192.0, price: 459.0, stock: 33, safetyStock: 15 }
        ]
      }
    ]
  },
  {
    code: 'TEE-205',
    name: 'Essential Cotton Tee',
    category: 'Apparel',
    brand: 'Threadline',
    season: 'SS26',
    skcs: [
      {
        code: 'TEE-205-WHT',
        colour: 'White',
        colourHex: '#f3f4f6',
        skus: [
          { code: 'TEE-205-WHT-S', size: 'S', cost: 28.5, price: 89.0, stock: 320, safetyStock: 100 },
          { code: 'TEE-205-WHT-M', size: 'M', cost: 28.5, price: 89.0, stock: 412, safetyStock: 100 },
          { code: 'TEE-205-WHT-L', size: 'L', cost: 29.8, price: 89.0, stock: 285, safetyStock: 100 },
          { code: 'TEE-205-WHT-XL', size: 'XL', cost: 29.8, price: 89.0, stock: 96, safetyStock: 100 }
        ]
      },
      {
        code: 'TEE-205-BLK',
        colour: 'Black',
        colourHex: '#111827',
        skus: [
          { code: 'TEE-205-BLK-M', size: 'M', cost: 28.5, price: 89.0, stock: 74, safetyStock: 100 },
          { code: 'TEE-205-BLK-L', size: 'L', cost: 29.8, price: 89.0, stock: 58, safetyStock: 100 }
        ]
      }
    ]
  },
  {
    code: 'HOD-312',
    name: 'Heavyweight Hoodie',
    category: 'Apparel',
    brand: 'Threadline',
    season: 'AW26',
    skcs: [
      {
        code: 'HOD-312-GRY',
        colour: 'Heather Grey',
        colourHex: '#9ca3af',
        skus: [
          { code: 'HOD-312-GRY-M', size: 'M', cost: 96.0, price: 259.0, stock: 143, safetyStock: 50 },
          { code: 'HOD-312-GRY-L', size: 'L', cost: 98.0, price: 259.0, stock: 121, safetyStock: 50 },
          { code: 'HOD-312-GRY-XL', size: 'XL', cost: 98.0, price: 259.0, stock: 12, safetyStock: 50 }
        ]
      },
      {
        code: 'HOD-312-OLV',
        colour: 'Olive',
        colourHex: '#556b2f',
        skus: [
          { code: 'HOD-312-OLV-M', size: 'M', cost: 96.0, price: 259.0, stock: 88, safetyStock: 50 },
          { code: 'HOD-312-OLV-L', size: 'L', cost: 98.0, price: 259.0, stock: 67, safetyStock: 50 }
        ]
      }
    ]
  },
  {
    code: 'SNK-480',
    name: 'Runner Sneaker',
    category: 'Footwear',
    brand: 'Threadline',
    season: 'SS26',
    skcs: [
      {
        code: 'SNK-480-WHT',
        colour: 'White / Gum',
        colourHex: '#e5e7eb',
        skus: [
          { code: 'SNK-480-WHT-41', size: 'EU 41', cost: 148.0, price: 399.0, stock: 86, safetyStock: 30 },
          { code: 'SNK-480-WHT-42', size: 'EU 42', cost: 148.0, price: 399.0, stock: 24, safetyStock: 30 },
          { code: 'SNK-480-WHT-43', size: 'EU 43', cost: 152.0, price: 399.0, stock: 0, safetyStock: 30 },
          { code: 'SNK-480-WHT-44', size: 'EU 44', cost: 152.0, price: 399.0, stock: 57, safetyStock: 30 }
        ]
      },
      {
        code: 'SNK-480-BLK',
        colour: 'Black',
        colourHex: '#111827',
        skus: [
          { code: 'SNK-480-BLK-42', size: 'EU 42', cost: 148.0, price: 399.0, stock: 93, safetyStock: 30 },
          { code: 'SNK-480-BLK-43', size: 'EU 43', cost: 152.0, price: 399.0, stock: 71, safetyStock: 30 }
        ]
      }
    ]
  },
  {
    code: 'BTT-530',
    name: 'Trail Boot',
    category: 'Footwear',
    brand: 'Threadline',
    season: 'AW26',
    skcs: [
      {
        code: 'BTT-530-BRN',
        colour: 'Brown',
        colourHex: '#7c4a21',
        skus: [
          { code: 'BTT-530-BRN-42', size: 'EU 42', cost: 214.0, price: 599.0, stock: 39, safetyStock: 25 },
          { code: 'BTT-530-BRN-43', size: 'EU 43', cost: 214.0, price: 599.0, stock: 19, safetyStock: 25 },
          { code: 'BTT-530-BRN-44', size: 'EU 44', cost: 218.0, price: 599.0, stock: 46, safetyStock: 25 }
        ]
      }
    ]
  },
  {
    code: 'PNT-118',
    name: 'Tapered Chino',
    category: 'Apparel',
    brand: 'Threadline',
    season: 'SS26',
    skcs: [
      {
        code: 'PNT-118-KHK',
        colour: 'Khaki',
        colourHex: '#c2a878',
        skus: [
          { code: 'PNT-118-KHK-30', size: 'W30', cost: 72.0, price: 199.0, stock: 154, safetyStock: 60 },
          { code: 'PNT-118-KHK-32', size: 'W32', cost: 72.0, price: 199.0, stock: 138, safetyStock: 60 },
          { code: 'PNT-118-KHK-34', size: 'W34', cost: 74.0, price: 199.0, stock: 45, safetyStock: 60 }
        ]
      },
      {
        code: 'PNT-118-NVY',
        colour: 'Navy',
        colourHex: '#1e3a5f',
        skus: [
          { code: 'PNT-118-NVY-32', size: 'W32', cost: 72.0, price: 199.0, stock: 92, safetyStock: 60 },
          { code: 'PNT-118-NVY-34', size: 'W34', cost: 74.0, price: 199.0, stock: 81, safetyStock: 60 }
        ]
      }
    ]
  }
]

// ---------------------------------------------------------------------------
// Purchase orders
// ---------------------------------------------------------------------------

export const initialPurchaseOrders: PurchaseOrder[] = [
  {
    code: 'PO-2026-114',
    supplierId: 'SUP-01',
    supplierName: 'Apex Apparel Co.',
    status: 'confirmed',
    orderDate: '2026-12-02',
    expectedDate: '2026-12-18',
    lines: [
      { skuCode: 'JKT-101-BLK-L', spuName: 'Urban Shell Jacket', colour: 'Black', size: 'L', qty: 200, unitCost: 192.0 },
      { skuCode: 'JKT-101-BLK-M', spuName: 'Urban Shell Jacket', colour: 'Black', size: 'M', qty: 150, unitCost: 186.0 }
    ]
  },
  {
    code: 'PO-2026-113',
    supplierId: 'SUP-02',
    supplierName: 'Stride Footwear Ltd.',
    status: 'received',
    orderDate: '2026-11-24',
    expectedDate: '2026-12-05',
    lines: [
      { skuCode: 'SNK-480-WHT-43', spuName: 'Runner Sneaker', colour: 'White / Gum', size: 'EU 43', qty: 300, unitCost: 152.0 },
      { skuCode: 'SNK-480-BLK-42', spuName: 'Runner Sneaker', colour: 'Black', size: 'EU 42', qty: 200, unitCost: 148.0 }
    ]
  },
  {
    code: 'PO-2026-112',
    supplierId: 'SUP-01',
    supplierName: 'Apex Apparel Co.',
    status: 'submitted',
    orderDate: '2026-12-04',
    expectedDate: '2026-12-22',
    lines: [
      { skuCode: 'HOD-312-GRY-XL', spuName: 'Heavyweight Hoodie', colour: 'Heather Grey', size: 'XL', qty: 180, unitCost: 98.0 },
      { skuCode: 'TEE-205-BLK-L', spuName: 'Essential Cotton Tee', colour: 'Black', size: 'L', qty: 400, unitCost: 29.8 }
    ]
  },
  {
    code: 'PO-2026-111',
    supplierId: 'SUP-03',
    supplierName: 'Harbor Textiles',
    status: 'draft',
    orderDate: '2026-12-06',
    expectedDate: '2026-12-28',
    lines: [
      { skuCode: 'PNT-118-KHK-34', spuName: 'Tapered Chino', colour: 'Khaki', size: 'W34', qty: 250, unitCost: 74.0 }
    ]
  },
  {
    code: 'PO-2026-110',
    supplierId: 'SUP-02',
    supplierName: 'Stride Footwear Ltd.',
    status: 'confirmed',
    orderDate: '2026-11-28',
    expectedDate: '2026-12-15',
    lines: [
      { skuCode: 'BTT-530-BRN-43', spuName: 'Trail Boot', colour: 'Brown', size: 'EU 43', qty: 120, unitCost: 214.0 },
      { skuCode: 'BTT-530-BRN-42', spuName: 'Trail Boot', colour: 'Brown', size: 'EU 42', qty: 100, unitCost: 214.0 }
    ]
  },
  {
    code: 'PO-2026-109',
    supplierId: 'SUP-04',
    supplierName: 'Northfield Knitwear',
    status: 'received',
    orderDate: '2026-11-18',
    expectedDate: '2026-11-30',
    lines: [
      { skuCode: 'TEE-205-WHT-M', spuName: 'Essential Cotton Tee', colour: 'White', size: 'M', qty: 800, unitCost: 28.5 },
      { skuCode: 'TEE-205-WHT-L', spuName: 'Essential Cotton Tee', colour: 'White', size: 'L', qty: 600, unitCost: 29.8 }
    ]
  }
]

// ---------------------------------------------------------------------------
// Inventory (warehouse view — mirrors SKU stock, split across 2 warehouses)
// ---------------------------------------------------------------------------

export const initialInventory: InventoryItem[] = [
  { skuCode: 'JKT-101-BLK-M', spuName: 'Urban Shell Jacket', colour: 'Black', size: 'M', warehouse: 'Guangzhou DC', qty: 18, safetyStock: 20, lastInbound: '2026-11-20' },
  { skuCode: 'JKT-101-BLK-L', spuName: 'Urban Shell Jacket', colour: 'Black', size: 'L', warehouse: 'Guangzhou DC', qty: 0, safetyStock: 20, lastInbound: '2026-11-08' },
  { skuCode: 'JKT-101-NVY-M', spuName: 'Urban Shell Jacket', colour: 'Navy', size: 'M', warehouse: 'Guangzhou DC', qty: 64, safetyStock: 20, lastInbound: '2026-12-01' },
  { skuCode: 'TEE-205-WHT-M', spuName: 'Essential Cotton Tee', colour: 'White', size: 'M', warehouse: 'Shanghai DC', qty: 412, safetyStock: 100, lastInbound: '2026-12-03' },
  { skuCode: 'TEE-205-BLK-L', spuName: 'Essential Cotton Tee', colour: 'Black', size: 'L', warehouse: 'Shanghai DC', qty: 58, safetyStock: 100, lastInbound: '2026-11-25' },
  { skuCode: 'HOD-312-GRY-XL', spuName: 'Heavyweight Hoodie', colour: 'Heather Grey', size: 'XL', warehouse: 'Guangzhou DC', qty: 12, safetyStock: 50, lastInbound: '2026-11-15' },
  { skuCode: 'SNK-480-WHT-43', spuName: 'Runner Sneaker', colour: 'White / Gum', size: 'EU 43', warehouse: 'Shanghai DC', qty: 0, safetyStock: 30, lastInbound: '2026-11-10' },
  { skuCode: 'SNK-480-WHT-42', spuName: 'Runner Sneaker', colour: 'White / Gum', size: 'EU 42', warehouse: 'Shanghai DC', qty: 24, safetyStock: 30, lastInbound: '2026-12-02' },
  { skuCode: 'BTT-530-BRN-43', spuName: 'Trail Boot', colour: 'Brown', size: 'EU 43', warehouse: 'Guangzhou DC', qty: 19, safetyStock: 25, lastInbound: '2026-11-28' },
  { skuCode: 'PNT-118-KHK-34', spuName: 'Tapered Chino', colour: 'Khaki', size: 'W34', warehouse: 'Shanghai DC', qty: 45, safetyStock: 60, lastInbound: '2026-11-22' }
]

// ---------------------------------------------------------------------------
// Suppliers
// ---------------------------------------------------------------------------

export const initialSuppliers: Supplier[] = [
  { id: 'SUP-01', name: 'Apex Apparel Co.', country: 'China · Dongguan', category: 'Apparel', rating: 4.8, leadTimeDays: 14, onTimeRate: 96, contact: 'Li Wei', email: 'sales@apex-apparel.example', activeOrders: 2 },
  { id: 'SUP-02', name: 'Stride Footwear Ltd.', country: 'China · Quanzhou', category: 'Footwear', rating: 4.6, leadTimeDays: 21, onTimeRate: 93, contact: 'Chen Mei', email: 'orders@stride-foot.example', activeOrders: 2 },
  { id: 'SUP-03', name: 'Harbor Textiles', country: 'China · Shaoxing', category: 'Apparel', rating: 4.2, leadTimeDays: 10, onTimeRate: 89, contact: 'Wang Jun', email: 'hello@harbor-tex.example', activeOrders: 1 },
  { id: 'SUP-04', name: 'Northfield Knitwear', country: 'China · Ningbo', category: 'Apparel', rating: 4.5, leadTimeDays: 12, onTimeRate: 94, contact: 'Zhao Lei', email: 'sales@northfield-knit.example', activeOrders: 0 },
  { id: 'SUP-05', name: 'Summit Outdoor Gear', country: 'Vietnam · Ho Chi Minh City', category: 'Apparel & Footwear', rating: 4.0, leadTimeDays: 28, onTimeRate: 87, contact: 'Nguyen Anh', email: 'export@summit-outdoor.example', activeOrders: 0 }
]

// Monthly inbound / outbound units (Jul–Dec 2026) for the dashboard chart.
export const monthlyFlow = [
  { month: 'Jul', inbound: 4200, outbound: 3800 },
  { month: 'Aug', inbound: 5100, outbound: 4600 },
  { month: 'Sep', inbound: 4800, outbound: 5200 },
  { month: 'Oct', inbound: 6300, outbound: 5900 },
  { month: 'Nov', inbound: 7100, outbound: 6600 },
  { month: 'Dec', inbound: 5400, outbound: 4900 }
]

// ---------------------------------------------------------------------------
// Shared reactive store — so Dashboard, Products and Inventory stay in sync
// when the user runs a stock-in / stock-out action.
// ---------------------------------------------------------------------------

export const store = reactive({
  spus: initialSpus,
  purchaseOrders: initialPurchaseOrders,
  inventory: initialInventory,
  suppliers: initialSuppliers
})

export function adjustInventory(skuCode: string, delta: number): void {
  const item = store.inventory.find((i) => i.skuCode === skuCode)
  if (item) item.qty = Math.max(0, item.qty + delta)
  // Keep the product catalogue in sync.
  for (const spu of store.spus) {
    for (const skc of spu.skcs) {
      const sku = skc.skus.find((s) => s.code === skuCode)
      if (sku) sku.stock = Math.max(0, sku.stock + delta)
    }
  }
}

export function advancePurchaseOrder(code: string): void {
  const po = store.purchaseOrders.find((p) => p.code === code)
  if (!po) return
  if (po.status === 'draft') po.status = 'submitted'
  else if (po.status === 'submitted') po.status = 'confirmed'
  else if (po.status === 'confirmed') {
    po.status = 'received'
    // Receiving goods adds stock.
    for (const line of po.lines) adjustInventory(line.skuCode, line.qty)
  }
}

export function poTotal(po: PurchaseOrder): number {
  return po.lines.reduce((sum, l) => sum + l.qty * l.unitCost, 0)
}

export function formatCNY(n: number): string {
  return '¥' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}
