import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  MortarPestle, Syringe, Capsule, Thermometer, MedicalCross, PillBottle,
} from './BotanicalSvg'
import logo from '../../content/images/logo.png'

const VIDEO_ID = 'I-hWIkpPAQM'
const POSTER_URL = `https://img.youtube.com/vi/${VIDEO_ID}/maxresdefault.jpg`

// Shared logo style — eliminates cream background via filter + blend + mask
const logoStyle: React.CSSProperties = {
  filter: 'saturate(0.3) brightness(1.3) contrast(2.5)',
  mixBlendMode: 'multiply',
  WebkitMaskImage: 'radial-gradient(ellipse 96% 90% at 50% 52%, black 50%, transparent 82%)',
  maskImage: 'radial-gradient(ellipse 96% 90% at 50% 52%, black 50%, transparent 82%)',
}

// ── YouTube IFrame API player (desktop) ───────────────────────────────────
function HeroVideo() {
  const targetRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<any>(null)
  const [posterVisible, setPosterVisible] = useState(true)

  useEffect(() => {
    const initPlayer = () => {
      if (!targetRef.current) return
      playerRef.current = new (window as any).YT.Player(targetRef.current, {
        videoId: VIDEO_ID,
        width: '100%',
        height: '100%',
        playerVars: {
          autoplay: 1, mute: 1, controls: 0, rel: 0,
          modestbranding: 1, playsinline: 1, disablekb: 1,
          iv_load_policy: 3, cc_load_policy: 0, fs: 0,
        },
        events: {
          onReady: (e: any) => e.target.playVideo(),
          onStateChange: (e: any) => {
            if (e.data === 1) {
              setPosterVisible(false)
            } else if (e.data === 0) {
              setPosterVisible(true)
              playerRef.current?.seekTo(0, true)
              playerRef.current?.playVideo()
            } else {
              setPosterVisible(true)
            }
          },
        },
      })
    }

    if (typeof (window as any).YT !== 'undefined' && (window as any).YT.Player) {
      initPlayer()
    } else {
      if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
        const tag = document.createElement('script')
        tag.src = 'https://www.youtube.com/iframe_api'
        document.head.appendChild(tag)
      }
      ;(window as any).onYouTubeIframeAPIReady = initPlayer
    }
    return () => { playerRef.current?.destroy?.() }
  }, [])

  return (
    <div className="relative w-full h-full overflow-hidden">
      <div className="absolute inset-0" style={{ transform: 'scale(1.08)', transformOrigin: 'center center' }}>
        <div ref={targetRef} className="w-full h-full" />
      </div>
      <div className="absolute inset-0 z-10 pointer-events-none transition-opacity duration-500"
        style={{ opacity: posterVisible ? 1 : 0, backgroundImage: `url(${POSTER_URL})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
      <div className="absolute inset-0 z-20 pointer-events-none" />
    </div>
  )
}

// ── Tagline segments ──────────────────────────────────────────────────────
const tagSegments = ['Atención experta', '·', 'Servicio bilingüe', '·', 'Entrega gratis']

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] bg-offwhite flex items-center overflow-hidden">

      {/* ── SVG clip-path for desktop video blob ── */}
      <svg style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }} aria-hidden="true">
        <defs>
          <clipPath id="video-blob-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.05,0.45 C 0,0.25 0.12,0.07 0.32,0.04 C 0.52,0.01 0.75,0 1,0 L 1,0.88 C 1,0.97 0.85,1 0.72,0.97 C 0.5,0.92 0.1,0.9 -0.02,0.8 C -0.08,0.72 0.05,0.63 0.05,0.45 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* ════════════════════════════════════════════════
          MOBILE LAYOUT (lg:hidden)
      ════════════════════════════════════════════════ */}

      {/* Mobile: full-bleed poster background */}
      <div className="lg:hidden absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0" style={{
          backgroundImage: `url(${POSTER_URL})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
        }} />
        {/* Gradient: clear in the middle so image shows, fade top+bottom */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to bottom, rgba(247,245,242,0.78) 0%, rgba(247,245,242,0.38) 38%, rgba(247,245,242,0.72) 76%, rgba(247,245,242,1) 100%)',
        }} />
      </div>

      {/* Mobile: small green blob — bottom-left accent */}
      <div className="lg:hidden absolute pointer-events-none" aria-hidden="true"
        style={{
          bottom: '-6%', left: '-6%',
          width: '42vw', aspectRatio: '1',
          background: '#A8C4A2',
          borderRadius: '62% 38% 54% 46% / 52% 58% 42% 48%',
          opacity: 0.22,
        }}
      />

      {/* Mobile: centered hero content */}
      <div className="lg:hidden relative z-10 w-full flex flex-col items-center text-center px-6 pt-28 pb-24 min-h-[100dvh] justify-center">
        {/* Logo */}
        <motion.img
          src={logo}
          alt="Julio's Pharmacy — La Farmacia De Su Familia"
          className="w-[190px] h-auto object-contain mb-8"
          style={logoStyle}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 70, damping: 18 }}
        />

        {/* Line 1: Outfit uppercase stagger */}
        <div className="flex flex-wrap justify-center gap-x-2 gap-y-1 font-outfit font-medium text-xs uppercase tracking-[0.22em] text-muted mb-4">
          {tagSegments.map((seg, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.45 + i * 0.08, duration: 0.4, ease: 'easeOut' }}
              style={{ textShadow: '0 0 12px rgba(247,245,242,1), 0 0 24px rgba(247,245,242,0.9)' }}
            >
              {seg}
            </motion.span>
          ))}
        </div>

        {/* Separator */}
        <motion.div className="w-8 h-px bg-muted/30 mb-5 mx-auto"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.9, duration: 0.4 }}
          style={{ transformOrigin: 'center' }}
        />

        {/* Line 2: Playfair italic */}
        <motion.p
          className="font-playfair italic font-semibold text-2xl text-headline leading-tight text-center max-w-[28ch]"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, type: 'spring', stiffness: 65, damping: 18 }}
          style={{ textShadow: '0 0 16px rgba(247,245,242,1), 0 0 32px rgba(247,245,242,0.9), 0 0 56px rgba(247,245,242,0.75)' }}
        >
          Todo lo que su familia necesita bajo un mismo techo.
        </motion.p>
      </div>

      {/* ════════════════════════════════════════════════
          DESKTOP LAYOUT (hidden lg:block / hidden lg:flex)
      ════════════════════════════════════════════════ */}

      {/* Desktop: sage green blob — lower left */}
      <div className="absolute hidden lg:block pointer-events-none" aria-hidden="true"
        style={{
          bottom: '-8%', left: '-8%', width: '28%', aspectRatio: '1',
          background: '#A8C4A2',
          borderRadius: '62% 38% 54% 46% / 52% 58% 42% 48%',
          opacity: 0.30,
        }}
      />

      {/* Desktop: yellow blob — surrounds the video */}
      <div className="absolute hidden lg:block pointer-events-none" aria-hidden="true"
        style={{
          top: '50%', right: '-4%',
          transform: 'translateY(-52%)',
          width: '68vw', aspectRatio: '16 / 9',
          background: '#F5C842',
          borderRadius: '62% 38% 55% 45% / 52% 58% 42% 48%',
          opacity: 0.48,
        }}
      />

      {/* Desktop: pharmacy illustrations */}
      <MortarPestle className="absolute bottom-[-4%] left-[-1%] w-44 opacity-[0.10] pointer-events-none hidden lg:block" />
      <Syringe      className="absolute bottom-[22%] left-[2%] w-56 opacity-[0.08] pointer-events-none hidden lg:block -rotate-[10deg]" />
      <Capsule      className="absolute top-[18%] left-[46%] w-20 opacity-[0.09] pointer-events-none hidden lg:block rotate-[18deg]" />
      <Thermometer  className="absolute top-[54%] left-[50%] w-8  opacity-[0.08] pointer-events-none hidden lg:block" />
      <MedicalCross className="absolute top-[10%] left-[6%]  w-14 opacity-[0.10] pointer-events-none hidden lg:block" />
      <PillBottle   className="absolute top-[64%] right-[13%] w-16 opacity-[0.08] pointer-events-none hidden lg:block -rotate-[12deg]" />

      {/* Desktop: video — organic blob clip */}
      <motion.div
        className="absolute hidden lg:block pointer-events-none"
        style={{
          top: '50%', right: 0,
          transform: 'translateY(-50%)',
          width: '58vw', aspectRatio: '16 / 9',
          clipPath: 'url(#video-blob-clip)',
          zIndex: 1,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.4 }}
      >
        <HeroVideo />
      </motion.div>

      {/* Desktop: left content */}
      <div className="relative hidden lg:block w-full px-8 pt-28 pb-20 lg:pl-[5vw] lg:pr-4 lg:max-w-[42vw]" style={{ zIndex: 2 }}>
        <motion.img
          src={logo}
          alt="Julio's Pharmacy — La Farmacia De Su Familia"
          className="w-[200px] md:w-[260px] lg:w-[320px] xl:w-[360px] h-auto object-contain mb-10"
          style={logoStyle}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 70, damping: 18 }}
        />

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-outfit font-medium text-sm md:text-base uppercase tracking-[0.22em] text-muted mb-4">
          {tagSegments.map((seg, i) => (
            <motion.span key={i}
              initial={{ opacity: 0, y: 10, filter: 'blur(5px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.5 + i * 0.09, duration: 0.45, ease: 'easeOut' }}
              style={{ textShadow: '0 0 8px rgba(247,245,242,1), 0 0 20px rgba(247,245,242,1), 0 0 40px rgba(247,245,242,1), 0 0 70px rgba(247,245,242,0.9)' }}
            >
              {seg}
            </motion.span>
          ))}
        </div>

        <motion.div className="w-10 h-px bg-muted/30 mb-5"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1.05, duration: 0.4 }}
          style={{ transformOrigin: 'left' }}
        />

        <motion.p
          className="font-playfair italic font-semibold text-3xl md:text-4xl lg:text-[2.6rem] text-headline leading-tight"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, type: 'spring', stiffness: 65, damping: 18 }}
          style={{ textShadow: '0 0 8px rgba(247,245,242,1), 0 0 20px rgba(247,245,242,1), 0 0 45px rgba(247,245,242,1), 0 0 80px rgba(247,245,242,0.95), 0 0 120px rgba(247,245,242,0.8)' }}
        >
          Todo lo que su familia necesita bajo un mismo techo.
        </motion.p>
      </div>

      {/* Bottom fade: hero → Services */}
      <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, white)', zIndex: 3 }}
        aria-hidden="true"
      />
    </section>
  )
}
