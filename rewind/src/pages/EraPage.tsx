import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import MovieCard from '../components/common/MovieCard'
import type { DisplayOttPlatform } from '../components/common/mediaData'
import { getMoviePlatforms } from '../components/common/mediaData'
import SkeletonCard from '../components/common/SkeletonCard'
import OttFilter from '../components/era/OttFilter'
import Top10Carousel from '../components/era/Top10Carousel'
import { eras } from '../data/mockData'
import { getMoviesByEra, getTopMoviesByEra } from '../services/movieApi'
import type { Decade, Movie } from '../types'

const eraTop10Labels: Record<Decade, string> = {
  '1970s': '1970년대 대표작',
  '1980s': '1980년대 대표작',
  '1990s': '1990년대 대표작',
  '2000s': '2000년대 대표작',
  '2010s': '2010년대 대표작',
  '2020s': '2020년대 대표작',
}

function isDecade(value: string | undefined): value is Decade {
  return eras.some((era) => era.decade === value)
}

function EraPage() {
  const { decade } = useParams()
  const [movies, setMovies] = useState<Movie[]>([])
  const [topMovies, setTopMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activePlatform, setActivePlatform] = useState<DisplayOttPlatform | 'All'>('All')

  const era = eras.find((item) => item.decade === decade)
  const validDecade = isDecade(decade)

  useEffect(() => {
    if (!validDecade) {
      return
    }

    let active = true

    const loadEra = async () => {
      setLoading(true)
      setError(null)

      try {
        const [movieResponse, topResponse] = await Promise.all([
          getMoviesByEra(decade),
          getTopMoviesByEra(decade),
        ])

        if (active) {
          setMovies(movieResponse)
          setTopMovies(topResponse)
        }
      } catch {
        if (active) {
          setMovies([])
          setTopMovies([])
          setError('Unable to load this era right now.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    void loadEra()

    return () => {
      active = false
    }
  }, [decade, validDecade])

  const availablePlatforms = useMemo(
    () =>
      Array.from(new Set(movies.flatMap((movie) => getMoviePlatforms(movie.ott)))).sort((a, b) =>
        a.localeCompare(b),
      ),
    [movies],
  )

  const effectiveActivePlatform =
    activePlatform === 'All' || availablePlatforms.includes(activePlatform) ? activePlatform : 'All'

  const filteredMovies = useMemo(
    () =>
      effectiveActivePlatform === 'All'
        ? movies
        : movies.filter((movie) => getMoviePlatforms(movie.ott).includes(effectiveActivePlatform)),
    [effectiveActivePlatform, movies],
  )

  if (!era) {
    return (
      <section className="section-frame rounded-[36px] bg-card p-10">
        <h2 className="font-serif text-3xl text-dark-brown">시대를 찾을 수 없습니다</h2>
        <p className="mt-3 text-dark-brown/70">사이드바에서 다른 시대를 선택해 주세요.</p>
      </section>
    )
  }

  return (
    <div className="space-y-10 lg:space-y-12">
      <section className="section-frame archive-shell rounded-[36px] bg-card p-8 sm:p-10 lg:p-12">
        <p className="editorial-kicker text-retro-teal">{era.accentLabel}</p>
        <h2 className="mt-4 w-full break-words font-serif text-4xl leading-[0.98] tracking-[-0.04em] text-dark-brown sm:text-5xl">
          {era.title}
        </h2>
        <p className="mt-5 max-w-3xl text-base leading-8 text-dark-brown/74 sm:text-lg">{era.lead}</p>
      </section>

      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="editorial-kicker text-dark-brown/55">TOP 10</p>
            <h3 className="mt-3 font-serif text-4xl tracking-[-0.04em] text-dark-brown">
              {eraTop10Labels[era.decade]}
            </h3>
          </div>
        </div>
        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }, (_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        ) : error ? (
          <div className="section-frame rounded-[24px] bg-card p-6 text-dark-brown/75">{error}</div>
        ) : (
          <Top10Carousel movies={topMovies} />
        )}
      </section>

      <section className="space-y-6">
        <div className="space-y-5">
          <div>
            <p className="editorial-kicker text-dark-brown/55">영화 둘러보기</p>
            <h3 className="mt-3 font-serif text-4xl tracking-[-0.04em] text-dark-brown">
              전체 영화 목록
            </h3>
          </div>
          <OttFilter
            platforms={availablePlatforms}
            activePlatform={effectiveActivePlatform}
            onChange={setActivePlatform}
          />
        </div>

        <div className="grid gap-8 md:grid-cols-2 2xl:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }, (_, index) => <SkeletonCard key={index} />)
            : filteredMovies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
        </div>
        {!loading && !error && filteredMovies.length === 0 ? (
          <div className="section-frame rounded-[24px] bg-card p-6 text-dark-brown/75">
            선택한 OTT 플랫폼에 해당하는 영화가 없습니다.
          </div>
        ) : null}
      </section>
    </div>
  )
}

export default EraPage
