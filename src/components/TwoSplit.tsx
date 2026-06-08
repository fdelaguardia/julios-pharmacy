import { motion } from 'framer-motion'
import { Pill, Package } from '@phosphor-icons/react'

export default function TwoSplit() {
  return (
    <section className="flex flex-col lg:flex-row w-full min-h-[55vh]">
      {/* Left — Forest Green — Prescription Services */}
      <motion.div
        className="flex-1 bg-split-green relative flex flex-col justify-center px-10 py-16 lg:py-24 overflow-hidden"
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ type: 'spring', stiffness: 60, damping: 20 }}
      >
        {/* Decorative large icon watermark */}
        <Pill
          size={220}
          weight="thin"
          className="absolute -right-8 top-1/2 -translate-y-1/2 text-white/10"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-sm">
          <p className="font-outfit text-xs tracking-[0.25em] uppercase text-white/60 mb-4">
            Servicios de Recetas
          </p>
          <h2 className="font-playfair font-bold text-4xl md:text-5xl text-white leading-tight mb-5">
            Su salud.<br />Nuestra prioridad.
          </h2>
          <p className="font-outfit text-sm text-white/80 leading-relaxed mb-8">
            Surtido rápido de recetas, suministros diabéticos, Medicare Parte D y B, y
            sincronización de medicamentos. Nos encargamos de los detalles para que
            usted se concentre en sentirse mejor.
          </p>
          <motion.a
            href="tel:3058840703"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
            className="inline-block border border-white text-white font-outfit font-medium text-sm tracking-wide uppercase px-7 py-3 rounded-full hover:bg-white hover:text-split-green transition-colors duration-200"
          >
            Llamar para Surtir
          </motion.a>
        </div>
      </motion.div>

      {/* Right — Warm Amber — Community Services */}
      <motion.div
        className="flex-1 bg-split-amber relative flex flex-col justify-center px-10 py-16 lg:py-24 overflow-hidden"
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ type: 'spring', stiffness: 60, damping: 20, delay: 0.1 }}
      >
        {/* Decorative large icon watermark */}
        <Package
          size={220}
          weight="thin"
          className="absolute -left-8 top-1/2 -translate-y-1/2 text-white/15"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-sm lg:ml-auto">
          <p className="font-outfit text-xs tracking-[0.25em] uppercase text-white/60 mb-4">
            Servicios Comunitarios
          </p>
          <h2 className="font-playfair font-bold text-4xl md:text-5xl text-white leading-tight mb-5">
            Más de lo<br />que espera.
          </h2>
          <p className="font-outfit text-sm text-white/85 leading-relaxed mb-8">
            Entrega gratis a su puerta, servicios de notaría, productos de venta libre
            y seguros privados. Una parada para toda su familia — hablamos español.
          </p>
          <motion.a
            href="#services"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
            className="inline-block border border-white text-white font-outfit font-medium text-sm tracking-wide uppercase px-7 py-3 rounded-full hover:bg-white hover:text-split-amber transition-colors duration-200"
          >
            Ver Servicios
          </motion.a>
        </div>
      </motion.div>
    </section>
  )
}
