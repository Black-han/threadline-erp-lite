<script setup lang="ts">
import { computed, ref } from 'vue'
import { store } from '../data/mock'

const sortBy = ref<'rating' | 'leadTimeDays' | 'onTimeRate'>('rating')

const sorted = computed(() =>
  [...store.suppliers].sort((a, b) => {
    if (sortBy.value === 'leadTimeDays') return a.leadTimeDays - b.leadTimeDays
    return b[sortBy.value] - a[sortBy.value]
  })
)

function stars(rating: number): string {
  const full = Math.round(rating)
  return '★'.repeat(full) + '☆'.repeat(5 - full)
}
</script>

<template>
  <div>
    <div class="page-head">
      <h1>Suppliers</h1>
      <p>Qualified vendors for apparel and footwear. Rating, lead time and on-time rate drive who gets the next purchase order.</p>
    </div>

    <div class="toolbar">
      <label>
        Sort by
        <select v-model="sortBy" style="margin-left: 6px">
          <option value="rating">Rating</option>
          <option value="onTimeRate">On-time rate</option>
          <option value="leadTimeDays">Lead time (shortest first)</option>
        </select>
      </label>
    </div>

    <div class="card" style="padding: 6px 18px">
      <table>
        <thead>
          <tr><th>Supplier</th><th>Location</th><th>Category</th><th>Rating</th><th class="num">Lead time</th><th class="num">On-time</th><th class="num">Active orders</th><th>Contact</th></tr>
        </thead>
        <tbody>
          <tr v-for="s in sorted" :key="s.id">
            <td><strong>{{ s.name }}</strong><div class="muted small mono">{{ s.id }}</div></td>
            <td>{{ s.country }}</td>
            <td>{{ s.category }}</td>
            <td><span class="stars">{{ stars(s.rating) }}</span> {{ s.rating.toFixed(1) }}</td>
            <td class="num">{{ s.leadTimeDays }} days</td>
            <td class="num">{{ s.onTimeRate }}%</td>
            <td class="num">{{ s.activeOrders }}</td>
            <td>{{ s.contact }}<div class="muted small">{{ s.email }}</div></td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="muted small" style="margin-top: 12px">
      Supplier names and contacts in this demo are fictional. In a real system this page would also
      show qualification documents, payment terms and per-supplier price lists.
    </p>
  </div>
</template>
