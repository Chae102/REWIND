import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Era, Movie } from '../../types'
import { RatingPill } from '../common/mediaUi'

interface EraCardProps {
  era: Era
  featuredMovie: Movie
}

function EraCard({ era, featuredMovie }: EraCardProps) {
  const [hasPosterError, setHasPosterError] = useState(false)

  return (
    <Link
      to={`/era/${era.decade}`}
      className="section-frame group archive-shell flex h-full flex-col rounded-[32px] bg-card p-4 transition duration-300 hover:-translate-y-1.5 hover:border-vintage-orange/45"
    >
      <div className="relative overflow-hidden rounded-[24px]">
        {hasPosterError ? (
          <div className="flex h-[420px] w-full items-center justify-center rounded-[24px] bg-cream px-6 text-center poster-shadow sm:h-[460px]">
            <span className="font-serif text-4xl leading-tight tracking-[-0.04em] text-dark-brown">
              {featuredMovie.title}
            </span>
          </div>
        ) : (
          <img
            src={featuredMovie.posterUrl}
            alt={`${featuredMovie.title} poster`}
            className="h-[420px] w-full rounded-[24px] object-cover poster-shadow transition duration-300 group-hover:scale-[1.02] sm:h-[460px]"
            onError={() => {
              setHasPosterError(true)
            }}
          />
        )}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2f241c]/88 via-[#2f241c]/44 to-transparent px-5 pb-5 pt-16 text-card">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-serif text-[3.9rem] leading-none tracking-[-0.06em] sm:text-[4.8rem]">
                {era.decade}
              </p>
            </div>
            <RatingPill rating={featuredMovie.rating} className="shrink-0" />
          </div>
        </div>
      </div>
      <div className="mt-5 flex flex-1 flex-col px-1 pb-1">
        <p className="editorial-kicker text-dark-brown/52">대표작</p>
        <h3 className="mt-2 break-words font-serif text-[2.15rem] leading-[1.02] tracking-[-0.035em] text-dark-brown transition group-hover:text-vintage-orange">
          {featuredMovie.title}
        </h3>
        <p className="mt-3 max-w-[34ch] text-sm leading-7 text-dark-brown/72">{era.description}</p>
      </div>
    </Link>
  )
}

export default EraCard
