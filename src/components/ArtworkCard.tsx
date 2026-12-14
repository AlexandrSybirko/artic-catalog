import { imageUrl } from '../api/artworks'
import type { Artwork } from '../types'

export default function ArtworkCard({
  artwork,
  onOpen,
}: {
  artwork: Artwork
  onOpen: (artwork: Artwork, trigger: HTMLElement) => void
}) {
  return (
    <article className="relative flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <img
        src={imageUrl(artwork.image_url, 400)}
        srcSet={`${imageUrl(artwork.image_url, 400)} 400w, ${imageUrl(artwork.image_url, 843)} 843w`}
        sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        alt={artwork.title}
        loading="lazy"
        className="aspect-[4/3] w-full bg-slate-100 object-cover dark:bg-slate-800"
      />
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h2 className="font-semibold text-slate-900 dark:text-slate-100">
          <button
            type="button"
            onClick={(e) => onOpen(artwork, e.currentTarget)}
            aria-haspopup="dialog"
            className="cursor-pointer text-left after:absolute after:inset-0 after:content-[''] focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-sky-500"
          >
            {artwork.title}
          </button>
        </h2>
        <p className="whitespace-pre-line text-sm text-slate-600 dark:text-slate-300">
          {artwork.artist_display || 'Невідомий автор'}
        </p>
        <p className="mt-auto pt-2 text-sm text-slate-500 dark:text-slate-400">
          {artwork.date_display || 'Рік невідомий'}
        </p>
      </div>
    </article>
  )
}
