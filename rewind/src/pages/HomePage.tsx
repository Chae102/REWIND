import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import PosterStack from '../components/common/PosterStack'
import SkeletonCard from '../components/common/SkeletonCard'
import EraCard from '../components/era/EraCard'
import Top10Carousel from '../components/era/Top10Carousel'
import { eras, movies } from '../data/mockData'
import { getAllEras, getTopMoviesByEra } from '../services/movieApi'
import type { Era, Movie } from '../types'

function HomePage() {
  const [allEras, setAllEras] = useState<Era[]>([])
  const [topPreviewRows, setTopPreviewRows] = useState<
    Array<{ decade: Era['decade']; decadeLabel: string; movies: Movie[] }>
  >([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const topPreviewRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    let active = true

    const loadHomeData = async () => {
      setLoading(true)
      setError(null)

      try {
        const [eraResponse, topRows] = await Promise.all([
          getAllEras(),
          Promise.all(
            eras.map(async (era) => ({
              decade: era.decade,
              decadeLabel: era.decade.replace('s', '년대'),
              movies: await getTopMoviesByEra(era.decade),
            })),
          ),
        ])

        if (active) {
          setAllEras(eraResponse)
          setTopPreviewRows(topRows)
        }
      } catch {
        if (active) {
          setAllEras([])
          setTopPreviewRows([])
          setError('지금은 아카이브를 불러올 수 없습니다.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    void loadHomeData()

    return () => {
      active = false
    }
  }, [])

  const heroPosters = [
    movies.find((movie) => movie.id === 'godfather-1972')?.posterUrl ?? '',
    movies.find((movie) => movie.id === 'shawshank-1994')?.posterUrl ?? '',
    movies.find((movie) => movie.id === 'oppenheimer-2023')?.posterUrl ?? '',
  ]

  const featuredMovies = topPreviewRows.reduce<Partial<Record<Era['decade'], Movie>>>((accumulator, row) => {
    const match = row.movies.find((movie) => movie.rank === 1) ?? row.movies[0]
    if (match) {
      accumulator[row.decade] = match
    }
    return accumulator
  }, {})

  return (
    <div className="space-y-10 lg:space-y-14">
      <section className="hero-panel section-frame archive-shell overflow-hidden rounded-[30px] bg-card px-5 py-5 sm:px-7 sm:py-6 lg:px-9 lg:py-6">
        <div className="grid gap-5 md:gap-6 lg:grid-cols-[minmax(0,0.92fr)_340px] lg:items-center">
          <div className="max-w-xl">
            <p className="hero-brand editorial-kicker text-retro-teal">REWIND</p>
            <h2 className="mt-3 max-w-[8.5ch] font-serif text-[2.2rem] leading-[0.94] tracking-[-0.055em] text-dark-brown sm:text-[3rem]">
              시대를 대표하는
              <br />
              명작 영화
              <br />
              아카이브
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => topPreviewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                className="hero-button-primary rounded-full bg-vintage-orange px-4.5 py-2.5 text-[0.92rem] font-semibold text-white transition hover:bg-[#b63f16]"
              >
                TOP 10
              </button>
              <Link
                to="/watchlist"
                className="hero-button-secondary rounded-full border border-retro-teal px-4.5 py-2.5 text-[0.92rem] font-semibold text-retro-teal transition hover:bg-retro-teal hover:text-white"
              >
                나의 영화 보기
              </Link>
            </div>
          </div>
          <PosterStack posters={heroPosters} />
        </div>
      </section>

      <section className="space-y-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="editorial-kicker text-dark-brown/55">MOVIE ARCHIVE</p>
            <h2 className="mt-3 font-serif text-4xl tracking-[-0.045em] text-dark-brown sm:text-5xl">
              시대 선택
            </h2>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2 2xl:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }, (_, index) => <SkeletonCard key={index} />)
            : allEras
                .filter((era) => featuredMovies[era.decade])
                .map((era) => (
                  <EraCard
                    key={era.decade}
                    era={era}
                    featuredMovie={featuredMovies[era.decade]!}
                  />
                ))}
        </div>
        {!loading && error ? (
          <div className="section-frame mt-6 rounded-[24px] bg-card p-6 text-dark-brown/75">{error}</div>
        ) : null}
      </section>

      <section ref={topPreviewRef} className="space-y-6 lg:space-y-7">
        <div className="space-y-8">
          {topPreviewRows.map((row) => (
            <section key={row.decade} className="section-frame rounded-[32px] bg-card p-6 sm:p-8 lg:p-9">
              <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[0.68rem] font-semibold tracking-[0.32em] text-retro-teal">TOP 10</p>
                  <h2 className="editorial-heading-kr mt-2 text-3xl font-medium tracking-[-0.035em] text-dark-brown sm:text-[2.65rem]">
                    {row.decadeLabel}
                  </h2>
                </div>
                <Link
                  to={`/era/${row.decade}`}
                  className="inline-flex rounded-full border border-retro-teal px-5 py-2.5 text-sm font-semibold text-retro-teal transition hover:bg-retro-teal hover:text-white"
                >
                  시대 보기
                </Link>
              </div>

              <Top10Carousel movies={row.movies} />
            </section>
          ))}
        </div>
      </section>
    </div>
  )
}

export default HomePage
