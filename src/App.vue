<script setup lang="ts">
import { ref } from 'vue'
import type { ViewKey } from './types'
import Dashboard from './components/Dashboard.vue'
import ProductTable from './components/ProductTable.vue'
import PurchaseOrders from './components/PurchaseOrders.vue'
import Inventory from './components/Inventory.vue'
import Suppliers from './components/Suppliers.vue'

const view = ref<ViewKey>('dashboard')

const nav: { key: ViewKey; label: string }[] = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'products', label: 'Products' },
  { key: 'orders', label: 'Purchase Orders' },
  { key: 'inventory', label: 'Inventory' },
  { key: 'suppliers', label: 'Suppliers' }
]
</script>

<template>
  <div class="app-shell">
    <header class="topbar">
      <div class="brand">Threadline <span>ERP Lite</span></div>
      <nav>
        <button
          v-for="item in nav"
          :key="item.key"
          class="nav-btn"
          :class="{ active: view === item.key }"
          @click="view = item.key"
        >
          {{ item.label }}
        </button>
      </nav>
      <span class="env">Demo · Mock data · CNY</span>
    </header>

    <main class="main">
      <Dashboard v-if="view === 'dashboard'" @go="view = $event" />
      <ProductTable v-else-if="view === 'products'" />
      <PurchaseOrders v-else-if="view === 'orders'" />
      <Inventory v-else-if="view === 'inventory'" />
      <Suppliers v-else-if="view === 'suppliers'" />
    </main>

    <footer class="footer">
      Threadline ERP Lite v0.1.0 · MIT License · Simplified open-source demo for apparel &amp;
      footwear supply chains. All data is fictional mock data. Built with Grok.
    </footer>
  </div>
</template>
