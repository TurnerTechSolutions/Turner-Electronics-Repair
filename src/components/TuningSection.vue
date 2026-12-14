<script setup>
import site from '../site.js'
import PriceList from './PriceList.vue'

const { tuning } = site
</script>

<template>
  <section class="band tint">
    <h2>{{ tuning.title }}</h2>
    <div class="items">
      <article v-for="item in tuning.items" :key="item.title">
        <h3>{{ item.title }}</h3>
        <p>{{ item.text }}</p>
      </article>
    </div>
    <PriceList service="tuning" class="rates" />
    <p class="notice">{{ tuning.notice }}</p>
  </section>
</template>

<style scoped>
.rates { margin-top: 48px; }
.items { display: grid; grid-template-columns: 1fr 1fr; gap: 32px clamp(32px, 6vw, 96px); margin-top: clamp(40px, 5vw, 72px); }
article { display: grid; gap: 14px; align-content: start; }
article p { color: var(--ink-soft); max-width: 60ch; }
h3 { font-size: clamp(1.6rem, 1.3rem + 1vw, 2.2rem); letter-spacing: -0.022em; }
.notice { margin-top: clamp(40px, 5vw, 64px); padding-top: 22px; border-top: 1px solid var(--rule); }
@media (max-width: 760px) { .items { grid-template-columns: minmax(0, 1fr); } }
</style>
