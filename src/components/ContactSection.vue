<script setup>
import { reactive, watch } from 'vue'
import site, { phoneHref } from '../site.js'
import { request } from '../request.js'

const { contact, company } = site
const { form } = contact
const entry = reactive({ name: '', phone: '', vehicle: '', service: form.services[0], message: '' })

// Picking options in the coding section also picks that service here.
const codingService = form.services.find((s) => /coding/i.test(s))
watch(
  () => request.options.length,
  (count, before) => {
    if (count && !before && codingService) entry.service = codingService
  },
)

function writeEmail() {
  const subject = `${entry.service}: ${entry.vehicle}`
  const body = [
    `Name: ${entry.name}`,
    `Phone: ${entry.phone}`,
    `Vehicle: ${entry.vehicle}`,
    `Service: ${entry.service}`,
    ...(request.options.length ? ['', `${form.options}:`, ...request.options] : []),
    '',
    entry.message,
  ].join('\r\n')
  window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
</script>

<template>
  <section class="band field">
    <div class="split">
      <div class="side">
        <h2>{{ contact.title }}</h2>
        <p class="prose">{{ contact.text }}</p>
        <a class="phone" :href="phoneHref">{{ company.phone }}</a>
        <a class="email" :href="`mailto:${company.email}`">{{ company.email }}</a>
        <address><template v-if="company.street">{{ company.street }}<br /></template>{{ company.cityStateZip }}</address>
        <dl>
          <div v-for="h in company.hours" :key="h.days"><dt>{{ h.days }}</dt><dd>{{ h.time }}</dd></div>
        </dl>
      </div>

      <form @submit.prevent="writeEmail">
        <label for="f-name">{{ form.name }}<input id="f-name" v-model="entry.name" autocomplete="name" required /></label>
        <label for="f-phone">{{ form.phone }}<input id="f-phone" v-model="entry.phone" type="tel" autocomplete="tel" required /></label>
        <label for="f-vehicle">{{ form.vehicle }}<input id="f-vehicle" v-model="entry.vehicle" required /></label>
        <label for="f-service">{{ form.service }}
          <select id="f-service" v-model="entry.service"><option v-for="s in form.services" :key="s">{{ s }}</option></select>
        </label>
        <div v-if="request.options.length" class="wide picked">
          <p>{{ form.options }}</p>
          <ul>
            <li v-for="o in request.options" :key="o">
              {{ o }}
              <button type="button" :aria-label="`${form.remove} ${o}`" @click="request.options = request.options.filter((x) => x !== o)">{{ form.remove }}</button>
            </li>
          </ul>
        </div>
        <label for="f-message" class="wide">{{ form.message }}<textarea id="f-message" v-model="entry.message" rows="5" :required="!request.options.length"></textarea></label>
        <div class="wide send">
          <button class="button" type="submit">{{ form.button }}</button>
          <p>{{ form.note }}</p>
        </div>
      </form>
    </div>

    <div class="shipping">
      <h3>{{ contact.shippingTitle }}</h3>
      <ul><li v-for="s in contact.shipping" :key="s">{{ s }}</li></ul>
    </div>
  </section>
</template>

<style scoped>
.split { display: grid; grid-template-columns: 5fr 7fr; gap: 44px clamp(32px, 6vw, 96px); }
.side { display: grid; gap: 24px; align-content: start; justify-items: start; }
.phone { font-size: clamp(2rem, 1.5rem + 1.6vw, 2.8rem); font-weight: 500; letter-spacing: -0.025em; line-height: 1.1; text-decoration: none; margin-top: 8px; }
.phone:hover { text-decoration: underline; }
address { font-style: normal; }
dl > div { display: grid; grid-template-columns: 10.5em auto; color: var(--field-soft); }

form { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; align-content: start; }
label { display: grid; gap: 6px; align-content: start; font-weight: 500; }
.picked { display: grid; gap: 4px; }
.picked p { font-weight: 500; }
.picked li { display: flex; align-items: center; justify-content: space-between; gap: 16px; border-top: 1px solid var(--field-rule); }
.picked button { flex: none; min-height: 44px; border: 0; background: none; text-decoration: underline; text-underline-offset: 0.2em; }
.wide { grid-column: 1 / -1; }
input, select, textarea { width: 100%; min-height: 54px; padding: 13px 16px; border: 0; border-radius: var(--radius); background: #fff; color: #14161a; font-size: 1rem; font-weight: 400; color-scheme: light; }
textarea { resize: vertical; }
select { appearance: none; padding-right: 44px; background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9' fill='none' stroke='%2314161a' stroke-width='1.8'%3E%3Cpath d='m1 1 6 6 6-6'/%3E%3C/svg%3E") no-repeat right 18px center; }
.send { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 22px; }
.send p { flex: 1 1 240px; font-size: 0.93rem; color: var(--field-soft); }

.shipping { display: grid; grid-template-columns: 5fr 7fr; gap: 16px clamp(32px, 6vw, 96px); margin-top: clamp(44px, 5vw, 72px); padding-top: 28px; border-top: 1px solid var(--field-rule); }
.shipping ul { display: grid; gap: 8px; padding-left: 1.1em; list-style: disc; }

@media (max-width: 860px) { .split, .shipping { grid-template-columns: minmax(0, 1fr); } }
@media (max-width: 480px) { form { grid-template-columns: minmax(0, 1fr); } }
</style>
