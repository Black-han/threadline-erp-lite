<script setup lang="ts">
import { computed, ref } from 'vue'
import { advancePurchaseOrder, formatCNY, poTotal, store } from '../data/mock'
import type { PurchaseOrder, PurchaseOrderStatus } from '../types'

const statusFilter = ref<'all' | PurchaseOrderStatus>('all')
const selected = ref<PurchaseOrder | null>(null)

const filtered = computed(() => {
  const list = [...store.purchaseOrders].sort((a, b) => b.orderDate.localeCompare(a.orderDate))
  if (statusFilter.value === 'all') return list
  return list.filter((p) => p.status === statusFilter.value)
})

const counts = computed(() => {
  const c: Record<string, number> = { all: store.purchaseOrders.length }
  for (const p of store.purchaseOrders) c[p.status] = (c[p.status] ?? 0) + 1
  return c
})

function statusClass(status: string): string {
  if (status === 'received') return 'tag-green'
  if (status === 'confirmed') return 'tag-blue'
  if (status === 'draft') return 'tag-grey'
  if (status === 'cancelled') return 'tag-red'
  return 'tag-amber'
}

function nextActionLabel(po: PurchaseOrder): string | null {
  if (po.status === 'draft') return 'Submit'
  if (po.status === 'submitted') return 'Confirm'
  if (po.status === 'confirmed') return 'Mark received'
  return null
}

function advance(po: PurchaseOrder): void {
  advancePurchaseOrder(po.code)
  // Refresh the open modal to show the new status (receiving also adds stock).
  const updated = store.purchaseOrders.find((p) => p.code === po.code)
  if (updated && selected.value) selected.value = updated
}
</script>

<template>
  <div>
    <div class="page-head">
      <h1>Purchase Orders</h1>
      <p>Click a row to see line items. Advancing a confirmed order to “received” books the goods into inventory.</p>
    </div>

    <div class="toolbar">
      <select v-model="statusFilter">
        <option value="all">All statuses ({{ counts.all }})</option>
        <option value="draft">Draft ({{ counts.draft ?? 0 }})</option>
        <option value="submitted">Submitted ({{ counts.submitted ?? 0 }})</option>
        <option value="confirmed">Confirmed ({{ counts.confirmed ?? 0 }})</option>
        <option value="received">Received ({{ counts.received ?? 0 }})</option>
      </select>
      <span class="muted small">Total committed on this page: {{ formatCNY(filtered.reduce((s, p) => s + poTotal(p), 0)) }}</span>
    </div>

    <div class="card" style="padding: 6px 18px">
      <table>
        <thead>
          <tr><th>Order</th><th>Supplier</th><th>Order date</th><th>Expected</th><th>Lines</th><th>Status</th><th class="num">Amount</th><th></th></tr>
        </thead>
        <tbody>
          <tr v-for="po in filtered" :key="po.code" class="clickable" @click="selected = po">
            <td class="mono">{{ po.code }}</td>
            <td>{{ po.supplierName }}</td>
            <td>{{ po.orderDate }}</td>
            <td>{{ po.expectedDate }}</td>
            <td>{{ po.lines.length }}</td>
            <td><span class="tag" :class="statusClass(po.status)">{{ po.status }}</span></td>
            <td class="num"><strong>{{ formatCNY(poTotal(po)) }}</strong></td>
            <td><button class="btn btn-sm" @click.stop="selected = po">Detail</button></td>
          </tr>
          <tr v-if="filtered.length === 0">
            <td colspan="8" class="muted" style="text-align: center; padding: 24px">No purchase orders with this status.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="selected" class="modal-backdrop" @click.self="selected = null">
      <div class="modal">
        <h2>{{ selected.code }}</h2>
        <p class="muted">
          {{ selected.supplierName }} · ordered {{ selected.orderDate }} · expected {{ selected.expectedDate }}
          <span class="tag" :class="statusClass(selected.status)" style="margin-left: 8px">{{ selected.status }}</span>
        </p>
        <table>
          <thead>
            <tr><th>SKU</th><th>Product</th><th class="num">Qty</th><th class="num">Unit cost</th><th class="num">Line total</th></tr>
          </thead>
          <tbody>
            <tr v-for="line in selected.lines" :key="line.skuCode">
              <td class="mono">{{ line.skuCode }}</td>
              <td>{{ line.spuName }} · {{ line.colour }} · {{ line.size }}</td>
              <td class="num">{{ line.qty }}</td>
              <td class="num">{{ formatCNY(line.unitCost) }}</td>
              <td class="num"><strong>{{ formatCNY(line.qty * line.unitCost) }}</strong></td>
            </tr>
          </tbody>
        </table>
        <p style="text-align: right; font-size: 16px">Total: <strong>{{ formatCNY(poTotal(selected)) }}</strong></p>
        <div class="actions">
          <button class="btn" @click="selected = null">Close</button>
          <button
            v-if="nextActionLabel(selected)"
            class="btn btn-primary"
            @click="advance(selected)"
          >
            {{ nextActionLabel(selected) }}
          </button>
          <span v-else class="muted small" style="align-self: center">This order is closed — no further action.</span>
        </div>
      </div>
    </div>
  </div>
</template>
