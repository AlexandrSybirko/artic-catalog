export interface Artwork {
  id: number
  title: string
  artist_display: string | null
  date_display: string | null
  /** Файл на Wikimedia Commons (Special:FilePath), без параметрів розміру */
  image_url: string
}
