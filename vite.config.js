import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { parse } from 'yaml'

const SITE_FILE = fileURLToPath(new URL('./site.yaml', import.meta.url))

// Reads site.yaml and swaps {phone}, {email}, {name} and so on
// for the matching value under "company".
function readSite(source = readFileSync(SITE_FILE, 'utf8')) {
  const site = parse(source)
  const fill = (value) => {
    if (typeof value === 'string') {
      return value.replace(/\{(\w+)\}/g, (match, key) => site.company[key] ?? match)
    }
    if (Array.isArray(value)) return value.map(fill)
    if (value && typeof value === 'object') {
      return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v)]))
    }
    return value
  }
  return fill(site)
}

const escapeHtml = (text) =>
  String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

function siteContent() {
  return {
    name: 'site-content',
    transform(code, id) {
      if (!id.endsWith('/site.yaml')) return
      return { code: `export default ${JSON.stringify(readSite(code))}`, map: null }
    },
    transformIndexHtml(html) {
      const { seo } = readSite()
      return html
        .replace('%TITLE%', escapeHtml(seo.title))
        .replace('%DESCRIPTION%', escapeHtml(seo.description))
    },
  }
}

export default defineConfig({ plugins: [siteContent(), vue()] })
