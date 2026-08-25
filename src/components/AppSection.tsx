import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

import appBg from '../assets/global_app/app_bg.png'
import appImg from '../assets/global_app/app.png'
import appBgMobileVector from '../assets/global_app/app_bg_mobile_vector.png'

function AppleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3.18 23.76c.37.21.8.26 1.21.14l12.28-7.1-2.9-2.9-10.59 9.86z" fill="#EA4335" />
      <path d="M20.7 10.56l-3.03-1.75-3.22 3.19 3.22 3.22 3.06-1.77c.87-.5.87-1.89-.03-2.89z" fill="#FBBC04" />
      <path d="M3.18.24C2.77.03 2.3.05 1.93.28L14.45 12.8l2.9-2.9L3.18.24z" fill="#4285F4" />
      <path d="M1.93.28C1.36.64 1 1.27 1 2v20c0 .73.36 1.36.93 1.72l.25.14L13.8 12.23v-.27L1.93.28z" fill="#34A853" />
    </svg>
  )
}

export default function AppSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '-10% 0px' })

  return (
    <section ref={sectionRef} className="w-full bg-white">

      {/* ── DESKTOP ─────────────────────────────────────────────────────── */}
      <div
        className="hidden sm:block"
        style={{ padding: 'clamp(16px, 3vw, 48px)' }}
      >
        {/* Outer wrapper: positions the bg + phone, NO overflow:hidden so phone isn't clipped */}
        <div className="relative" style={{ borderRadius: 16 }}>
          {/* Banner bg — has its own overflow:hidden so border-radius clips only the image */}
          <div className="overflow-hidden" style={{ borderRadius: 16 }}>
            <img
              src={appBg}
              alt=""
              style={{ width: '100%', display: 'block' }}
            />
          </div>

          {/* Phone — free to extend above/below the banner */}
          <div
            style={{
              position: 'absolute',
              right: 0,
              top: '50%',
              transform: 'translateY(-50%)',
              height: '130%',
              pointerEvents: 'none',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <motion.img
              src={appImg}
              alt="Whiteline app screens"
              style={{ height: '100%', width: 'auto', display: 'block' }}
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 1, delay: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            />
          </div>
        </div>
      </div>

      {/* ── MOBILE ──────────────────────────────────────────────────────── */}
      <div className="block sm:hidden px-4 py-8">
        <div
          className="relative overflow-hidden"
          style={{ borderRadius: 20, background: '#0b3330' }}
        >
          {/* Decorative radar vector — bottom-right corner, behind everything */}
          <img
            src={appBgMobileVector}
            alt=""
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: -30,
              right: -40,
              width: '72%',
              opacity: 0.18,
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />

          {/* Content */}
          <div className="relative z-10 px-6 pt-8 pb-0">
            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{
                fontFamily: 'Montserrat, sans-serif',
                color: '#fff',
                fontSize: 'clamp(24px, 7vw, 32px)',
                fontWeight: 300,
                lineHeight: 1.18,
                marginBottom: 12,
              }}
            >
              Professional{' '}
              <em style={{ fontWeight: 700, fontStyle: 'italic' }}>Chauffeurs</em>
              <br />At Your Fingertips
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{
                fontFamily: 'Inter, sans-serif',
                color: 'rgba(255,255,255,0.65)',
                fontSize: 14,
                lineHeight: 1.6,
                marginBottom: 24,
              }}
            >
              Download the Whiteline Chauffeur Hailing™ app to hail chauffeurs on demand in select cities.
            </motion.p>

            {/* Store buttons */}
            <motion.div
              className="flex gap-3 flex-wrap"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{ marginBottom: 32 }}
            >
              {/* App Store */}
              <a
                href="#"
                className="flex items-center gap-2 rounded-xl"
                style={{
                  background: '#fff',
                  padding: '10px 16px',
                  textDecoration: 'none',
                  color: '#111',
                }}
              >
                <AppleIcon />
                <div>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 9, margin: 0, lineHeight: 1, color: '#111' }}>Download on the</p>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, fontWeight: 700, margin: 0, lineHeight: 1.3, color: '#111' }}>App Store</p>
                </div>
              </a>

              {/* Google Play */}
              <a
                href="#"
                className="flex items-center gap-2 rounded-xl"
                style={{
                  background: '#fff',
                  padding: '10px 16px',
                  textDecoration: 'none',
                  color: '#111',
                }}
              >
                <PlayIcon />
                <div>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 9, margin: 0, lineHeight: 1, color: '#111', textTransform: 'uppercase', letterSpacing: '0.05em' }}>GET IT ON</p>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, fontWeight: 700, margin: 0, lineHeight: 1.3, color: '#111' }}>Google Play</p>
                </div>
              </a>
            </motion.div>

            {/* Phone screenshots */}
            <motion.img
              src={appImg}
              alt="Whiteline app screens"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{
                display: 'block',
                width: '110%',
                marginLeft: '-5%',
                objectFit: 'contain',
              }}
            />
          </div>
        </div>
      </div>

    </section>
  )
}
