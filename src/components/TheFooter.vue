<script setup>
import site from '../site.js'

const { company, footer } = site
const year = new Date().getFullYear()
</script>

<template>
  <footer class="field">
    <p><strong>Turner Tech Solutions</strong><br />© {{ year }}</p>
    <p class="note">{{ footer.note }}</p>
  </footer>
</template>

<style scoped>
footer { display: grid; grid-template-columns: 5fr 7fr; gap: 16px clamp(32px, 6vw, 96px); padding: 28px var(--gutter) 36px; font-size: 0.93rem; }
.note { color: var(--field-soft); max-width: 62ch; }
@media (max-width: 760px) { footer { grid-template-columns: minmax(0, 1fr); } }
</style>
