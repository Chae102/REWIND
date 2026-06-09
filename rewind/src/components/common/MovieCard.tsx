import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useWatchlist } from '../../hooks/useWatchlist'
import type { Movie } from '../../types'
import { getMoviePlatforms } from './mediaData'
import {
  HeartIcon,
  OttBadge,
  RatingPill,
} from './mediaUi'

interface MovieCardProps {
  movie: Movie
}

function MovieCard({ movie }: MovieCardProps) {
  const { isInWatchlist, toggleWatchlist } = useWatchlist()
  const saved = isInWatchlist(movie.id)
  const platforms = getMoviePlatforms(movie.ott)
  const [hasPosterError, setHasPosterError] = useState(false)

  return (
    <article className="section-frame flex h-full flex-col rounded-[28px] bg-card p-4 transition duration-300 hover:-translate-y-1.5">
      <div className="relative overflow-hidden rounded-[22px]">
        <Link to={`/movie/${movie.id}`} className="group block">
          {hasPosterError ? (
            <div className="flex h-[430px] w-full items-center justify-center rounded-[22px] bg-cream px-6 text-center poster-shadow">
              <span className="font-serif text-3xl leading-tight tracking-[-0.03em] text-dark-brown">
                {movie.title}
              </span>
            </div>
          ) : (
            <img
              src={movie.posterUrl}
              alt={`${movie.title} poster`}
              className="h-[430px] w-full rounded-[22px] object-cover poster-shadow transition duration-300 group-hover:scale-[1.02]"
              onError={() => {
                setHasPosterError(true)
              }}
            />
          )}
        </Link>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#2f241c]/44 to-transparent" />
        <button
          type="button"
          aria-label={saved ? `Remove ${movie.title} from watchlist` : `Save ${movie.title} to watchlist`}
          onClick={() => toggleWatchlist(movie.id)}
          className={`absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full border transition ${
            saved
              ? 'border-vintage-orange/40 bg-vintage-orange text-white'
              : 'border-dark-brown/15 bg-card/92 text-dark-brown hover:bg-warm-cream'
          }`}
        >
          <HeartIcon className="h-5 w-5" filled={saved} />
        </button>
      </div>

      <div className="mt-5 flex flex-1 flex-col gap-4 px-1 pb-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[0.68rem] uppercase tracking-[0.28em] text-dark-brown/52">{movie.year}</p>
            <Link to={`/movie/${movie.id}`}>
              <h3 className="mt-2 break-words font-serif text-[2rem] leading-[1.04] tracking-[-0.03em] text-dark-brown transition hover:text-vintage-orange">
                {movie.title}
              </h3>
            </Link>
          </div>
          <RatingPill rating={movie.rating} />
        </div>

        <p className="max-w-[34ch] text-sm leading-7 text-dark-brown/72">{movie.description}</p>

        <div className="archive-rule mt-auto min-w-0 pt-4 pb-3">
          <div className="flex min-w-0 flex-wrap gap-2">
            {platforms.map((platform) => (
              <OttBadge key={platform} platform={platform} />
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

export default MovieCard
