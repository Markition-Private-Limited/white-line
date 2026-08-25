import { motion } from 'framer-motion'
import Navbar from '../layouts/Navbar'
import contactBanner from '../../assets/contact_us/contact_banner.jpg'
import demoMap from '../../assets/contact_us/demo_map_image.jpg'
import ContactFormSection from '../components/ContactFormSection'

export default function ContactPage() {
  return (
    <>
    <div style={{ background: '#ffffff', padding: 'clamp(6px, 0.8vw, 10px)' }}>
      <section
        className="relative min-h-screen bg-[#0d0d14]"
        style={{ borderRadius: 'clamp(14px, 1.5vw, 20px)' }}
      >
        {/* Background layers */}
        <div className="absolute inset-0 overflow-hidden" style={{ borderRadius: 'inherit' }}>
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${contactBanner})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d14]/88 via-[#0d0d14]/50 to-[#0d0d14]/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d14]/60 via-transparent to-transparent" />
        </div>

        {/* Navbar */}
        <Navbar />

        {/* Hero content — vertically centred */}
        <div className="relative z-10 flex min-h-screen flex-col justify-center px-6 pb-10 pt-32 sm:px-10 lg:px-16">
          <motion.div
            className="max-w-xl lg:max-w-2xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Page label */}
            <motion.p
              className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/50"
              style={{ fontFamily: 'Inter, sans-serif' }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.05, ease: 'easeOut' }}
            >
              Contact Us
            </motion.p>

            {/* Headline */}
            <motion.h1
              className="mb-6 leading-tight text-white"
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: 'clamp(36px, 6vw, 72px)',
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <span style={{ fontWeight: 300 }}>We're Here To Make Your</span>
              <br />
              <span style={{ fontWeight: 800, fontStyle: 'italic' }}>Journey Effortless.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="max-w-xl text-sm leading-relaxed text-white/65 sm:text-base"
              style={{ fontFamily: 'Inter, sans-serif' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35, ease: 'easeOut' }}
            >
              Whether you need help with a booking, want to arrange corporate transportation, or
              simply have questions, our team is ready to assist.
            </motion.p>
          </motion.div>
        </div>
      </section>
    </div>

    <ContactFormSection />

    {/* Map section — full width, padded top/bottom */}
    <div className="w-full bg-white" style={{ padding: '0 0 80px' }}>
      <img
        src={demoMap}
        alt="Office location map"
        style={{ width: '100%', display: 'block', objectFit: 'cover' }}
      />
    </div>

    </>
  )
}
