<script setup>
import { ref } from 'vue'
import site from '../site.js'
import PriceList from './PriceList.vue'
import EepromDump from '../drawings/EepromDump.vue'

const { cloning } = site
const { chip } = cloning
const cloned = ref(true)
</script>

<template>
  <section class="band tint">
    <div class="split">
      <div class="words">
        <h2>{{ cloning.title }}</h2>
        <div class="prose"><p v-for="p in cloning.text" :key="p">{{ p }}</p></div>
        <PriceList service="cloning" />
        <div class="points">
          <h3>{{ cloning.pointsTitle }}</h3>
          <ul><li v-for="p in cloning.points" :key="p">{{ p }}</li></ul>
        </div>
      </div>
      <figure>
        <div class="switch" role="group" aria-label="Module contents">
          <button type="button" :aria-pressed="!cloned" @click="cloned = false">{{ chip.before }}</button>
          <button type="button" :aria-pressed="cloned" @click="cloned = true">{{ chip.after }}</button>
        </div>
        <p class="state" aria-live="polite">
          <strong>{{ chip.labels.vin }} {{ cloned ? chip.vin : chip.donorVin }}</strong>
          <span>{{ cloned ? chip.afterNote : chip.beforeNote }}</span>
        </p>
        <EepromDump :vin="chip.vin" :donor-vin="chip.donorVin" :labels="chip.labels" :cloned="cloned" />
        <figcaption>{{ chip.caption }}</figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.split { display: grid; grid-template-columns: 1fr 1fr; gap: 64px clamp(40px, 7vw, 120px); align-items: center; }
.words { display: grid; gap: 28px; }
.points { display: grid; gap: 14px; margin-top: 12px; }
.points ul { display: grid; gap: 10px; padding-left: 1.1em; list-style: disc; }
.switch { display: grid; grid-template-columns: 1fr 1fr; padding: 4px; border-radius: 12px; background: var(--rule); }
.switch button { min-height: 46px; border: 0; border-radius: 9px; background: none; font-weight: 550; transition: background-color 0.2s, color 0.2s; }
.switch button[aria-pressed='true'] { background: var(--ink); color: var(--page); }
.state { display: grid; margin: 24px 0 18px; }
.state strong { font-size: clamp(1.1rem, 0.9rem + 0.8vw, 1.5rem); font-weight: 550; letter-spacing: -0.01em; }
.state span { color: var(--ink-soft); }
figcaption { margin-top: 18px; font-size: 0.93rem; color: var(--ink-soft); }
@media (max-width: 900px) { .split { grid-template-columns: minmax(0, 1fr); } }
</style>
