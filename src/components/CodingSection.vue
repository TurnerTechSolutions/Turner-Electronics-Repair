<script setup>
import { computed, ref } from 'vue'
import site from '../site.js'
import PriceList from './PriceList.vue'
import { request } from '../request.js'

const { coding } = site
const brandName = ref(coding.brands[0].name)
const brand = computed(() => coding.brands.find((b) => b.name === brandName.value))
const askLabel = computed(() => {
  const count = request.options.length
  return count === 1 ? coding.askOne : coding.askMany.replace('{count}', count)
})
</script>

<template>
  <section class="band">
    <div class="opener">
      <h2>{{ coding.title }}</h2>
      <p class="prose">{{ coding.text }}</p>
    </div>

    <div class="picker">
      <div class="brands" role="group" aria-label="Vehicle brand">
        <button v-for="b in coding.brands" :key="b.name" type="button" :aria-pressed="b.name === brandName" @click="brandName = b.name">
          {{ b.name }}<span>{{ b.note }}</span>
        </button>
      </div>
      <div>
        <PriceList service="coding" class="rates" />
        <ul>
          <li v-for="option in brand.options" :key="`${brand.name}: ${option}`">
            <label>
              <span>{{ option }}</span>
              <input v-model="request.options" type="checkbox" role="switch" :value="`${brand.name}: ${option}`" />
            </label>
          </li>
        </ul>
        <div class="ask">
          <a v-if="request.options.length" class="button" href="#contact">{{ askLabel }}</a>
          <p v-else>{{ coding.hint }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.rates { max-width: none; margin-bottom: 32px; }
.picker { display: grid; grid-template-columns: 5fr 7fr; gap: 32px clamp(32px, 6vw, 96px); margin-top: clamp(48px, 6vw, 88px); }
.brands { display: grid; gap: 22px; align-content: start; justify-items: start; }
.brands button { padding: 0; border: 0; background: none; text-align: left; font-size: clamp(1.5rem, 1.2rem + 1.2vw, 2.3rem); font-weight: 450; letter-spacing: -0.022em; line-height: 1.15; color: var(--ink-soft); opacity: 0.75; transition: opacity 0.15s; }
.brands button:hover { opacity: 1; }
.brands button[aria-pressed='true'] { color: var(--ink); opacity: 1; }
.brands span { display: block; margin-top: 6px; font-size: 1rem; font-weight: 400; letter-spacing: 0; line-height: 1.4; }

li { border-top: 1px solid var(--rule); }
label { display: flex; align-items: center; justify-content: space-between; gap: 24px; min-height: 66px; padding: 10px 0; font-size: 1.12rem; line-height: 1.35; cursor: pointer; }
input { flex: none; appearance: none; position: relative; width: 52px; height: 30px; margin: 0; border-radius: 15px; background: var(--ink-soft); opacity: 0.55; cursor: pointer; transition: background-color 0.2s, opacity 0.2s; }
input::before { content: ''; position: absolute; top: 3px; left: 3px; width: 24px; height: 24px; border-radius: 50%; background: #fff; transition: transform 0.2s; }
input:checked { background: var(--field); opacity: 1; }
input:checked::before { transform: translateX(22px); }
.ask { display: flex; align-items: center; min-height: 54px; margin-top: 18px; color: var(--ink-soft); }
@media (max-width: 860px) { .picker { grid-template-columns: minmax(0, 1fr); } }
</style>
