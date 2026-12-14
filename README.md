# Turner Automotive Electronics Repair

Single page website built with Vue and Vite.

```
npm install
npm run dev       # work on the site locally
npm run build     # write the finished site to dist/
```

## Changing the site

| To change | Edit |
| --- | --- |
| Any text, phone, address, hours, services, module list | `site.yaml` |
| The colors | `src/styles/colors.css` |

Text in `{braces}` inside `site.yaml` is filled in from the `company` section.

Prices are under `pricing` in `site.yaml`. A blank price is not shown on the site.
