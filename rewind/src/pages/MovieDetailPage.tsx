import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getMoviePlatforms, getOttSearchUrl } from '../components/common/mediaData'
import {
  HeartIcon,
  OttBadge,
  RatingPill,
} from '../components/common/mediaUi'
import MovieCard from '../components/common/MovieCard'
import SkeletonCard from '../components/common/SkeletonCard'
import { movies } from '../data/mockData'
import { useWatchlist } from '../hooks/useWatchlist'
import { getMovieById } from '../services/movieApi'
import type { Movie } from '../types'

function MovieDetailPage() {
  const { id } = useParams()
  const { isInWatchlist, toggleWatchlist } = useWatchlist()
  const [movie, setMovie] = useState<Movie | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [hasPosterError, setHasPosterError] = useState(false)

  useEffect(() => {
    if (!id) {
      return
    }

    let active = true

    const loadMovie = async () => {
      setLoading(true)
      setError(null)

      try {
        const response = await getMovieById(id)

        if (active) {
          setHasPosterError(false)
          setMovie(response)
        }
      } catch {
        if (active) {
          setMovie(null)
          setError('지금은 영화 정보를 불러올 수 없습니다.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    void loadMovie()

    return () => {
      active = false
    }
  }, [id])

  if (!id) {
    return (
      <section className="section-frame rounded-[36px] bg-card p-10">
        <h2 className="font-serif text-3xl text-dark-brown">영화를 찾을 수 없습니다.</h2>
        <p className="mt-3 text-dark-brown/70">다른 영화 페이지에서 다시 선택해 주세요.</p>
      </section>
    )
  }

  if (loading) {
    return (
      <div className="grid gap-6 xl:grid-cols-[1.05fr_1fr]">
        <SkeletonCard />
        <SkeletonCard />
      </div>
    )
  }

  if (!movie) {
    return (
      <section className="section-frame rounded-[36px] bg-card p-10">
        <h2 className="font-serif text-3xl text-dark-brown">
          {error ? '영화 정보를 불러올 수 없습니다.' : '영화를 찾을 수 없습니다.'}
        </h2>
        <p className="mt-3 text-dark-brown/70">
          {error ? error : '다른 영화 페이지에서 다시 선택해 주세요.'}
        </p>
      </section>
    )
  }

  const saved = isInWatchlist(movie.id)
  const platforms = getMoviePlatforms(movie.ott)
  const relatedMovies = movies
    .filter((item) => item.decade === movie.decade && item.id !== movie.id)
    .slice(0, 3)
  const decadeArchiveLabel = `${movie.decade} Archive`

  return (
    <div className="space-y-10 lg:space-y-12">
      <section className="section-frame overflow-hidden rounded-[36px] bg-card">
        <div
          className="min-h-[260px] bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(78, 59, 43, 0.82), rgba(78, 59, 43, 0.35)), url(${movie.backdropUrl})`,
          }}
        />
        <div className="grid gap-8 p-8 sm:p-10 lg:gap-10 lg:p-12 xl:grid-cols-[360px_1fr]">
          <div className="relative">
            {hasPosterError ? (
              <div className="-mt-32 flex h-[520px] w-full items-center justify-center rounded-[26px] bg-cream px-8 text-center poster-shadow">
                <span className="font-serif text-5xl leading-tight tracking-[-0.04em] text-dark-brown">
                  {movie.title}
                </span>
              </div>
            ) : (
              <img
                src={movie.posterUrl}
                alt={`${movie.title} poster`}
                className="-mt-32 h-[520px] w-full rounded-[26px] object-cover poster-shadow"
                onError={() => {
                  setHasPosterError(true)
                }}
              />
            )}
            <button
              type="button"
              aria-label={saved ? `${movie.title} remove from MY LIST` : `${movie.title} save to MY LIST`}
              onClick={() => toggleWatchlist(movie.id)}
              className={`absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border transition ${
                saved
                  ? 'border-vintage-orange/40 bg-vintage-orange text-white'
                  : 'border-dark-brown/15 bg-card/92 text-dark-brown hover:bg-warm-cream'
              }`}
            >
              <HeartIcon className="h-5 w-5" filled={saved} />
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <p className="editorial-kicker text-retro-teal">{decadeArchiveLabel}</p>
              <h2 className="mt-4 max-w-[11ch] break-words font-serif text-4xl leading-[0.98] tracking-[-0.05em] text-dark-brown sm:text-5xl">
                {movie.title}
              </h2>
              <p className="mt-4 text-base leading-8 text-dark-brown/74 sm:text-lg">
                {movie.year} / {movie.runtime} / {movie.director}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <RatingPill rating={movie.rating} className="px-4 py-2" />
              {movie.genres.map((genre) => (
                <span
                  key={genre}
                  className="rounded-full border border-dark-brown/15 bg-warm-cream px-4 py-2 text-sm text-dark-brown"
                >
                  {genre}
                </span>
              ))}
            </div>

            <p className="max-w-3xl break-words pb-1 text-base leading-8 text-dark-brown/74">{movie.synopsis}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-8 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="section-frame rounded-[36px] bg-card p-8 sm:p-10">
          <p className="editorial-kicker text-dark-brown/55">영화 소개</p>
          <h3 className="mt-4 font-serif text-4xl tracking-[-0.04em] text-dark-brown">작품 정보</h3>
          <p className="mt-5 break-words text-base leading-8 text-dark-brown/74">{movie.description}</p>
          <p className="mt-6 break-words text-base leading-8 text-dark-brown/74">{movie.synopsis}</p>
        </div>

        <div className="space-y-6">
          <section className="section-frame rounded-[36px] bg-card p-8 sm:p-9">
            <p className="editorial-kicker text-dark-brown/55">시청 가능 OTT</p>
            <h3 className="mt-4 font-serif text-3xl tracking-[-0.03em] text-dark-brown">지금 바로 보기</h3>
            <div className="mt-5 flex min-w-0 flex-wrap gap-3">
              {platforms.map((platform) => (
                <OttBadge
                  key={platform}
                  platform={platform}
                  as="a"
                  href={getOttSearchUrl(platform, movie.title)}
                />
              ))}
            </div>
          </section>

          <section className="section-frame rounded-[36px] bg-card p-8 sm:p-9">
            <p className="editorial-kicker text-dark-brown/55">영화 정보</p>
            <dl className="mt-4 space-y-4 text-sm text-dark-brown/80">
              <div className="flex justify-between gap-4 border-b border-dark-brown/10 pb-3">
                <dt>시대</dt>
                <dd className="text-right">{movie.decade}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-dark-brown/10 pb-3">
                <dt>감독</dt>
                <dd className="text-right break-words">{movie.director}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-dark-brown/10 pb-3">
                <dt>장르</dt>
                <dd className="text-right break-words">{movie.genres.join(', ')}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-dark-brown/10 pb-3">
                <dt>개봉연도</dt>
                <dd>{movie.year}</dd>
              </div>
              <div className="flex justify-between gap-4 pb-1">
                <dt>시대 아카이브</dt>
                <dd>
                  <Link to={`/era/${movie.decade}`} className="font-semibold text-retro-teal hover:text-vintage-orange">
                    {movie.decade}
                  </Link>
                </dd>
              </div>
            </dl>
          </section>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="editorial-kicker text-dark-brown/55">비슷한 영화</p>
            <h3 className="mt-3 font-serif text-4xl tracking-[-0.04em] text-dark-brown">같이 보면 좋은 작품</h3>
          </div>
        </div>
        <div className="grid gap-8 md:grid-cols-2 2xl:grid-cols-3">
          {relatedMovies.map((relatedMovie) => (
            <MovieCard key={relatedMovie.id} movie={relatedMovie} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default MovieDetailPage
