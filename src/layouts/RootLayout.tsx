import { Outlet, useLocation } from 'react-router-dom'
import Footer from './Footer'
import Navbar from './Navbar'

export default function RootLayout() {
  const location = useLocation()
  const isHeroPage = ['/', '/about', '/contact'].includes(location.pathname)

  return (
    <div className="flex min-h-screen flex-col">
      {!isHeroPage && (
        <div className="relative bg-[#111118]">
          <Navbar />
          <div className="h-16" />
        </div>
      )}
      <main className={isHeroPage ? 'flex-1' : 'flex-1 px-4 py-8'}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
