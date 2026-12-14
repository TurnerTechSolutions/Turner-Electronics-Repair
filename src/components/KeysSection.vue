<script setup>
import site from '../site.js'
import PriceList from './PriceList.vue'

const { keys } = site
</script>

<template>
  <section class="band field">
    <div class="opener">
      <h2>{{ keys.title }}</h2>
      <p class="prose">{{ keys.text }}</p>
    </div>
    <dl class="jobs">
      <div v-for="job in keys.jobs" :key="job.title">
        <dt>{{ job.title }}</dt>
        <dd>{{ job.text }}</dd>
      </div>
    </dl>
    <PriceList service="keys" class="rates" />
  </section>
</template>

<style scoped>
.rates { margin-top: 48px; }
.jobs { margin-top: clamp(48px, 6vw, 88px); }
.jobs > div { display: grid; grid-template-columns: 7fr 5fr; gap: 6px clamp(32px, 6vw, 96px); align-items: baseline; padding: clamp(18px, 2vw, 28px) 0; border-top: 1px solid var(--field-rule); }
dt { font-size: clamp(1.5rem, 1.2rem + 1.2vw, 2.3rem); font-weight: 450; letter-spacing: -0.022em; line-height: 1.15; }
dd { color: var(--field-soft); }
@media (max-width: 760px) { .jobs > div { grid-template-columns: minmax(0, 1fr); } }
</style>
