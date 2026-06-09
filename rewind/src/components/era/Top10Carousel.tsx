import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useWatchlist } from '../../hooks/useWatchlist'
import type { Movie } from '../../types'
import { getMoviePlatforms } from '../common/mediaData'
import { HeartIcon, OttBadge, RatingPill } from '../common/mediaUi'

interface Top10CarouselProps {
  movies: Movie[]
}

interface Top10CarouselCardProps {
  movie: Movie
  index: number
}

function Top10CarouselCard({ movie, index }: Top10CarouselCardProps) {
  const { isInWatchlist, toggleWatchlist } = useWatchlist()
  const [hasPosterError, setHasPosterError] = useState(false)
  const saved = isInWatchlist(movie.id)
  const platforms = getMoviePlatforms(movie.ott)
  const posterHeightClass = index === 0 ? 'h-[380px]' : 'h-[320px]'
  const cardWidthClass = index === 0 ? 'min-w-[280px] sm:min-w-[320px]' : 'min-w-[230px] sm:min-w-[250px]'

  return (
    <article
      className={`section-frame group flex snap-start flex-col rounded-[28px] bg-card p-4 transition duration-300 hover:-translate-y-1.5 ${cardWidthClass}`}
    >
      <div className={`relative ${posterHeightClass}`}>
        <Link to={`/movie/${movie.id}`} className="block h-full w-full overflow-hidden rounded-[22px]">
          {hasPosterError ? (
            <div className="flex h-full w-full items-center justify-center rounded-[22px] bg-cream px-6 text-center">
              <span className="font-serif text-2xl leading-tight tracking-[-0.03em] text-dark-brown">
                {movie.title}
              </span>
            </div>
          ) : (
            <img
              src={movie.posterUrl}
              alt={`${movie.title} poster`}
              className="h-full w-full object-cover poster-shadow transition duration-300 group-hover:scale-[1.02]"
              onError={() => {
                setHasPosterError(true)
              }}
            />
          )}
        </Link>
        <div className="absolute left-3 top-3 rounded-full bg-retro-teal px-3 py-1.5 shadow-sm">
          <span className="text-[0.72rem] font-bold uppercase leading-none tracking-[0.12em] text-cream">
            TOP {movie.rank}
          </span>
        </div>
        <button
          type="button"
          aria-label={saved ? `Remove ${movie.title} from watchlist` : `Save ${movie.title} to watchlist`}
          onClick={() => toggleWatchlist(movie.id)}
          className={`absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border transition ${
            saved
              ? 'border-vintage-orange/40 bg-vintage-orange text-white'
              : 'border-dark-brown/15 bg-card/92 text-dark-brown hover:bg-warm-cream'
          }`}
        >
          <HeartIcon className="h-4.5 w-4.5" filled={saved} />
        </button>
        <RatingPill
          rating={movie.rating}
          className="absolute bottom-3 right-3 bg-card/94 px-2.5 py-1.5 text-[0.8rem] shadow-sm backdrop-blur-[2px]"
        />
      </div>
      <Link to={`/movie/${movie.id}`}>
        <h3 className="mt-5 font-serif text-[1.55rem] leading-[1.06] tracking-[-0.03em] text-dark-brown transition hover:text-vintage-orange">
          {movie.title}
        </h3>
      </Link>
      <p className="mt-2 text-sm tracking-[0.08em] text-dark-brown/62">{movie.year}</p>
      <div className="archive-rule mt-4 min-w-0 pt-4 pb-1">
        <div className="flex min-w-0 flex-wrap gap-2">
          {platforms.map((platform) => (
            <OttBadge key={platform} platform={platform} />
          ))}
        </div>
      </div>
    </article>
  )
}

function Top10Carousel({ movies }: Top10CarouselProps) {
  return (
    <div className="scrollbar-hidden flex snap-x gap-5 overflow-x-auto pb-2">
      {movies.map((movie, index) => (
        <Top10CarouselCard key={movie.id} movie={movie} index={index} />
      ))}
    </div>
  )
}

export default Top10Carousel
