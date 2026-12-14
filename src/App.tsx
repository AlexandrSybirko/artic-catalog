import { useMemo, useState } from 'react'
import ArtworkCard from './components/ArtworkCard'
import EmptyResults from './components/EmptyResults'
import ErrorMessage from './components/ErrorMessage'
import SearchBar from './components/SearchBar'
import Spinner from './components/Spinner'
import { useArtworks } from './hooks/useArtworks'

export default function App() {
  const state = useArtworks()
  const [query, setQuery] = useState('')

  const artworks = state.status === 'success' ? state.artworks : null
  const filtered = useMemo(() => {
    if (!artworks) return []
    const q = query.trim().toLowerCase()
    if (!q) return artworks
    return artworks.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        (a.artist_display ?? '').toLowerCase().includes(q),
    )
  }, [artworks, query])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white py-6 text-center">
        <h1 className="text-3xl font-bold">Каталог картин</h1>
        <p className="text-slate-600">Art Institute of Chicago</p>
      </header>
      <main className="mx-auto max-w-7xl p-6">
        {state.status === 'loading' && <Spinner />}
        {state.status === 'error' && <ErrorMessage message={state.message} />}
        {state.status === 'success' && (
          <>
            <SearchBar value={query} onChange={setQuery} />
            {filtered.length === 0 ? (
              <EmptyResults />
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filtered.map((a) => (
                  <ArtworkCard key={a.id} artwork={a} />
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}
