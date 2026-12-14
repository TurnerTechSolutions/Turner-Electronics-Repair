<script setup>
import site, { phoneHref } from '../site.js'
import EcuDrawing from '../drawings/EcuDrawing.vue'

const { hero, company } = site
</script>

<template>
  <section id="hero" class="field hero">
    <div class="words">
      <h1>{{ hero.title }}</h1>
      <p>{{ hero.text }}</p>
      <div class="actions">
        <a class="button" href="#contact">{{ hero.button }}</a>
        <a class="call" :href="phoneHref">
          <span>{{ hero.callLabel }}</span>
          <strong>{{ company.phone }}</strong>
        </a>
      </div>
    </div>
    <EcuDrawing class="drawing" :labels="hero.drawing" />
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: minmax(0, 11fr) minmax(0, 14fr);
  gap: clamp(16px, 2vw, 32px);
  align-items: center;
  min-height: min(calc(100svh - var(--header)), 860px);
  padding: 24px var(--gutter) clamp(40px, 5vw, 72px);
  overflow: clip;
}
.words { display: grid; gap: 28px; position: relative; z-index: 1; }
.words > p { max-width: 44ch; font-size: 1.15rem; line-height: 1.5; color: var(--field-soft); }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 18px 28px; margin-top: 10px; }
.call { display: grid; line-height: 1.25; text-decoration: none; }
.call span { font-size: 0.93rem; color: var(--field-soft); }
.call strong { font-size: 1.3rem; font-weight: 600; letter-spacing: -0.01em; }
.call:hover strong { text-decoration: underline; }
.drawing { width: calc(100% + var(--gutter) * 0.6); max-width: none; }

@media (max-width: 900px) {
  .hero { grid-template-columns: minmax(0, 1fr); gap: 36px; min-height: 0; }
  .drawing { width: 100%; max-width: 680px; }
}
</style>
