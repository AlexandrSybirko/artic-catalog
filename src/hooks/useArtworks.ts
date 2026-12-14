import { useEffect, useState } from 'react'
import { fetchArtworks } from '../api/artworks'
import type { Artwork } from '../types'

type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; artworks: Artwork[] }

export function useArtworks(): State {
  const [state, setState] = useState<State>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    fetchArtworks(controller.signal)
      .then((artworks) => setState({ status: 'success', artworks }))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return
        setState({
          status: 'error',
          message: err instanceof Error ? err.message : 'Невідома помилка',
        })
      })
    return () => controller.abort()
  }, [])

  return state
}
