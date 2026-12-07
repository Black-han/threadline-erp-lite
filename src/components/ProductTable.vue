<script setup lang="ts">
import { computed, ref } from 'vue'
import { formatCNY, store } from '../data/mock'

const query = ref('')
const category = ref<'All' | 'Apparel' | 'Footwear'>('All')
const statusFilter = ref<'all' | 'in-stock' | 'low-stock' | 'out-of-stock'>('all')
const expanded = ref<Set<string>>(new Set(['JKT-101']))

function toggle(code: string): void {
  if (expanded.value.has(code)) expanded.value.delete(code)
  else expanded.value.add(code)
}

interface FlatSku {
  code: string
  spuCode: string
  spuName: string
  category: string
  colour: string
  colourHex: string
  size: string
  cost: number
  price: number
  stock: number
  safetyStock: number
}

const flatSkus = computed<FlatSku[]>(() =>
  store.spus.flatMap((spu) =>
    spu.skcs.flatMap((skc) =>
      skc.skus.map((sku) => ({
        code: sku.code,
        spuCode: spu.code,
        spuName: spu.name,
        category: spu.category,
        colour: skc.colour,
        colourHex: skc.colourHex,
        size: sku.size,
        cost: sku.cost,
        price: sku.price,
        stock: sku.stock,
        safetyStock: sku.safetyStock
      }))
    )
  )
)

function stockStatus(sku: FlatSku): 'in-stock' | 'low-stock' | 'out-of-stock' {
  if (sku.stock === 0) return 'out-of-stock'
  if (sku.stock < sku.safetyStock) return 'low-stock'
  return 'in-stock'
}

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return flatSkus.value.filter((sku) => {
    if (category.value !== 'All' && sku.category !== category.value) return false
    if (statusFilter.value !== 'all' && stockStatus(sku) !== statusFilter.value) return false
    if (q && ![sku.code, sku.spuName, sku.colour, sku.size].join(' ').toLowerCase().includes(q)) return false
    return true
  })
})

const spuSummary = computed(() =>
  store.spus.map((spu) => {
    const skus = spu.skcs.flatMap((s) => s.skus)
    return {
      ...spu,
      skuCount: skus.length,
      totalStock: skus.reduce((s, x) => s + x.stock, 0),
      lowCount: skus.filter((x) => x.stock < x.safetyStock).length
    }
  })
)
</script>

<template>
  <div>
    <div class="page-head">
      <h1>Products — SPU → SKC → SKU</h1>
      <p>
        Three-level model: one <strong>SPU</strong> (product) has several <strong>SKCs</strong> (colourways),
        each SKC has several <strong>SKUs</strong> (size variants). Only a SKU carries stock, cost and price.
      </p>
    </div>

    <div class="toolbar">
      <input v-model="query" type="search" placeholder="Search SKU, product, colour, size…" />
      <select v-model="category">
        <option>All</option>
        <option>Apparel</option>
        <option>Footwear</option>
      </select>
      <select v-model="statusFilter">
        <option value="all">All statuses</option>
        <option value="in-stock">In stock</option>
        <option value="low-stock">Low stock</option>
        <option value="out-of-stock">Out of stock</option>
      </select>
      <span class="muted small">{{ filtered.length }} SKUs shown</span>
    </div>

    <div v-for="spu in spuSummary" :key="spu.code" class="spu">
      <button class="spu-head" @click="toggle(spu.code)">
        <span style="font-size: 18px">{{ expanded.has(spu.code) ? '▾' : '▸' }}</span>
        <strong>{{ spu.name }}</strong>
        <span class="mono muted">{{ spu.code }}</span>
        <span class="tag tag-blue">{{ spu.category }}</span>
        <span class="tag tag-grey">{{ spu.season }}</span>
        <span class="muted small" style="margin-left: auto">
          {{ spu.skuCount }} SKUs · {{ spu.totalStock.toLocaleString() }} units
          <span v-if="spu.lowCount"> · <b style="color: var(--red)">{{ spu.lowCount }} below safety stock</b></span>
        </span>
      </button>
      <div v-if="expanded.has(spu.code)" style="padding: 0 16px 12px">
        <div v-for="skc in spu.skcs" :key="skc.code" style="margin-top: 10px">
          <div>
            <span class="swatch" :style="{ background: skc.colourHex }"></span>
            <strong>{{ skc.colour }}</strong>
            <span class="mono muted small"> {{ skc.code }}</span>
          </div>
          <table style="margin-top: 6px">
            <thead>
              <tr><th>SKU</th><th>Size</th><th class="num">Cost</th><th class="num">Price</th><th class="num">Stock</th><th class="num">Safety</th><th>Status</th></tr>
            </thead>
            <tbody>
              <tr v-for="sku in skc.skus" :key="sku.code">
                <td class="mono">{{ sku.code }}</td>
                <td>{{ sku.size }}</td>
                <td class="num">{{ formatCNY(sku.cost) }}</td>
                <td class="num">{{ formatCNY(sku.price) }}</td>
                <td class="num"><strong>{{ sku.stock }}</strong></td>
                <td class="num muted">{{ sku.safetyStock }}</td>
                <td>
                  <span v-if="sku.stock === 0" class="tag tag-red">Out of stock</span>
                  <span v-else-if="sku.stock < sku.safetyStock" class="tag tag-amber">Low stock</span>
                  <span v-else class="tag tag-green">In stock</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="card">
      <h2>All SKUs — flat view (searchable)</h2>
      <table>
        <thead>
          <tr><th>SKU</th><th>Product</th><th>Colour / Size</th><th class="num">Cost</th><th class="num">Price</th><th class="num">Stock</th><th>Status</th></tr>
        </thead>
        <tbody>
          <tr v-for="sku in filtered" :key="sku.code">
            <td class="mono">{{ sku.code }}</td>
            <td>{{ sku.spuName }} <span class="muted small">({{ sku.spuCode }})</span></td>
            <td><span class="swatch" :style="{ background: sku.colourHex }"></span>{{ sku.colour }} · {{ sku.size }}</td>
            <td class="num">{{ formatCNY(sku.cost) }}</td>
            <td class="num">{{ formatCNY(sku.price) }}</td>
            <td class="num"><strong>{{ sku.stock }}</strong></td>
            <td>
              <span v-if="stockStatus(sku) === 'out-of-stock'" class="tag tag-red">Out of stock</span>
              <span v-else-if="stockStatus(sku) === 'low-stock'" class="tag tag-amber">Low stock</span>
              <span v-else class="tag tag-green">In stock</span>
            </td>
          </tr>
          <tr v-if="filtered.length === 0">
            <td colspan="7" class="muted" style="text-align: center; padding: 24px">No SKUs match the current filters.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
