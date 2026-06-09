interface PosterStackProps {
  posters: string[]
}

function PosterStack({ posters }: PosterStackProps) {
  const visiblePosters = posters.filter(Boolean).slice(0, 3)

  return (
    <div className="relative mx-auto hidden h-[360px] w-[310px] md:block lg:h-[420px] lg:w-[360px]">
      <div className="absolute inset-x-8 bottom-2 top-12 rounded-[32px] border border-dark-brown/10 bg-warm-cream/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_30px_60px_rgba(50,38,28,0.08)]" />
      <div className="absolute inset-x-12 bottom-8 top-6 rounded-[36px] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.75),transparent_58%)] opacity-80" />
      {visiblePosters.map((poster, index) => {
        const positions = [
          'left-0 top-14 rotate-[-8deg]',
          'left-[88px] top-0 rotate-[1.5deg]',
          'left-[176px] top-14 rotate-[8deg]',
        ]

        return (
          <img
            key={poster}
            src={poster}
            alt=""
            aria-hidden="true"
            className={`poster-shadow absolute h-[236px] w-[156px] rounded-[20px] border-[5px] border-card object-cover transition-transform duration-500 lg:h-[286px] lg:w-[188px] ${positions[index]}`}
          />
        )
      })}
    </div>
  )
}

export default PosterStack
