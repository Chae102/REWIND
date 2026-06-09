import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'

function Layout() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background px-4 py-5 text-dark-brown sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      <div className="mx-auto flex w-full max-w-[1560px] flex-col gap-8 xl:flex-row xl:items-start">
        <Sidebar />
        <main className="min-w-0 flex-1 pb-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
