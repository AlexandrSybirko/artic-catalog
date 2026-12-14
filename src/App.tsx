import { useMemo, useRef, useState } from 'react'
import ArtworkCard from './components/ArtworkCard'
import ArtworkModal from './components/ArtworkModal'
import EmptyResults from './components/EmptyResults'
import ErrorMessage from './components/ErrorMessage'
import SearchBar from './components/SearchBar'
import Spinner from './components/Spinner'
import ThemeToggle from './components/ThemeToggle'
import { useArtworks } from './hooks/useArtworks'
import { useTheme } from './hooks/useTheme'
import type { Artwork } from './types'

export default function App() {
  const state = useArtworks()
  const { theme, toggle } = useTheme()
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Artwork | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  const open = (artwork: Artwork, trigger: HTMLElement) => {
    triggerRef.current = trigger
    setSelected(artwork)
  }
  const close = () => {
    setSelected(null)
    triggerRef.current?.focus()
  }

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
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="relative border-b border-slate-200 bg-white px-14 py-6 text-center dark:border-slate-800 dark:bg-slate-900">
        <ThemeToggle theme={theme} onToggle={toggle} />
        <h1 className="text-3xl font-bold">Каталог картин</h1>
        <p className="text-slate-600 dark:text-slate-300">Art Institute of Chicago</p>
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
                  <ArtworkCard key={a.id} artwork={a} onOpen={open} />
                ))}
              </div>
            )}
          </>
        )}
      </main>
      {selected && <ArtworkModal artwork={selected} onClose={close} />}
    </div>
  )
}
