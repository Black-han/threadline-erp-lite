<script setup lang="ts">
import { computed } from 'vue'
import { formatCNY, monthlyFlow, poTotal, store } from '../data/mock'
import type { ViewKey } from '../types'

const emit = defineEmits<{ (e: 'go', view: ViewKey): void }>()

const allSkus = computed(() =>
  store.spus.flatMap((spu) =>
    spu.skcs.flatMap((skc) =>
      skc.skus.map((sku) => ({ ...sku, spuName: spu.name, colour: skc.colour }))
    )
  )
)

const totalSkus = computed(() => allSkus.value.length)
const totalStock = computed(() => allSkus.value.reduce((s, x) => s + x.stock, 0))
const inventoryValue = computed(() =>
  allSkus.value.reduce((s, x) => s + x.stock * x.cost, 0)
)
const lowStock = computed(() =>
  allSkus.value.filter((x) => x.stock > 0 && x.stock < x.safetyStock)
)
const outOfStock = computed(() => allSkus.value.filter((x) => x.stock === 0))
const openOrders = computed(() =>
  store.purchaseOrders.filter((p) => p.status !== 'received' && p.status !== 'cancelled')
)
const openOrderValue = computed(() => openOrders.value.reduce((s, p) => s + poTotal(p), 0))
const recentOrders = computed(() =>
  [...store.purchaseOrders].sort((a, b) => b.orderDate.localeCompare(a.orderDate)).slice(0, 5)
)

const maxFlow = computed(() => Math.max(...monthlyFlow.map((m) => Math.max(m.inbound, m.outbound))))

function statusLabel(stock: number, safety: number): string {
  if (stock === 0) return 'Out of stock'
  if (stock < safety) return 'Low stock'
  return 'In stock'
}
function statusClass(stock: number, safety: number): string {
  if (stock === 0) return 'tag-red'
  if (stock < safety) return 'tag-amber'
  return 'tag-green'
}
function poStatusClass(status: string): string {
  if (status === 'received') return 'tag-green'
  if (status === 'confirmed') return 'tag-blue'
  if (status === 'draft') return 'tag-grey'
  return 'tag-amber'
}
</script>

<template>
  <div>
    <div class="page-head">
      <h1>Dashboard</h1>
      <p>Apparel &amp; footwear supply chain at a glance — AW26 / SS26 seasons, 2 warehouses.</p>
    </div>

    <div class="grid-kpi">
      <div class="card">
        <div class="kpi-label">Total SKUs</div>
        <div class="kpi-value">{{ totalSkus }}</div>
        <div class="kpi-sub">{{ store.spus.length }} SPUs · {{ totalStock.toLocaleString() }} units on hand</div>
      </div>
      <div class="card">
        <div class="kpi-label">Inventory value (cost)</div>
        <div class="kpi-value">{{ formatCNY(inventoryValue) }}</div>
        <div class="kpi-sub">At unit cost, ex-VAT</div>
      </div>
      <div class="card">
        <div class="kpi-label">Open purchase orders</div>
        <div class="kpi-value">{{ openOrders.length }}</div>
        <div class="kpi-sub">{{ formatCNY(openOrderValue) }} committed</div>
      </div>
      <div class="card">
        <div class="kpi-label">Stock alerts</div>
        <div class="kpi-value">{{ lowStock.length + outOfStock.length }}</div>
        <div class="kpi-sub"><b>{{ outOfStock.length }} out of stock</b> · {{ lowStock.length }} low stock</div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h2>Inbound vs outbound — units / month</h2>
        <div class="bar-row">
          <div v-for="m in monthlyFlow" :key="m.month" class="bar-col">
            <div class="bar-pair">
              <div class="bar bar-in" :style="{ height: Math.round((m.inbound / maxFlow) * 92) + 'px' }" :title="`Inbound ${m.inbound}`"></div>
              <div class="bar bar-out" :style="{ height: Math.round((m.outbound / maxFlow) * 92) + 'px' }" :title="`Outbound ${m.outbound}`"></div>
            </div>
            <div class="bar-label">{{ m.month }}</div>
          </div>
        </div>
        <div class="legend">
          <span><i style="background: var(--accent)"></i>Inbound (received)</span>
          <span><i style="background: #94a3b8"></i>Outbound (shipped)</span>
        </div>
        <p class="muted small" style="margin-top: 12px">
          Peak inbound in November (AW26 replenishment) ahead of the winter selling season.
        </p>
      </div>

      <div class="card">
        <h2>Needs attention</h2>
        <div v-if="outOfStock.length === 0 && lowStock.length === 0" class="muted">No stock alerts. All SKUs are above safety stock.</div>
        <div v-for="sku in [...outOfStock, ...lowStock].slice(0, 6)" :key="sku.code" class="list-row">
          <div>
            <strong>{{ sku.spuName }}</strong>
            <div class="muted small">{{ sku.colour }} · {{ sku.size }} · <span class="mono">{{ sku.code }}</span></div>
          </div>
          <span class="tag" :class="statusClass(sku.stock, sku.safetyStock)">{{ statusLabel(sku.stock, sku.safetyStock) }}</span>
        </div>
        <button class="btn" style="margin-top: 12px" @click="emit('go', 'inventory')">Open inventory →</button>
      </div>
    </div>

    <div class="card" style="margin-top: 16px">
      <h2>Recent purchase orders</h2>
      <table>
        <thead>
          <tr><th>Order</th><th>Supplier</th><th>Order date</th><th>Expected</th><th>Status</th><th class="num">Amount</th></tr>
        </thead>
        <tbody>
          <tr v-for="po in recentOrders" :key="po.code">
            <td class="mono">{{ po.code }}</td>
            <td>{{ po.supplierName }}</td>
            <td>{{ po.orderDate }}</td>
            <td>{{ po.expectedDate }}</td>
            <td><span class="tag" :class="poStatusClass(po.status)">{{ po.status }}</span></td>
            <td class="num">{{ formatCNY(poTotal(po)) }}</td>
          </tr>
        </tbody>
      </table>
      <button class="btn" style="margin-top: 12px" @click="emit('go', 'orders')">View all orders →</button>
    </div>
  </div>
</template>
