export interface Artwork {
  id: number
  title: string
  artist_display: string | null
  date_display: string | null
  /** Файл на Wikimedia Commons (Special:FilePath), без параметрів розміру */
  image_url: string
  // Додаткові метадані з дампа AIC; відсутні, якщо в дампі порожні
  place_of_origin?: string
  medium_display?: string
  dimensions?: string
  credit_line?: string
  department_title?: string
  artwork_type_title?: string
  style_title?: string
  classification_title?: string
  main_reference_number?: string
  inscriptions?: string
}
