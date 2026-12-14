import { imageUrl } from '../api/artworks'
import type { Artwork } from '../types'

export default function ArtworkCard({ artwork }: { artwork: Artwork }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <img
        src={imageUrl(artwork.image_url, 400)}
        srcSet={`${imageUrl(artwork.image_url, 400)} 400w, ${imageUrl(artwork.image_url, 843)} 843w`}
        sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        alt={artwork.title}
        loading="lazy"
        className="aspect-[4/3] w-full bg-slate-100 object-cover"
      />
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h2 className="font-semibold text-slate-900">{artwork.title}</h2>
        <p className="whitespace-pre-line text-sm text-slate-600">
          {artwork.artist_display || 'Невідомий автор'}
        </p>
        <p className="mt-auto pt-2 text-sm text-slate-500">
          {artwork.date_display || 'Рік невідомий'}
        </p>
      </div>
    </article>
  )
}
