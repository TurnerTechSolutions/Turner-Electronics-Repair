<script setup>
// Prices for one service, from "pricing" in site.yaml.
// Rows with a blank price are skipped. With none left, nothing is shown.
import site from '../site.js'

const props = defineProps({ service: { type: String, required: true } })

const isBlank = (price) => price == null || String(price).trim() === ''
// 120 becomes $120. Text such as "From $250" is shown as written.
const format = (price) => (typeof price === 'number' ? `$${price.toLocaleString('en-US')}` : price)

const rows = (site.pricing?.[props.service] ?? []).filter((row) => !isBlank(row.price))
</script>

<template>
  <dl v-if="rows.length" class="prices">
    <div v-for="row in rows" :key="row.label">
      <dt>{{ row.label }}</dt>
      <dd>{{ format(row.price) }}</dd>
    </div>
  </dl>
</template>

<style scoped>
.prices { width: 100%; max-width: 640px; }
div { display: flex; align-items: baseline; justify-content: space-between; gap: 24px; padding: 14px 0; border-top: 1px solid var(--rule); }
div:last-child { border-bottom: 1px solid var(--rule); }
.field div { border-color: var(--field-rule); }
dt { font-size: 1.12rem; }
dd { font-size: clamp(1.5rem, 1.3rem + 0.8vw, 2rem); font-weight: 500; letter-spacing: -0.02em; line-height: 1.15; text-align: right; }
</style>
