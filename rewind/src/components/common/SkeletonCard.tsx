function SkeletonCard() {
  return (
    <div className="section-frame animate-pulse rounded-[28px] bg-card p-4">
      <div className="h-[380px] rounded-[22px] bg-warm-cream" />
      <div className="mt-5 h-3 w-20 rounded-full bg-warm-cream" />
      <div className="mt-3 h-8 w-3/4 rounded-full bg-warm-cream" />
      <div className="mt-4 h-4 w-full rounded-full bg-warm-cream" />
      <div className="mt-2 h-4 w-5/6 rounded-full bg-warm-cream" />
      <div className="mt-5 h-10 rounded-full bg-warm-cream" />
    </div>
  )
}

export default SkeletonCard
