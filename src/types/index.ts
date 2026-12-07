/**
 * Threadline ERP Lite — domain model.
 *
 * Apparel / footwear supply chains use a three-level product model:
 *   SPU (Standard Product Unit) — the product itself, e.g. "Urban Shell Jacket"
 *   SKC (Standard Key Colour)  — one colourway of that product, e.g. "Black"
 *   SKU (Stock Keeping Unit)   — one sellable variant, e.g. "Black / M"
 *
 * A SKU is the only level that carries stock, cost and price.
 * Everything else (orders, inventory, planning) references SKUs.
 */

export type Category = 'Apparel' | 'Footwear'
export type StockStatus = 'in-stock' | 'low-stock' | 'out-of-stock'

export interface Sku {
  /** e.g. "JKT-101-BLK-M" */
  code: string
  size: string
  /** Unit cost in CNY (ex-VAT) */
  cost: number
  /** Selling price in CNY */
  price: number
  stock: number
  /** Reorder point — below this, the SKU is "low stock" */
  safetyStock: number
}

export interface Skc {
  /** e.g. "JKT-101-BLK" */
  code: string
  colour: string
  colourHex: string
  skus: Sku[]
}

export interface Spu {
  /** e.g. "JKT-101" */
  code: string
  name: string
  category: Category
  brand: string
  season: string
  skcs: Skc[]
}

export type PurchaseOrderStatus = 'draft' | 'submitted' | 'confirmed' | 'received' | 'cancelled'

export interface PurchaseOrderLine {
  skuCode: string
  spuName: string
  colour: string
  size: string
  qty: number
  unitCost: number
}

export interface PurchaseOrder {
  code: string
  supplierId: string
  supplierName: string
  status: PurchaseOrderStatus
  orderDate: string
  expectedDate: string
  lines: PurchaseOrderLine[]
}

export interface InventoryItem {
  skuCode: string
  spuName: string
  colour: string
  size: string
  warehouse: string
  qty: number
  safetyStock: number
  lastInbound: string
}

export interface Supplier {
  id: string
  name: string
  country: string
  category: Category | 'Apparel & Footwear'
  /** 0–5 */
  rating: number
  /** Average lead time in days */
  leadTimeDays: number
  /** On-time delivery rate, 0–100 */
  onTimeRate: number
  contact: string
  email: string
  activeOrders: number
}

export type ViewKey = 'dashboard' | 'products' | 'orders' | 'inventory' | 'suppliers'
