import ArtworkCard from './components/ArtworkCard'
import ErrorMessage from './components/ErrorMessage'
import Spinner from './components/Spinner'
import { useArtworks } from './hooks/useArtworks'

export default function App() {
  const state = useArtworks()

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
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {state.artworks.map((a) => (
              <ArtworkCard key={a.id} artwork={a} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
