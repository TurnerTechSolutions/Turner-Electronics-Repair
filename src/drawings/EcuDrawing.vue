<script setup>
// Exploded isometric view of an engine control module: housing, board, EEPROM.
// Everything is placed in simple board units: x runs down to the right,
// y runs down to the left, z is up. iso() turns that into screen coordinates.
defineProps({ labels: { type: Object, required: true } })

const COS = 0.866
const iso = (x, y, z = 0) => [(x - y) * COS, (x + y) / 2 - z]
const poly = (...points) => points.map((p) => iso(...p).map((n) => n.toFixed(1)).join(',')).join(' ')
const range = (n) => Array.from({ length: n }, (_, i) => i)

// Visible faces of a box: top, the side facing left, the side facing right
const box = (x0, y0, x1, y1, z0, z1) => ({
  top: poly([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]),
  left: poly([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]),
  right: poly([x1, y0, z1], [x1, y1, z1], [x1, y1, z0], [x1, y0, z0]),
})
// Matrices for drawing flat artwork on a horizontal surface, or on a side facing left
const onTop = (z) => `matrix(${COS} .5 ${-COS} .5 0 ${-z})`
const onLeft = (y) => `matrix(${COS} .5 0 1 ${-y * COS} ${y / 2})`

// Housing
const BASE = -170
const RIM = -84
const shell = box(-34, -34, 594, 354, BASE, RIM)
const opening = poly([-16, -16, RIM], [576, -16, RIM], [576, 336, RIM], [-16, 336, RIM])
const wallBack = poly([-16, -16, RIM], [576, -16, RIM], [576, -16, BASE + 8], [-16, -16, BASE + 8])
const wallSide = poly([-16, -16, RIM], [-16, 336, RIM], [-16, 336, BASE + 8], [-16, -16, BASE + 8])
const ears = [
  [594, 20], [594, 250],
].map(([x, y]) => ({ ...box(x, y, x + 46, y + 56, BASE, BASE + 12), hole: iso(x + 25, y + 28, BASE + 12) }))
const shadow = poly([-34, -34, BASE], [680, -10, BASE], [680, 420, BASE], [-10, 420, BASE])

// Board
const board = box(0, 0, 560, 320, 0, 9)
const cpuPins = range(15).map((i) => 227 + i * 8.3)
const traces = [
  ...range(8).map((i) => `M${228 + i * 8} 238V${276 - i * 3}L${176 + i * 8} ${300 - i}V320`),
  ...range(7).map((i) => `M${300 + i * 8} 238V${252 + i * 4}L${342 + i * 14} ${294 + i * 2}V320`),
  // 45 degree jogs, staggered so neighbouring lines stay parallel
  ...range(4).flatMap((d) => range(3).map((j) => {
    const from = 34 + d * 62 + j * 12
    const to = 116 + d * 29 + j * 8
    const bend = 206 - j * 8 - Math.abs(to - from)
    return `M96 ${from}H${bend}L${206 - j * 8} ${to}H214`
  })),
  ...range(4).map((i) => `M358 ${112 + i * 9}H${378 + i * 5}L${396 + i * 14} ${96 - i}V82`),
  'M470 40H520L540 60V270L520 290H470V320',
  'M490 176V196M462 224H440L424 240V320',
  'M28 40H14V290L34 310',
]
const vias = [[150, 24], [200, 66], [376, 180], [392, 206], [204, 262], [120, 268], [526, 118], [526, 134], [360, 60], [304, 60]]
const passives = [
  ...range(6).map((i) => [236 + i * 18, 70, 8, 16]),
  ...range(4).map((i) => [374, 222 + i * 15, 16, 8]),
  ...range(4).map((i) => [122, 22 + i * 62, 8, 16]),
  ...range(4).map((i) => [138, 22 + i * 62, 8, 16]),
]

const cylinder = (x, y, r, h) => {
  const [cx, cy] = iso(x, y, 9)
  const rx = r * 1.2247
  const ry = rx / 1.732
  return { cx, top: cy - h, rx, ry, body: `M${cx - rx} ${cy - h}V${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}V${cy - h}z`, order: x + y }
}
// Parts are drawn back to front
const parts = [
  ...range(4).map((i) => ({ kind: 'chip', tab: true, ...box(34, 24 + i * 62, 90, 68 + i * 62, 9, 25), order: 90 + 68 + i * 62 })),
  { kind: 'cpu', ...box(222, 106, 350, 230, 9, 25), order: 460 },
  { kind: 'can', ...cylinder(490, 146, 27, 46) },
  { kind: 'can', ...cylinder(490, 216, 27, 46) },
].sort((a, b) => a.order - b.order)

// Harness plugs
const plugs = [
  { x0: 44, x1: 226, cols: 10 },
  { x0: 252, x1: 510, cols: 15 },
].map((p) => ({ ...p, ...box(p.x0, 296, p.x1, 396, 9, 84) }))

// EEPROM, lifted clear of its pads
const LIFT = 138
const chip = { x0: 392, y0: 30, x1: 468, y1: 74 }
const eeprom = box(chip.x0, chip.y0, chip.x1, chip.y1, LIFT, LIFT + 18)
const legs = range(4).map((i) => chip.x0 + 11 + i * 18)
const leg = (x) => poly([x, chip.y1, LIFT + 8], [x, chip.y1 + 9, LIFT + 8], [x, chip.y1 + 9, LIFT - 7], [x, chip.y1 + 15, LIFT - 7])
const guides = [[chip.x0, chip.y1], [chip.x1, chip.y1], [chip.x1, chip.y0]].map(([x, y]) => [...iso(x, y, LIFT), ...iso(x, y, 9)])

const mark = {
  eeprom: iso(430, 52, LIFT + 18),
  processor: iso(270, 150, 25),
  drivers: iso(62, 170, 25),
  connector: iso(96, 396, 34),
}
</script>

<template>
  <svg viewBox="-376 -84 1000 808" role="img" aria-label="Exploded drawing of an engine control module showing the housing, circuit board, output drivers, processor, harness connector and the EEPROM lifted off the board">
    <defs>
      <clipPath id="ecu-opening"><polygon :points="opening" /></clipPath>
    </defs>

    <!-- housing -->
    <polygon :points="shadow" fill="#000" opacity=".2" />
    <g v-for="(e, i) in ears" :key="`e${i}`">
      <polygon :points="e.top" fill="#c4cace" /><polygon :points="e.left" fill="#8d959b" /><polygon :points="e.right" fill="#737b82" />
      <ellipse :cx="e.hole[0]" :cy="e.hole[1]" rx="13" ry="7.5" fill="#2a2e33" />
    </g>
    <polygon :points="shell.left" fill="#a9b0b6" />
    <polygon :points="shell.right" fill="#868e95" />
    <g :transform="onLeft(354)" fill="#000" opacity=".1">
      <rect v-for="i in range(5)" :key="i" x="-34" :y="100 + i * 14" width="628" height="4" />
    </g>
    <polygon :points="shell.top" fill="#e2e6e9" />
    <g clip-path="url(#ecu-opening)">
      <polygon :points="opening" fill="#4a5157" />
      <polygon :points="wallBack" fill="#7c848b" />
      <polygon :points="wallSide" fill="#626a71" />
    </g>

    <g class="board">
      <polygon :points="board.left" fill="var(--pcb)" /><polygon :points="board.left" fill="#000" opacity=".35" />
      <polygon :points="board.right" fill="var(--pcb)" /><polygon :points="board.right" fill="#000" opacity=".5" />
      <polygon :points="board.top" fill="var(--pcb)" />

      <g :transform="onTop(9)">
        <rect x="5" y="5" width="550" height="310" rx="4" fill="none" stroke="var(--pcb-line)" stroke-width="1.5" />
        <g fill="none" stroke="var(--pcb-line)" stroke-width="2.4" stroke-linejoin="round"><path v-for="(d, i) in traces" :key="i" :d="d" /></g>
        <circle v-for="([x, y], i) in vias" :key="i" :cx="x" :cy="y" r="3" fill="none" stroke="#dcb765" stroke-width="2.6" />
        <g v-for="([x, y], i) in [[18, 18], [542, 18], [542, 302], [18, 302]]" :key="`h${i}`">
          <circle :cx="x" :cy="y" r="9" fill="#dcb765" /><circle :cx="x" :cy="y" r="5" fill="#16181b" />
        </g>
        <g v-for="([x, y, w, h], i) in passives" :key="`p${i}`">
          <rect :x="x" :y="y" :width="w" :height="h" fill="#dfe3e6" />
          <rect :x="w > h ? x + 4 : x" :y="h > w ? y + 4 : y" width="8" height="8" :fill="i % 3 ? '#94704a' : '#22252a'" />
        </g>
        <!-- driver tabs and legs, processor legs, EEPROM pads -->
        <g fill="#cfd5d9">
          <template v-for="i in range(4)" :key="i">
            <rect x="24" :y="28 + i * 62" width="12" height="36" />
            <rect v-for="j in range(3)" :key="j" x="90" :y="31 + i * 62 + j * 12" width="13" height="6" />
            <rect :x="chip.x0 + 7 + i * 18" y="20" width="8" height="12" /><rect :x="chip.x0 + 7 + i * 18" y="74" width="8" height="12" />
          </template>
          <template v-for="p in cpuPins" :key="p">
            <rect :x="p" y="97" width="4" height="142" /><rect x="213" :y="p - 117" width="146" height="4" />
          </template>
        </g>
        <rect :x="chip.x0" :y="chip.y0" width="76" height="44" fill="none" stroke="#fff" stroke-width="1.8" stroke-dasharray="6 5" />
      </g>

      <template v-for="(p, i) in parts" :key="`part${i}`">
        <g v-if="p.kind === 'can'">
          <path :d="p.body" fill="#a6adb3" />
          <ellipse :cx="p.cx" :cy="p.top" :rx="p.rx" :ry="p.ry" fill="#e8ebed" />
          <path :d="`M${p.cx - p.rx * 0.45} ${p.top - p.ry * 0.45}L${p.cx + p.rx * 0.45} ${p.top + p.ry * 0.45}M${p.cx + p.rx * 0.45} ${p.top - p.ry * 0.45}L${p.cx - p.rx * 0.45} ${p.top + p.ry * 0.45}`" stroke="#a6adb3" stroke-width="2" />
        </g>
        <g v-else>
          <polygon :points="p.top" fill="#33383e" /><polygon :points="p.left" fill="#1c1f23" /><polygon :points="p.right" fill="#121416" />
        </g>
      </template>
      <g :transform="onTop(25)" fill="#858c93">
        <rect x="240" y="180" width="70" height="6" /><rect x="240" y="194" width="50" height="6" /><circle cx="336" cy="120" r="5" fill="#16181b" />
      </g>

      <g v-for="plug in plugs" :key="plug.x0">
        <polygon :points="plug.top" fill="#3a3f46" /><polygon :points="plug.left" fill="#24282d" /><polygon :points="plug.right" fill="#16181b" />
        <g :transform="onLeft(396)">
          <rect :x="plug.x0 + 9" y="-76" :width="plug.x1 - plug.x0 - 18" height="58" rx="4" fill="#0c0e10" />
          <g fill="#dcb765">
            <template v-for="row in range(3)" :key="row">
              <rect v-for="col in range(plug.cols)" :key="col" :x="plug.x0 + 19 + col * ((plug.x1 - plug.x0 - 45) / (plug.cols - 1))" :y="-69 + row * 17" width="7" height="10" />
            </template>
          </g>
        </g>
      </g>
    </g>

    <g class="guides"><line v-for="([x1, y1, x2, y2], i) in guides" :key="i" :x1="x1" :y1="y1" :x2="x2" :y2="y2" /></g>
    <g class="chip">
      <polygon :points="eeprom.left" class="spot" /><polygon :points="eeprom.left" fill="#000" opacity=".22" />
      <polygon :points="eeprom.right" class="spot" /><polygon :points="eeprom.right" fill="#000" opacity=".38" />
      <polygon :points="eeprom.top" class="spot" />
      <polyline v-for="x in legs" :key="x" :points="leg(x)" fill="none" stroke="#e8ebed" stroke-width="6" stroke-linejoin="round" />
      <g :transform="onTop(LIFT + 18)"><circle :cx="chip.x0 + 11" :cy="chip.y1 - 11" r="4" fill="#000" opacity=".4" /></g>
    </g>

    <g class="lead">
      <path :d="`M${mark.eeprom[0]} ${mark.eeprom[1]}V-30`" />
      <path :d="`M${mark.processor[0]} ${mark.processor[1]}V-30`" />
      <path :d="`M${mark.drivers[0]} ${mark.drivers[1]}V30H-166`" />
      <path :d="`M${mark.connector[0]} ${mark.connector[1]}V500`" />
      <circle v-for="(m, key) in mark" :key="key" :cx="m[0]" :cy="m[1]" r="5" />
    </g>
    <g class="label">
      <text :x="mark.eeprom[0]" y="-46" text-anchor="middle">{{ labels.eeprom }}</text>
      <text :x="mark.processor[0]" y="-46" text-anchor="middle">{{ labels.processor }}</text>
      <text x="-176" y="38" text-anchor="end">{{ labels.drivers }}</text>
      <text x="-370" y="530">{{ labels.connector }}</text>
    </g>
  </svg>
</template>

<style scoped>
.spot { fill: var(--spot); }
.guides line { stroke: #fff; stroke-width: 1.8; stroke-dasharray: 6 6; }
.lead path { fill: none; stroke: var(--field-ink); stroke-width: 1.6; }
.lead circle { fill: #fff; stroke: #16181b; stroke-width: 2; }
.label { fill: var(--field-ink); font-size: 22px; font-weight: 500; }

/* The parts lift into place once, when the page opens */
.board { animation: lift 1s cubic-bezier(0.2, 0.7, 0.2, 1) backwards; --from: 70px; }
.chip { animation: lift 1.1s 0.25s cubic-bezier(0.2, 0.7, 0.2, 1) backwards; --from: 125px; }
.guides, .lead, .label { animation: show 0.5s 1s backwards; }
@keyframes lift { from { transform: translateY(var(--from)); } }
@keyframes show { from { opacity: 0; } }
@media (max-width: 560px) { .label { font-size: 29px; } }
</style>
