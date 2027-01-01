// GitHub Pages has no SPA routing: give every route its own copy of index.html,
// plus 404.html for anything else.
import { copyFileSync } from 'node:fs'
import { projects } from '../src/content.js'

const routes = ['404', 'about', ...projects.map((p) => `work/${p.slug}`)]
for (const route of routes) copyFileSync('dist/index.html', `dist/${route}.html`)
console.log(`Wrote ${routes.length} route pages`)
