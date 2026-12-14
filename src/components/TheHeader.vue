<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import site, { phoneHref } from '../site.js'

const { company, nav, hero } = site
const open = ref(false)
const current = ref('')
const overHero = ref(true)
const observers = []
const toggle = ref(null)
const wide = window.matchMedia('(min-width: 1041px)') // matches the breakpoint below

const close = () => (open.value = false)
function escape() {
  if (!open.value) return
  close()
  toggle.value.focus()
}
// While the menu covers the page, the page behind it can't scroll or take focus.
function lockPage(locked) {
  document.documentElement.style.overflow = locked ? 'hidden' : ''
  for (const el of document.querySelectorAll('main, footer')) el.inert = locked
}
watch(open, lockPage)

function observe(elements, options, callback) {
  const observer = new IntersectionObserver((entries) => entries.forEach(callback), options)
  elements.filter(Boolean).forEach((el) => observer.observe(el))
  observers.push(observer)
}

onMounted(() => {
  wide.addEventListener('change', close)
  // A section is current while it crosses a thin line near the top of the window.
  observe(
    nav.map(({ to }) => document.getElementById(to)),
    { rootMargin: '-30% 0px -69% 0px' },
    ({ target, isIntersecting }) => {
      if (isIntersecting) current.value = target.id
      else if (current.value === target.id) current.value = ''
    },
  )
  // The bar takes the hero color until the hero has scrolled past it.
  observe([document.getElementById('hero')], { rootMargin: '-76px 0px 0px 0px' }, (entry) => {
    overHero.value = entry.isIntersecting
  })
})
onBeforeUnmount(() => {
  wide.removeEventListener('change', close)
  observers.forEach((o) => o.disconnect())
  lockPage(false)
})
</script>

<template>
  <header :class="{ over: overHero && !open }" @keydown.esc="escape">
    <a class="logo" href="#top" :aria-label="`${company.name}, back to top`" @click="close">
      <strong>{{ company.logoTop }}</strong>
      <span>{{ company.logoBottom }}</span>
    </a>

    <button ref="toggle" class="toggle" type="button" aria-label="Menu" :aria-expanded="open" aria-controls="site-nav" @click="open = !open">
      <span></span><span></span>
    </button>

    <nav id="site-nav" :class="{ open }" aria-label="Sections">
      <a
        v-for="link in nav"
        :key="link.to"
        :href="`#${link.to}`"
        :aria-current="current === link.to ? 'true' : undefined"
        @click="close"
        >{{ link.label }}</a
      >
      <a class="phone" :href="phoneHref">{{ company.phone }}</a>
      <div class="reach">
        <a class="button" :href="phoneHref">{{ hero.callLabel }} {{ company.phone }}</a>
        <a class="email" :href="`mailto:${company.email}`">{{ company.email }}</a>
      </div>
    </nav>
  </header>
</template>

<style scoped>
header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--header);
  padding-inline: var(--gutter);
  background: var(--page);
  color: var(--ink);
  transition: background-color 0.25s, color 0.25s;
}
header.over { background: var(--field); color: var(--field-ink); }

.logo { display: flex; align-items: center; gap: 12px; text-decoration: none; }
.logo strong { font-size: 1.6rem; font-weight: 650; letter-spacing: -0.035em; line-height: 1; }
.logo span { width: min-content; min-width: 9.4em; padding-left: 12px; border-left: 1px solid; font-size: 0.8rem; line-height: 1.2; }

nav { display: flex; align-items: center; gap: 4px; font-size: 0.97rem; }
nav a { padding: 8px 12px; border-radius: 8px; text-decoration: none; opacity: 0.82; transition: opacity 0.15s; }
nav a:hover, nav a[aria-current], nav .phone { opacity: 1; }
nav a[aria-current] { background: var(--tint); }
nav .phone { margin-left: 14px; padding-right: 0; font-weight: 600; }

.toggle, .reach { display: none; }

@media (max-width: 1040px) {
  .toggle { display: block; position: relative; width: 48px; height: 48px; margin-right: -12px; border: 0; background: none; }
  .toggle span { position: absolute; left: 12px; top: 23px; width: 24px; height: 2px; border-radius: 1px; background: currentColor; transform: translateY(-4px); transition: transform 0.2s ease; }
  .toggle span:last-child { transform: translateY(4px); }
  .toggle[aria-expanded='true'] span { transform: rotate(45deg); }
  .toggle[aria-expanded='true'] span:last-child { transform: rotate(-45deg); }

  nav {
    position: absolute;
    inset: var(--header) 0 auto;
    height: calc(100dvh - var(--header));
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 8px var(--gutter) max(24px, env(safe-area-inset-bottom));
    background: var(--page);
    visibility: hidden;
    opacity: 0;
    transition: opacity 0.18s ease, visibility 0.18s;
  }
  nav.open { visibility: visible; opacity: 1; }

  nav > a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex: none;
    min-height: clamp(50px, 8.2dvh, 68px);
    padding: 0;
    border-bottom: 1px solid var(--rule);
    border-radius: 0;
    font-size: clamp(1.4rem, 3.4dvh, 1.75rem);
    font-weight: 450;
    letter-spacing: -0.02em;
    opacity: 1;
  }
  /* Marks the section the visitor is in */
  nav > a[aria-current] { background: none; }
  nav > a[aria-current]::after { content: ''; width: 10px; height: 10px; border-radius: 50%; background: var(--field); }
  nav > .phone { display: none; }

  .reach { display: grid; gap: 8px; margin-top: auto; padding-top: 28px; }
  .reach a { opacity: 1; }
  .reach .button { border-radius: var(--radius); font-size: 1.08rem; }
  .reach .email { display: grid; place-items: center; min-height: 44px; color: var(--ink-soft); overflow-wrap: anywhere; }
}
</style>
