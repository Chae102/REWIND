import { eras, movies as mockMovies } from '../data/mockData'
import type { Decade, Era, Movie, OttPlatform } from '../types'

const TMDB_API_BASE = 'https://api.themoviedb.org/3'
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p'
const DEFAULT_LANGUAGE = 'en-US'
const MIN_VOTE_COUNT = 1000
const DISCOVER_PAGES = 2

const decadeRanges: Record<Decade, { start: string; end: string }> = {
  '1970s': { start: '1970-01-01', end: '1979-12-31' },
  '1980s': { start: '1980-01-01', end: '1989-12-31' },
  '1990s': { start: '1990-01-01', end: '1999-12-31' },
  '2000s': { start: '2000-01-01', end: '2009-12-31' },
  '2010s': { start: '2010-01-01', end: '2019-12-31' },
  '2020s': { start: '2020-01-01', end: '2029-12-31' },
}

const genreNames: Record<number, string> = {
  12: 'Adventure',
  14: 'Fantasy',
  16: 'Animation',
  18: 'Drama',
  27: 'Horror',
  28: 'Action',
  35: 'Comedy',
  36: 'History',
  53: 'Thriller',
  80: 'Crime',
  878: 'SF',
  9648: 'Mystery',
  99: 'Documentary',
  10402: 'Music',
  10749: 'Romance',
  10751: 'Family',
  10752: 'War',
}

const fallbackOttPlatforms: OttPlatform[] = [
  'Netflix',
  'Disney+',
  'Prime Video',
  'Apple TV+',
  'MUBI',
  'Max',
  'Hulu',
  'Paramount+',
]

interface TmdbMovieResult {
  id: number
  title?: string
  original_title?: string
  release_date?: string
  vote_average?: number
  vote_count?: number
  overview?: string
  poster_path?: string | null
  backdrop_path?: string | null
  genre_ids?: number[]
}

interface TmdbDiscoverResponse {
  page: number
  results: TmdbMovieResult[]
  total_pages: number
  total_results: number
}

interface TmdbMovieDetailResponse {
  id: number
  title?: string
  original_title?: string
  release_date?: string
  vote_average?: number
  vote_count?: number
  overview?: string
  poster_path?: string | null
  backdrop_path?: string | null
  genres?: Array<{ id: number; name: string }>
  runtime?: number | null
}

const decadeMovieCache = new Map<Decade, Promise<Movie[]>>()
const movieDetailCache = new Map<string, Promise<Movie | null>>()

function getTmdbToken() {
  return import.meta.env.VITE_TMDB_TOKEN?.trim()
}

function hasTmdbToken() {
  return Boolean(getTmdbToken())
}

function isNumericMovieId(id: string) {
  return /^\d+$/.test(id)
}

function buildImageUrl(path: string | null | undefined, size: 'w500' | 'w780') {
  return path ? `${TMDB_IMAGE_BASE}/${size}${path}` : ''
}

function getYear(releaseDate: string | undefined) {
  const year = Number.parseInt(releaseDate?.slice(0, 4) ?? '', 10)
  return Number.isFinite(year) ? year : 0
}

function roundRating(value: number | undefined) {
  return Number((value ?? 0).toFixed(1))
}

function buildRuntimeLabel(runtime: number | null | undefined) {
  return runtime && runtime > 0 ? `${runtime} min` : 'Unknown'
}

function buildGenres(genreIds: number[] | undefined, genreDetails?: Array<{ id: number; name: string }>) {
  if (genreDetails?.length) {
    return genreDetails.map((genre) => genre.name)
  }

  if (!genreIds?.length) {
    return ['Genre unavailable']
  }

  const mapped = genreIds.map((genreId) => genreNames[genreId]).filter(Boolean)
  return mapped.length > 0 ? mapped : ['Genre unavailable']
}

function buildOttPlatforms(seed: number): OttPlatform[] {
  const first = fallbackOttPlatforms[seed % fallbackOttPlatforms.length]
  const second = fallbackOttPlatforms[(seed + 3) % fallbackOttPlatforms.length]
  return first === second ? [first] : [first, second]
}

function isAsciiOnly(value: string) {
  return /^[ -~]*$/.test(value)
}

function normalizeRuntime(runtime: string) {
  const minutes = runtime.match(/\d+/)?.[0]
  return minutes ? `${minutes} min` : 'Unknown'
}

function buildFallbackDescription(movie: Movie) {
  return `${movie.title} is a standout ${movie.decade} film featured in the REWIND archive.`
}

function normalizeFallbackMovie(movie: Movie): Movie {
  const fallbackDescription = buildFallbackDescription(movie)

  return {
    ...movie,
    runtime: normalizeRuntime(movie.runtime),
    genres: movie.genres.map((genre) => (isAsciiOnly(genre) ? genre : 'Genre unavailable')),
    description: isAsciiOnly(movie.description) ? movie.description : fallbackDescription,
    synopsis: isAsciiOnly(movie.synopsis) ? movie.synopsis : fallbackDescription,
  }
}

function buildFallbackMovieList(decade: Decade) {
  return mockMovies
    .filter((movie) => movie.decade === decade)
    .sort((left, right) => left.rank - right.rank)
    .map(normalizeFallbackMovie)
}

function buildFallbackMovieById(id: string) {
  const movie = mockMovies.find((item) => item.id === id)
  return movie ? normalizeFallbackMovie(movie) : null
}

function toMovie(decade: Decade, movie: TmdbMovieResult, rank: number): Movie {
  const title = movie.title || movie.original_title || 'Title unavailable'
  const description = movie.overview?.trim() || 'TMDB did not provide an overview.'
  const posterUrl = buildImageUrl(movie.poster_path, 'w500')
  const backdropUrl = buildImageUrl(movie.backdrop_path, 'w780') || posterUrl

  return {
    id: String(movie.id),
    title,
    year: getYear(movie.release_date),
    decade,
    rating: roundRating(movie.vote_average),
    rank,
    runtime: 'Unknown',
    director: 'Unknown',
    genres: buildGenres(movie.genre_ids),
    description,
    synopsis: description,
    ott: buildOttPlatforms(movie.id),
    posterUrl,
    backdropUrl,
  }
}

function toMovieFromDetail(detail: TmdbMovieDetailResponse): Movie | null {
  const year = getYear(detail.release_date)
  const decade = getDecadeFromYear(year)

  if (!decade) {
    return null
  }

  const title = detail.title || detail.original_title || 'Title unavailable'
  const description = detail.overview?.trim() || 'TMDB did not provide an overview.'
  const posterUrl = buildImageUrl(detail.poster_path, 'w500')
  const backdropUrl = buildImageUrl(detail.backdrop_path, 'w780') || posterUrl

  return {
    id: String(detail.id),
    title,
    year,
    decade,
    rating: roundRating(detail.vote_average),
    rank: 0,
    runtime: buildRuntimeLabel(detail.runtime),
    director: 'Unknown',
    genres: buildGenres(undefined, detail.genres),
    description,
    synopsis: description,
    ott: buildOttPlatforms(detail.id),
    posterUrl,
    backdropUrl,
  }
}

function getDecadeFromYear(year: number): Decade | null {
  if (year >= 1970 && year <= 1979) return '1970s'
  if (year >= 1980 && year <= 1989) return '1980s'
  if (year >= 1990 && year <= 1999) return '1990s'
  if (year >= 2000 && year <= 2009) return '2000s'
  if (year >= 2010 && year <= 2019) return '2010s'
  if (year >= 2020 && year <= 2029) return '2020s'
  return null
}

async function tmdbFetch<T>(path: string, params: Record<string, string> = {}): Promise<T> {
  const token = getTmdbToken()

  if (!token) {
    throw new Error('Missing TMDB token')
  }

  const searchParams = new URLSearchParams(params)
  const response = await fetch(`${TMDB_API_BASE}${path}?${searchParams.toString()}`, {
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${token}`,
    },
  })

  if (!response.ok) {
    throw new Error(`TMDB request failed with status ${response.status}`)
  }

  return (await response.json()) as T
}

async function fetchDecadeMoviesFromTmdb(decade: Decade): Promise<Movie[]> {
  const range = decadeRanges[decade]
  const pages = Array.from({ length: DISCOVER_PAGES }, (_, index) => index + 1)
  const responses = await Promise.all(
    pages.map((page) =>
      tmdbFetch<TmdbDiscoverResponse>('/discover/movie', {
        include_adult: 'false',
        language: DEFAULT_LANGUAGE,
        page: String(page),
        'primary_release_date.gte': range.start,
        'primary_release_date.lte': range.end,
        sort_by: 'vote_average.desc',
        'vote_count.gte': String(MIN_VOTE_COUNT),
      }),
    ),
  )

  const allResults = responses.flatMap((response) => response.results)

  if (allResults.length === 0) {
    throw new Error(`No TMDB results for ${decade}`)
  }

  const uniqueResults = Array.from(new Map(allResults.map((movie) => [movie.id, movie])).values())

  return uniqueResults.map((movie, index) => toMovie(decade, movie, index + 1))
}

async function getDecadeMovies(decade: Decade): Promise<Movie[]> {
  if (!hasTmdbToken()) {
    return buildFallbackMovieList(decade)
  }

  const cached = decadeMovieCache.get(decade)
  if (cached) {
    return cached
  }

  const request = fetchDecadeMoviesFromTmdb(decade).catch(() => buildFallbackMovieList(decade))
  decadeMovieCache.set(decade, request)
  return request
}

export const getTopMoviesByEra = async (decade: Decade): Promise<Movie[]> => {
  const filtered = await getDecadeMovies(decade)
  return filtered.slice(0, 10).map((movie, index) => ({ ...movie, rank: index + 1 }))
}

export const getMoviesByEra = async (decade: Decade): Promise<Movie[]> => {
  const filtered = await getDecadeMovies(decade)
  return filtered.map((movie, index) => ({ ...movie, rank: index + 1 }))
}

export const getMovieById = async (id: string): Promise<Movie | null> => {
  if (!isNumericMovieId(id) || !hasTmdbToken()) {
    return buildFallbackMovieById(id)
  }

  const cached = movieDetailCache.get(id)
  if (cached) {
    return cached
  }

  const request = tmdbFetch<TmdbMovieDetailResponse>(`/movie/${id}`, {
    language: DEFAULT_LANGUAGE,
  })
    .then((response) => toMovieFromDetail(response))
    .catch(() => buildFallbackMovieById(id))

  movieDetailCache.set(id, request)
  return request
}

export const getAllEras = async (): Promise<Era[]> => eras
