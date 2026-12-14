<script setup>
import { computed, ref } from 'vue'
import site from '../site.js'
import PriceList from './PriceList.vue'

const { repair } = site
const SHORT_LIST = 7
const types = ['All', ...new Set(repair.modules.map((m) => m.type))]
const type = ref('All')
const query = ref('')
const full = ref(false)

const matches = computed(() => {
  const words = query.value.toLowerCase().split(/\s+/).filter(Boolean)
  return repair.modules.filter((m) => {
    if (type.value !== 'All' && m.type !== type.value) return false
    const text = Object.values(m).join(' ').toLowerCase()
    return words.every((word) => text.includes(word))
  })
})
// Only the untouched list is shortened. A search or filter shows every match.
const browsing = computed(() => type.value === 'All' && !query.value.trim())
const canExpand = computed(() => browsing.value && matches.value.length > SHORT_LIST)
const shown = computed(() => (canExpand.value && !full.value ? matches.value.slice(0, SHORT_LIST) : matches.value))
</script>

<template>
  <section class="band">
    <div class="opener">
      <h2>{{ repair.title }}</h2>
      <p class="prose">{{ repair.text }}</p>
    </div>

    <div class="controls">
      <div class="types" role="group" aria-label="Module type">
        <button v-for="t in types" :key="t" type="button" :aria-pressed="type === t" @click="type = t">{{ t }}</button>
      </div>
      <label class="search">
        <span class="sr-only">{{ repair.searchLabel }}</span>
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M13.2 13.2 18 18M8.5 15a6.5 6.5 0 1 1 0-13 6.5 6.5 0 0 1 0 13z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" /></svg>
        <input id="module-search" v-model="query" type="search" autocomplete="off" :placeholder="repair.searchLabel" />
      </label>
    </div>

    <table>
      <thead>
        <tr><th v-for="c in repair.columns" :key="c" scope="col">{{ c }}</th></tr>
      </thead>
      <tbody>
        <tr v-for="m in shown" :key="m.name">
          <th scope="row">{{ m.name }}</th>
          <td>{{ m.vehicles }}</td>
          <td>{{ m.fault }}</td>
          <td>{{ m.service }}</td>
        </tr>
      </tbody>
    </table>
    <p class="empty" role="status">{{ shown.length ? '' : repair.empty }}</p>
    <button v-if="canExpand" class="more" type="button" :aria-expanded="full" @click="full = !full">
      {{ full ? repair.showLess : `${repair.showAll} (${matches.length})` }}
    </button>

    <PriceList service="repair" class="rates" />

    <div class="articles">
      <article v-for="a in repair.articles" :key="a.title">
        <h3>{{ a.title }}</h3>
        <div class="prose"><p v-for="p in a.text" :key="p">{{ p }}</p></div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.rates { margin-top: 48px; }
.controls { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 18px 40px; margin: clamp(40px, 5vw, 72px) 0 20px; }
.types { display: flex; flex-wrap: wrap; gap: 4px; margin-left: -14px; }
.types button { min-height: 44px; padding: 0 14px; border: 0; border-radius: 8px; background: none; color: var(--ink-soft); transition: background-color 0.15s, color 0.15s; }
.types button:hover { color: var(--ink); }
.types button[aria-pressed='true'] { background: var(--ink); color: var(--page); }
.search { position: relative; flex: 0 1 380px; }
.search svg { position: absolute; left: 16px; top: 15px; color: var(--ink-soft); }
.search input { width: 100%; height: 50px; padding: 0 14px 0 46px; border: 1px solid transparent; border-radius: var(--radius); background: var(--tint); font-size: 1rem; }
.search input::placeholder { color: var(--ink-soft); opacity: 1; }

table { width: 100%; border-collapse: collapse; table-layout: fixed; line-height: 1.45; }
th, td { padding: 24px 32px 24px 0; text-align: left; vertical-align: top; }
thead th { padding-block: 12px; font-size: 0.93rem; font-weight: 400; color: var(--ink-soft); }
tbody tr { border-top: 1px solid var(--rule); }
tbody th { font-size: 1.22rem; font-weight: 550; letter-spacing: -0.012em; line-height: 1.3; }
td { color: var(--ink-soft); }
td:last-child { color: var(--ink); padding-right: 0; }
tbody tr { transition: background-color 0.15s; }
@media (hover: hover) { tbody tr:hover { background: var(--tint); box-shadow: -20px 0 var(--tint), 20px 0 var(--tint); } }
.empty:not(:empty) { padding: 32px 0; max-width: 56ch; font-size: 1.15rem; }
.more { min-height: 54px; width: 100%; border: 0; border-radius: var(--radius); background: var(--tint); font-weight: 550; }
.more:hover { text-decoration: underline; }

.articles { display: grid; grid-template-columns: 1fr 1fr; gap: 48px clamp(32px, 6vw, 96px); margin-top: clamp(64px, 8vw, 120px); }
article { display: grid; gap: 18px; align-content: start; }
article h3 { font-size: clamp(1.6rem, 1.3rem + 1vw, 2.2rem); letter-spacing: -0.022em; }

@media (max-width: 760px) {
  .articles { grid-template-columns: minmax(0, 1fr); }
  .search { flex-basis: 100%; }
  thead { position: absolute; clip-path: inset(50%); width: 1px; height: 1px; overflow: hidden; }
  table, tbody, tr, tbody th, td { display: block; }
  tbody tr { padding: 20px 0; }
  tbody th, td { padding: 3px 0; }
}
</style>
