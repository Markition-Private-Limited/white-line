import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import hamburgerSvg from '../assets/home/hamburger.svg'
import logoSvg from '../assets/fav_icon_black.svg'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services', dropdown: true },
  { label: 'Fleet', to: '/fleet' },
  { label: 'B2B', to: '/b2b' },
  { label: 'Contact Us', to: '/contact' },
]

// Exact Figma gradient for the Download Now button
const BUTTON_BG = [
  'linear-gradient(0deg, rgba(0,92,102,0.17), rgba(0,92,102,0.17))',
  'linear-gradient(238.54deg, rgba(77,77,77,0.2) 4.12%, rgba(218,218,218,0.2) 48.47%, rgba(77,77,77,0.2) 86.31%)',
].join(', ')

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false)

  // Lock scroll + pause Lenis when drawer is open
  useEffect(() => {
    if (drawerOpen) {
      document.documentElement.style.overflow = 'hidden'
      window.dispatchEvent(new CustomEvent('lenis:stop'))
    } else {
      document.documentElement.style.overflow = ''
      window.dispatchEvent(new CustomEvent('lenis:start'))
    }
    return () => {
      document.documentElement.style.overflow = ''
      window.dispatchEvent(new CustomEvent('lenis:start'))
    }
  }, [drawerOpen])

  return (
    <>
      <nav className="absolute top-0 left-0 right-0 z-20 px-6 py-4">
        <div
          className="mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-3"
          style={{ background: 'transparent', border: '1px solid #4A4F4B' }}
        >
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2.5">
            <img src={logoSvg} alt="White Line logo" style={{ width: 28, height: 30, filter: 'brightness(0) invert(1)' }} />
            <span
              className="text-white font-semibold tracking-[0.18em] text-sm uppercase"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              White Line
            </span>
          </NavLink>

          {/* Desktop nav links */}
          <ul className="hidden lg:flex items-center gap-7 list-none m-0 p-0">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className="flex items-center gap-1 text-white/90 hover:text-white transition-colors text-sm font-medium"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {item.label}
                  {item.dropdown && <ChevronDown size={14} className="opacity-70" />}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Language selector — desktop only */}
            <button
              className="hidden md:flex items-center gap-1.5 text-white/90 hover:text-white text-sm transition-colors"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              <span>🇺🇸</span>
              <span>English</span>
              <ChevronDown size={14} className="opacity-70" />
            </button>

            {/* Download Now — always visible on sm+ */}
            <button
              className="hidden sm:inline-flex items-center text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-opacity hover:opacity-85"
              style={{
                fontFamily: 'Inter, sans-serif',
                background: BUTTON_BG,
                border: '1px solid rgba(255,255,255,0.18)',
              }}
            >
              Download Now
            </button>

            {/* Hamburger — visible on < lg */}
            <button
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full transition-colors hover:bg-white/10"
              style={{ border: '1px solid rgba(255,255,255,0.15)' }}
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
            >
              <img src={hamburgerSvg} alt="" style={{ width: 18, height: 18 }} />
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile / tablet drawer ── */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)' }}
              onClick={() => setDrawerOpen(false)}
            />

            {/* Drawer panel */}
            <motion.aside
              key="drawer"
              className="fixed top-0 right-0 bottom-0 z-50 flex flex-col"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 280 }}
              style={{
                width: 'min(340px, 88vw)',
                background: 'rgba(6,8,12,0.97)',
                backdropFilter: 'blur(40px)',
                WebkitBackdropFilter: 'blur(40px)',
                borderLeft: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-7 pt-8 pb-8">
                <NavLink to="/" onClick={() => setDrawerOpen(false)} className="flex items-center gap-2.5">
                  <img src={logoSvg} alt="White Line logo" style={{ width: 24, height: 26, filter: 'brightness(0) invert(1)' }} />
                  <span
                    className="text-white font-semibold tracking-[0.18em] text-xs uppercase"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    White Line
                  </span>
                </NavLink>

                <motion.button
                  onClick={() => setDrawerOpen(false)}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
                  style={{ border: '1px solid rgba(255,255,255,0.14)' }}
                  aria-label="Close menu"
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={15} color="rgba(255,255,255,0.75)" />
                </motion.button>
              </div>

              {/* Thin divider */}
              <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', marginInline: 28 }} />

              {/* Nav links */}
              <nav className="flex-1 overflow-y-auto px-7 pt-6">
                <ul className="list-none m-0 p-0 flex flex-col">
                  {NAV_LINKS.map((item, i) => (
                    <motion.li
                      key={item.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.07 + i * 0.055, duration: 0.38, ease: 'easeOut' }}
                    >
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        onClick={() => setDrawerOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center justify-between py-5 transition-colors ${isActive ? 'text-white' : 'text-white/55 hover:text-white/90'}`
                        }
                        style={{
                          fontFamily: 'Montserrat, sans-serif',
                          fontSize: 'clamp(17px, 4vw, 20px)',
                          fontWeight: 500,
                          borderBottom: '1px solid rgba(255,255,255,0.06)',
                          letterSpacing: '0.02em',
                        }}
                      >
                        {item.label}
                        {item.dropdown
                          ? <ChevronDown size={15} style={{ opacity: 0.35 }} />
                          : <span style={{ opacity: 0.2, fontSize: 18 }}>›</span>
                        }
                      </NavLink>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              {/* Footer */}
              <motion.div
                className="px-7 pb-10 pt-6 flex flex-col gap-4"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.48, duration: 0.42, ease: 'easeOut' }}
              >
                {/* Thin divider */}
                <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', marginBottom: 4 }} />

                {/* Language */}
                <button
                  className="flex items-center gap-2 text-white/40 text-sm"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <span>🇺🇸</span>
                  <span>English</span>
                  <ChevronDown size={12} style={{ opacity: 0.6 }} />
                </button>

                {/* Download Now */}
                <button
                  className="w-full text-white font-semibold py-3.5 rounded-full text-sm transition-opacity hover:opacity-85"
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    background: BUTTON_BG,
                    border: '1px solid rgba(255,255,255,0.16)',
                  }}
                >
                  Download Now
                </button>
              </motion.div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
