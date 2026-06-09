import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

const STORAGE_KEY = 'rewind_watchlist'

interface WatchlistContextValue {
  watchlistIds: string[]
  addToWatchlist: (id: string) => void
  removeFromWatchlist: (id: string) => void
  toggleWatchlist: (id: string) => void
  isInWatchlist: (id: string) => boolean
}

const WatchlistContext = createContext<WatchlistContextValue | undefined>(undefined)

const sanitizeWatchlist = (value: unknown): string[] =>
  Array.isArray(value) ? Array.from(new Set(value.filter((item): item is string => typeof item === 'string'))) : []

const readInitialWatchlist = (): string[] => {
  if (typeof window === 'undefined') {
    return []
  }

  let raw: string | null

  try {
    raw = window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return []
  }

  if (!raw) {
    return []
  }

  try {
    const parsed = JSON.parse(raw) as unknown
    return sanitizeWatchlist(parsed)
  } catch {
    return []
  }
}

export const WatchlistProvider = ({ children }: { children: ReactNode }) => {
  const [watchlistIds, setWatchlistIds] = useState<string[]>(readInitialWatchlist)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlistIds))
    } catch {
      // Ignore storage write failures so the app remains usable.
    }
  }, [watchlistIds])

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) {
        return
      }

      if (!event.newValue) {
        setWatchlistIds([])
        return
      }

      try {
        const parsed = JSON.parse(event.newValue) as unknown
        setWatchlistIds(sanitizeWatchlist(parsed))
      } catch {
        setWatchlistIds([])
      }
    }

    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const value = useMemo<WatchlistContextValue>(
    () => ({
      watchlistIds,
      addToWatchlist: (id: string) => {
        setWatchlistIds((current) => (current.includes(id) ? current : [...current, id]))
      },
      removeFromWatchlist: (id: string) => {
        setWatchlistIds((current) => current.filter((movieId) => movieId !== id))
      },
      toggleWatchlist: (id: string) => {
        setWatchlistIds((current) =>
          current.includes(id)
            ? current.filter((movieId) => movieId !== id)
            : [...current, id],
        )
      },
      isInWatchlist: (id: string) => watchlistIds.includes(id),
    }),
    [watchlistIds],
  )

  return <WatchlistContext.Provider value={value}>{children}</WatchlistContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useWatchlist = () => {
  const context = useContext(WatchlistContext)

  if (!context) {
    throw new Error('useWatchlist must be used within WatchlistProvider')
  }

  return context
}
