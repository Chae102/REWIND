import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import MovieCard from '../components/common/MovieCard'
import { movies } from '../data/mockData'
import { useWatchlist } from '../hooks/useWatchlist'

function WatchlistPage() {
  const { watchlistIds } = useWatchlist()

  const savedMovies = useMemo(
    () => movies.filter((movie) => watchlistIds.includes(movie.id)),
    [watchlistIds],
  )

  return (
    <div className="space-y-10 lg:space-y-12">
      <section className="section-frame archive-shell rounded-[36px] bg-card p-8 sm:p-10 lg:p-12">
        <p className="editorial-kicker text-retro-teal">내가 저장한 영화</p>
        <h2 className="mt-4 font-serif text-[2.5rem] tracking-[-0.045em] text-dark-brown sm:text-[3.05rem]">MY LIST</h2>
        <p className="mt-5 max-w-2xl text-base leading-8 text-dark-brown/74 sm:text-lg">
          저장한 영화를 한곳에서 모아 보고, 나중에 다시 돌아와 이어서 둘러볼 수 있습니다.
        </p>
        <p className="mt-5 text-sm font-semibold text-dark-brown">저장한 영화: {savedMovies.length}</p>
      </section>

      {savedMovies.length === 0 ? (
        <section className="section-frame rounded-[36px] bg-card p-10 text-center sm:p-12">
          <h3 className="font-serif text-4xl tracking-[-0.04em] text-dark-brown">MY LIST IS EMPTY</h3>
          <p className="mx-auto mt-5 max-w-lg text-base leading-8 text-dark-brown/74">
            시대 페이지에서 영화를 저장해 두면 이곳에서 다시 모아 볼 수 있습니다.
          </p>
          <Link
            to="/era/1970s"
            className="mt-9 inline-flex rounded-full bg-vintage-orange px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#b63f16]"
          >
            영화 둘러보기
          </Link>
        </section>
      ) : (
        <section className="grid gap-8 md:grid-cols-2 2xl:grid-cols-3">
          {savedMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </section>
      )}
    </div>
  )
}

export default WatchlistPage
