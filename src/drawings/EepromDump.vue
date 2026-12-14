<script setup>
// A short memory listing with the bytes that tie a module to one car marked in place.
// "cloned" switches between a donor module's contents and the customer's.
import { computed } from 'vue'

const props = defineProps({
  vin: { type: String, required: true },
  donorVin: { type: String, required: true },
  labels: { type: Object, required: true },
  cloned: Boolean,
})

const WIDTH = 8
const ROWS = 14
const regions = [
  { key: 'vin', start: 0x10, end: 0x21 },
  { key: 'immo', start: 0x30, end: 0x40 },
  { key: 'coding', start: 0x48, end: 0x56 },
  { key: 'adapt', start: 0x60, end: 0x70 },
]
const regionAt = (address) => regions.find((r) => address >= r.start && address < r.end)

function read(address, vin, seed) {
  const region = regionAt(address)
  if (region?.key === 'vin') return vin.charCodeAt(address - region.start)
  if (region) return (address * 73 + seed) % 251
  return address < 6 ? (address * 73 + 41) % 251 : 0xff // 0xFF is an erased cell
}

const rows = computed(() =>
  Array.from({ length: ROWS }, (_, row) => {
    const start = row * WIDTH
    return {
      address: start.toString(16).toUpperCase().padStart(4, '0'),
      label: regions.find((r) => r.start === start)?.key,
      bytes: Array.from({ length: WIDTH }, (_, col) => {
        const value = props.cloned ? read(start + col, props.vin, 41) : read(start + col, props.donorVin, 118)
        return { text: value.toString(16).toUpperCase().padStart(2, '0'), marked: !!regionAt(start + col), delay: `${(start + col) * 7}ms` }
      }),
    }
  }),
)
</script>

<template>
  <div class="dump" :class="{ cloned }" role="img" :aria-label="`Memory listing with marked areas: ${Object.values(labels).join(', ')}`">
    <div v-for="row in rows" :key="row.address" class="row">
      <span class="address">{{ row.address }}</span>
      <span v-for="(byte, i) in row.bytes" :key="i" class="byte" :class="{ marked: byte.marked }" :style="{ transitionDelay: byte.delay }">{{ byte.text }}</span>
      <span class="label">{{ row.label ? labels[row.label] : '' }}</span>
    </div>
  </div>
</template>

<style scoped>
.dump { font-size: clamp(0.82rem, 0.6rem + 0.75vw, 1.1rem); line-height: 1; }
.row { display: grid; grid-template-columns: 3.2em repeat(8, minmax(0, 2.3em)) minmax(5.6em, 1fr); align-items: center; height: 2.1em; }
.address { color: var(--ink-soft); }
.byte { height: 100%; display: grid; place-items: center; color: var(--ink-soft); font-variant-numeric: tabular-nums; }
.marked { background: var(--rule); color: var(--ink); font-weight: 550; transition: background-color 0.2s, color 0.2s; }
.cloned .marked { background: var(--field); color: var(--field-ink); }
.label { padding-left: 1em; font-weight: 550; line-height: 1.1; }
</style>
