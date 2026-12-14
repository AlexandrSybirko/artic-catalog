import type { Artwork } from '../types'

// Вибірка з офіційного дампа даних Art Institute of Chicago
// (https://github.com/art-institute-of-chicago/api-data), збережена локально.
const DATA_URL = `${import.meta.env.BASE_URL}data/artworks.json`

// Зображення — файли з Wikimedia Commons (пов'язані з картинами через Wikidata,
// властивість P4610 «ARTIC artwork ID»); Special:FilePath віддає мініатюру потрібної ширини.
export const imageUrl = (url: string, width: number) => `${url}?width=${width}`

export async function fetchArtworks(signal?: AbortSignal): Promise<Artwork[]> {
  let response: Response
  try {
    response = await fetch(DATA_URL, { signal })
  } catch (err) {
    if (signal?.aborted) throw err
    throw new Error('Немає з\'єднання з сервером. Перевірте інтернет і спробуйте ще раз.')
  }

  if (!response.ok) {
    throw new Error(
      response.status === 404
        ? 'Дані каталогу не знайдено.'
        : `Сервер повернув помилку (${response.status}). Спробуйте пізніше.`,
    )
  }

  let data: unknown
  try {
    data = await response.json()
  } catch {
    throw new Error('Отримано пошкоджені дані. Спробуйте пізніше.')
  }
  if (!Array.isArray(data)) {
    throw new Error('Отримано дані у невірному форматі.')
  }
  return data as Artwork[]
}
