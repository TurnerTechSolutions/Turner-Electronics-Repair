<script setup>
// SAE J1962 diagnostic connector, looking into the port from the driver's side.
defineProps({ labels: { type: Object, required: true } })

const pins = Array.from({ length: 16 }, (_, i) => ({
  n: i + 1,
  x: 112 + (i % 8) * 54,
  y: i < 8 ? 128 : 208,
}))
const used = [4, 5, 6, 14, 16]
</script>

<template>
  <svg viewBox="0 0 600 350" role="img" aria-label="OBD2 port pin layout. Pins 4 and 5 are grounds, pin 6 is CAN high, pin 14 is CAN low and pin 16 is battery positive.">
    <path d="M46 72H554a14 14 0 0 1 14 17L530 262a16 16 0 0 1-16 12H86a16 16 0 0 1-16-12L32 89A14 14 0 0 1 46 72z" class="shell" />
    <path d="M66 92H534a6 6 0 0 1 6 8L510 244a12 12 0 0 1-12 10H102a12 12 0 0 1-12-10L60 100a6 6 0 0 1 6-8z" class="well" />
    <rect x="96" y="166" width="408" height="14" rx="2" class="shell" />
    <g v-for="p in pins" :key="p.n" :class="{ used: used.includes(p.n) }">
      <rect :x="p.x - 17" :y="p.y - 20" width="34" height="40" rx="6" class="pin" />
      <text :x="p.x" :y="p.y + 7" text-anchor="middle" class="num">{{ p.n }}</text>
    </g>
    <g class="lead">
      <path d="M274 108V54H328V108" /><path d="M382 108V54H420" />
      <path d="M382 228V300H360" /><path d="M490 228V300" />
    </g>
    <path class="lead-inside" d="M274 108V72M328 108V72M382 108V72M382 228V274M490 228V274" />
    <g class="label">
      <text x="301" y="40" text-anchor="middle">{{ labels.ground }}</text>
      <text x="428" y="61">{{ labels.canHigh }}</text>
      <text x="352" y="307" text-anchor="end">{{ labels.canLow }}</text>
      <text x="490" y="328" text-anchor="middle">{{ labels.battery }}</text>
    </g>
  </svg>
</template>

<style scoped>
.shell { fill: #2b2f34; }
.well { fill: #0e1012; }
.pin { fill: #34393f; }
.num { fill: #a9afb5; font-size: 19px; font-weight: 500; }
.used .pin { fill: #dcb765; }
.used .num { fill: #16181b; }
.lead path { fill: none; stroke: var(--ink); stroke-width: 2; }
.lead-inside { stroke: #dcb765; stroke-width: 2; }
.label { fill: var(--ink); font-size: 22px; font-weight: 500; }
@media (max-width: 560px) { .label { font-size: 26px; } }
</style>
