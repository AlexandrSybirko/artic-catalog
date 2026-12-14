// Одноразовий скрипт: дописує в public/data/artworks.json метадані з дампа AIC.
// Використання: node scripts/enrich-artworks.mjs <тека з json/artworks/*.json з дампа>
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const dir = process.argv[2]
if (!dir) throw new Error('Вкажіть теку з розпакованими artworks/*.json')
const target = new URL('../public/data/artworks.json', import.meta.url)
const fields = [
  'place_of_origin', 'medium_display', 'dimensions', 'credit_line', 'department_title',
  'artwork_type_title', 'style_title', 'classification_title', 'main_reference_number', 'inscriptions',
]
const artworks = JSON.parse(readFileSync(target, 'utf8'))
for (const a of artworks) {
  const src = JSON.parse(readFileSync(join(dir, `${a.id}.json`), 'utf8'))
  for (const f of fields) {
    const v = typeof src[f] === 'string' ? src[f].trim() : ''
    if (v) a[f] = v
    else delete a[f]
  }
}
writeFileSync(target, JSON.stringify(artworks, null, 2) + '\n')
console.log(`Оновлено ${artworks.length} картин`)
