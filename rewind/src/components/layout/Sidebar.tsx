import { Link, NavLink } from 'react-router-dom'

const navigationItems = [
  { to: '/', label: '홈', end: true },
  { to: '/era/1970s', label: '1970s', end: false },
  { to: '/era/1980s', label: '1980s', end: false },
  { to: '/era/1990s', label: '1990s', end: false },
  { to: '/era/2000s', label: '2000s', end: false },
  { to: '/era/2010s', label: '2010s', end: false },
  { to: '/era/2020s', label: '2020s', end: false },
  { to: '/watchlist', label: 'MY LIST', end: false },
] as const

function Sidebar() {
  const navClassName = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-4 py-2.5 text-sm font-medium transition ${
      isActive
        ? 'bg-retro-teal text-white shadow-[0_12px_24px_rgba(12,141,144,0.18)]'
        : 'text-dark-brown hover:bg-warm-cream hover:text-vintage-orange'
    }`

  return (
    <aside className="section-frame archive-shell top-5 z-20 flex flex-col gap-8 rounded-[32px] bg-card/95 p-6 backdrop-blur-sm sm:p-7 xl:sticky xl:max-h-[calc(100vh-2.5rem)] xl:w-[300px] xl:overflow-auto">
      <div className="space-y-8 pt-2">
        <Link to="/" className="flex flex-col items-center pt-1 text-center">
          <h1 className="font-serif text-[2.85rem] leading-[0.98] tracking-[0.035em] text-dark-brown sm:text-[3.25rem]">
            REWIND
          </h1>
          <div className="mt-6 h-px w-16 bg-dark-brown/16" />
          <p className="mt-6 text-center text-[0.72rem] font-semibold tracking-[0.38em] text-retro-teal">MOVIE ARCHIVE</p>
        </Link>
        <p className="max-w-[22ch] text-sm leading-6 text-dark-brown/66">
          시대별 명작 영화를 차분하게 둘러보는 아카이브.
        </p>
      </div>

      <nav className="flex flex-wrap gap-2.5 xl:flex-col">
        {navigationItems.map((item) => (
          <NavLink key={item.label} to={item.to} className={navClassName} end={item.end}>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
