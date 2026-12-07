<script setup lang="ts">
import { computed, ref } from 'vue'
import { adjustInventory, store } from '../data/mock'

const warehouse = ref<'All' | string>('All')
const onlyLow = ref(false)
const lastAction = ref('')

const warehouses = computed(() => [...new Set(store.inventory.map((i) => i.warehouse))])

const filtered = computed(() =>
  store.inventory.filter((item) => {
    if (warehouse.value !== 'All' && item.warehouse !== warehouse.value) return false
    if (onlyLow.value && item.qty >= item.safetyStock) return false
    return true
  })
)

const lowCount = computed(() => store.inventory.filter((i) => i.qty < i.safetyStock).length)
const totalUnits = computed(() => store.inventory.reduce((s, i) => s + i.qty, 0))

function stockLevel(item: { qty: number; safetyStock: number }): number {
  // Bar is relative to 2× safety stock so low items are visibly short.
  return Math.min(100, Math.round((item.qty / (item.safetyStock * 2)) * 100))
}
function levelClass(item: { qty: number; safetyStock: number }): string {
  if (item.qty === 0) return 'progress low'
  if (item.qty < item.safetyStock) return 'progress mid'
  return 'progress'
}
function stockIn(item: { skuCode: string }): void {
  adjustInventory(item.skuCode, 50)
  lastAction.value = `Stock-in: +50 units for ${item.skuCode}.`
}
function stockOut(item: { skuCode: string }): void {
  adjustInventory(item.skuCode, -10)
  lastAction.value = `Stock-out: −10 units for ${item.skuCode} (simulated shipment).`
}
</script>

<template>
  <div>
    <div class="page-head">
      <h1>Inventory</h1>
      <p>{{ totalUnits.toLocaleString() }} units across {{ warehouses.length }} warehouses · {{ lowCount }} items below safety stock. Stock-in / stock-out updates the product catalogue too.</p>
    </div>

    <div class="toolbar">
      <select v-model="warehouse">
        <option>All</option>
        <option v-for="w in warehouses" :key="w">{{ w }}</option>
      </select>
      <label style="display: flex; align-items: center; gap: 6px">
        <input v-model="onlyLow" type="checkbox" /> Only below safety stock
      </label>
      <span v-if="lastAction" class="tag tag-blue">{{ lastAction }}</span>
    </div>

    <div class="card" style="padding: 6px 18px">
      <table>
        <thead>
          <tr><th>SKU</th><th>Product</th><th>Warehouse</th><th class="num">On hand</th><th class="num">Safety</th><th>Level</th><th>Status</th><th>Last inbound</th><th>Actions</th></tr>
        </thead>
        <tbody>
          <tr v-for="item in filtered" :key="item.skuCode + item.warehouse">
            <td class="mono">{{ item.skuCode }}</td>
            <td>{{ item.spuName }} · {{ item.colour }} · {{ item.size }}</td>
            <td>{{ item.warehouse }}</td>
            <td class="num"><strong>{{ item.qty }}</strong></td>
            <td class="num muted">{{ item.safetyStock }}</td>
            <td><div :class="levelClass(item)"><i :style="{ width: Math.max(4, stockLevel(item)) + '%' }"></i></div></td>
            <td>
              <span v-if="item.qty === 0" class="tag tag-red">Out of stock</span>
              <span v-else-if="item.qty < item.safetyStock" class="tag tag-amber">Low stock</span>
              <span v-else class="tag tag-green">OK</span>
            </td>
            <td>{{ item.lastInbound }}</td>
            <td style="white-space: nowrap">
              <button class="btn btn-sm" @click="stockIn(item)">+50 in</button>
              <button class="btn btn-sm" style="margin-left: 6px" :disabled="item.qty === 0" @click="stockOut(item)">−10 out</button>
            </td>
          </tr>
          <tr v-if="filtered.length === 0">
            <td colspan="9" class="muted" style="text-align: center; padding: 24px">No inventory items match the current filters.</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="muted small" style="margin-top: 12px">
      Note: this demo keeps state in memory only — refresh the page to reset to the mock snapshot.
      A production ERP would persist every stock movement as an auditable ledger entry.
    </p>
  </div>
</template>
