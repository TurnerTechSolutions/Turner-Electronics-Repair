<script setup>
import site from '../site.js'
import PriceList from './PriceList.vue'
import ObdPort from '../drawings/ObdPort.vue'

const { diagnostics } = site
</script>

<template>
  <section class="band">
    <div class="split">
      <figure>
        <ObdPort :labels="diagnostics.port" />
        <figcaption>{{ diagnostics.port.caption }}</figcaption>
      </figure>
      <div class="words">
        <h2>{{ diagnostics.title }}</h2>
        <div class="prose"><p v-for="p in diagnostics.text" :key="p">{{ p }}</p></div>
        <PriceList service="diagnostics" class="rates" />
        <h3>{{ diagnostics.listTitle }}</h3>
        <ul><li v-for="item in diagnostics.list" :key="item">{{ item }}</li></ul>
        <p class="area">{{ diagnostics.area }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.rates { margin-top: 14px; }
h2 { margin-bottom: 16px; }
.split { display: grid; grid-template-columns: 1fr 1fr; gap: 56px clamp(40px, 7vw, 120px); align-items: center; }
.words { display: grid; gap: 14px; }
.words h3 { margin: 20px 0 4px; }
li { padding: 13px 0; border-top: 1px solid var(--rule); }
.area { font-weight: 550; padding-top: 16px; border-top: 1px solid var(--rule); }
figcaption { margin-top: 14px; max-width: 48ch; font-size: 0.93rem; color: var(--ink-soft); }
@media (max-width: 860px) {
  .split { grid-template-columns: minmax(0, 1fr); }
  figure { order: 2; }
}
</style>
