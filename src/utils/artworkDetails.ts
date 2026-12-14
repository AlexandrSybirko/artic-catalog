import type { Artwork } from '../types'

const LABELS: [keyof Artwork, string][] = [
  ['place_of_origin', 'Місце створення'],
  ['medium_display', 'Техніка'],
  ['dimensions', 'Розміри'],
  ['artwork_type_title', 'Тип твору'],
  ['classification_title', 'Класифікація'],
  ['style_title', 'Стиль'],
  ['department_title', 'Відділ'],
  ['main_reference_number', 'Номер у колекції'],
  ['credit_line', 'Надходження'],
  ['inscriptions', 'Написи'],
]

const clean = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

/** Лише непорожні поля: у вікні не буває undefined, null і порожніх рядків. */
export function artworkDetails(artwork: Artwork): { label: string; value: string }[] {
  const rows = [
    { label: 'Автор', value: clean(artwork.artist_display) || 'Невідомий автор' },
    { label: 'Рік створення', value: clean(artwork.date_display) || 'Рік невідомий' },
  ]
  for (const [key, label] of LABELS) {
    const value = clean(artwork[key])
    if (value) rows.push({ label, value })
  }
  return rows
}
