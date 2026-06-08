import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useAnimation } from 'framer-motion'
import { List, X, Phone } from '@phosphor-icons/react'

const navLinks = [
  { label: 'Servicios',    href: '#services',  color: '#2D6A4A', glow: '45,106,74'   },
  { label: 'Nosotros',     href: '#about',     color: '#D4A820', glow: '212,168,32'  },
  { label: 'Encuéntranos', href: '#find-us',   color: '#E8833A', glow: '232,131,58'  },
]

// ── Desktop pill (44px) ───────────────────────────────────────────────────
function RealisticPill({ label, href, color, glow }: {
  label: string; href: string; color: string; glow: string
}) {
  const shimmer = useAnimation()
  const onHoverStart = () => {
    shimmer.set({ x: '-100%' })
    shimmer.start({ x: '200%', transition: { duration: 0.55, ease: 'easeInOut' } })
  }
  return (
    <motion.a
      href={href}
      onHoverStart={onHoverStart}
      whileHover={{ scale: 1.07, boxShadow: `0 8px 32px -4px rgba(${glow}, 0.45)` }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      className="relative inline-flex rounded-full overflow-hidden cursor-pointer select-none"
      style={{ height: 44, boxShadow: '0 2px 10px -2px rgba(0,0,0,0.18)', touchAction: 'manipulation' }}
    >
      <span className="flex-none w-14 self-stretch" style={{
        background: [
          'radial-gradient(ellipse at 28% 28%, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.15) 35%, transparent 65%)',
          'linear-gradient(to bottom, rgba(255,255,255,0.12) 0%, transparent 50%, rgba(0,0,0,0.18) 100%)',
          color,
        ].join(', '),
        boxShadow: 'inset -3px 0 5px rgba(0,0,0,0.22)',
      }} />
      <span className="relative flex items-center px-5 font-outfit text-sm font-semibold text-headline whitespace-nowrap overflow-hidden"
        style={{ background: 'linear-gradient(to bottom, #ffffff 0%, #f0eeeb 100%)' }}>
        {label}
        <span className="absolute inset-x-0 top-0 h-[40%] pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.65), transparent)' }} />
      </span>
      <motion.span animate={shimmer} className="absolute inset-y-0 w-[55%] pointer-events-none"
        style={{ x: '-100%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)' }} />
    </motion.a>
  )
}

// ── Desktop phone pill (44px) ─────────────────────────────────────────────
function PhonePill({ number, href }: { number: string; href: string }) {
  const shimmer = useAnimation()
  const onHoverStart = () => {
    shimmer.set({ x: '-100%' })
    shimmer.start({ x: '200%', transition: { duration: 0.55, ease: 'easeInOut' } })
  }
  return (
    <motion.a
      href={href}
      onHoverStart={onHoverStart}
      whileHover={{ scale: 1.07, boxShadow: '0 8px 32px -4px rgba(26,42,62,0.45)' }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      className="relative inline-flex rounded-full overflow-hidden cursor-pointer select-none"
      style={{ height: 44, boxShadow: '0 2px 10px -2px rgba(0,0,0,0.22)', touchAction: 'manipulation' }}
    >
      <span className="flex-none w-14 self-stretch flex items-center justify-center" style={{
        background: [
          'radial-gradient(ellipse at 28% 28%, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.08) 35%, transparent 65%)',
          'linear-gradient(to bottom, rgba(255,255,255,0.10) 0%, transparent 50%, rgba(0,0,0,0.22) 100%)',
          '#1A2A3E',
        ].join(', '),
        boxShadow: 'inset -3px 0 5px rgba(0,0,0,0.30)',
      }}>
        <Phone size={14} weight="fill" color="white" />
      </span>
      <span className="relative flex items-center px-5 font-outfit text-sm font-semibold text-headline whitespace-nowrap overflow-hidden"
        style={{ background: 'linear-gradient(to bottom, #ffffff 0%, #f0eeeb 100%)' }}>
        {number}
        <span className="absolute inset-x-0 top-0 h-[40%] pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.65), transparent)' }} />
      </span>
      <motion.span animate={shimmer} className="absolute inset-y-0 w-[55%] pointer-events-none"
        style={{ x: '-100%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)' }} />
    </motion.a>
  )
}

// ── Mobile pill (56px, wider cap, touch-optimised) ────────────────────────
function MobilePill({ label, href, color, glow, onClose }: {
  label: string; href: string; color: string; glow: string; onClose: () => void
}) {
  const shimmer = useAnimation()
  const onTapStart = () => {
    shimmer.set({ x: '-100%' })
    shimmer.start({ x: '200%', transition: { duration: 0.5, ease: 'easeInOut' } })
  }
  return (
    <motion.a
      href={href}
      onTapStart={onTapStart}
      onTap={onClose}
      whileTap={{ scale: 0.97, boxShadow: `0 4px 16px -4px rgba(${glow}, 0.35)` }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className="relative inline-flex rounded-full overflow-hidden cursor-pointer select-none"
      style={{
        height: 56,
        minWidth: 260,
        boxShadow: `0 4px 20px -4px rgba(${glow}, 0.30), 0 2px 10px -2px rgba(0,0,0,0.14)`,
        touchAction: 'manipulation',
      }}
    >
      {/* Left colored dome */}
      <span className="flex-none w-16 self-stretch" style={{
        background: [
          'radial-gradient(ellipse at 28% 28%, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.15) 35%, transparent 65%)',
          'linear-gradient(to bottom, rgba(255,255,255,0.12) 0%, transparent 50%, rgba(0,0,0,0.18) 100%)',
          color,
        ].join(', '),
        boxShadow: 'inset -3px 0 5px rgba(0,0,0,0.22)',
      }} />
      {/* Right cream dome */}
      <span className="relative flex items-center px-8 font-outfit text-base font-semibold text-headline whitespace-nowrap overflow-hidden flex-1 justify-center"
        style={{ background: 'linear-gradient(to bottom, #ffffff 0%, #f0eeeb 100%)' }}>
        {label}
        <span className="absolute inset-x-0 top-0 h-[40%] pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.65), transparent)' }} />
      </span>
      {/* Shimmer */}
      <motion.span animate={shimmer} className="absolute inset-y-0 w-[55%] pointer-events-none"
        style={{ x: '-100%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)' }} />
    </motion.a>
  )
}

// ── Mobile phone pill (56px) ──────────────────────────────────────────────
function MobilePhonePill({ number, href }: { number: string; href: string }) {
  const shimmer = useAnimation()
  const onTapStart = () => {
    shimmer.set({ x: '-100%' })
    shimmer.start({ x: '200%', transition: { duration: 0.5, ease: 'easeInOut' } })
  }
  return (
    <motion.a
      href={href}
      onTapStart={onTapStart}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className="relative inline-flex rounded-full overflow-hidden cursor-pointer select-none"
      style={{
        height: 56,
        minWidth: 260,
        boxShadow: '0 4px 20px -4px rgba(26,42,62,0.35), 0 2px 10px -2px rgba(0,0,0,0.18)',
        touchAction: 'manipulation',
      }}
    >
      <span className="flex-none w-16 self-stretch flex items-center justify-center" style={{
        background: [
          'radial-gradient(ellipse at 28% 28%, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.08) 35%, transparent 65%)',
          'linear-gradient(to bottom, rgba(255,255,255,0.10) 0%, transparent 50%, rgba(0,0,0,0.22) 100%)',
          '#1A2A3E',
        ].join(', '),
        boxShadow: 'inset -3px 0 5px rgba(0,0,0,0.30)',
      }}>
        <Phone size={16} weight="fill" color="white" />
      </span>
      <span className="relative flex items-center px-8 font-outfit text-base font-semibold text-headline whitespace-nowrap overflow-hidden flex-1 justify-center"
        style={{ background: 'linear-gradient(to bottom, #ffffff 0%, #f0eeeb 100%)' }}>
        {number}
        <span className="absolute inset-x-0 top-0 h-[40%] pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.65), transparent)' }} />
      </span>
      <motion.span animate={shimmer} className="absolute inset-y-0 w-[55%] pointer-events-none"
        style={{ x: '-100%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)' }} />
    </motion.a>
  )
}

// ── Navbar ────────────────────────────────────────────────────────────────
export default function Navbar() {
  const [visible, setVisible] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY
      if (currentY <= 0) {
        setVisible(true)
      } else if (currentY < lastScrollY.current) {
        setVisible(true)
      } else if (currentY > lastScrollY.current + 5) {
        setVisible(false)
      }
      lastScrollY.current = currentY
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: 0, opacity: 1 }}
        animate={visible ? { y: 0, opacity: 1 } : { y: '-100%', opacity: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 32 }}
        className="fixed top-0 left-0 right-0 z-40"
        style={{ pointerEvents: visible ? 'auto' : 'none', background: 'transparent' }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center">
          <div className="flex-1" />

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-3">
            {navLinks.map((link) => (
              <RealisticPill key={link.href} label={link.label} href={link.href} color={link.color} glow={link.glow} />
            ))}
          </nav>

          <div className="flex-1 hidden md:flex justify-end">
            <PhonePill number="(305) 884-0703" href="tel:3058840703" />
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden ml-auto p-3 text-headline select-none"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            style={{ touchAction: 'manipulation' }}
          >
            <List size={26} />
          </button>
        </div>
      </motion.header>

      {/* ── Mobile full-screen menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 py-8"
            style={{ background: 'rgba(247,245,242,0.97)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
          >
            {/* Close button */}
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="absolute top-6 right-6 p-3 text-headline select-none"
              style={{ touchAction: 'manipulation' }}
            >
              <X size={26} />
            </button>

            {/* Nav pills */}
            <nav className="flex flex-col items-center gap-5 mb-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 24, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 24, delay: i * 0.08 }}
                >
                  <MobilePill
                    label={link.label}
                    href={link.href}
                    color={link.color}
                    glow={link.glow}
                    onClose={() => setMenuOpen(false)}
                  />
                </motion.div>
              ))}
            </nav>

            {/* Phone pill */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24, delay: 0.28 }}
            >
              <MobilePhonePill number="(305) 884-0703" href="tel:3058840703" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
