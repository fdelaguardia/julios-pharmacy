import { motion } from 'framer-motion'
import {
  Pill,
  FirstAidKit,
  Truck,
  Stamp,
  ShieldCheck,
  CreditCard,
  ArrowsClockwise,
  Storefront,
} from '@phosphor-icons/react'

const services = [
  { Icon: Pill, title: 'Surtido de Recetas', description: 'Rápido y preciso, en tienda o por teléfono. Listo cuando llegue.' },
  { Icon: FirstAidKit, title: 'Suministros Diabéticos y DME', description: 'Monitores de glucosa, lancetas y suministros diabéticos. Trabajamos directamente con Medicare.' },
  { Icon: Truck, title: 'Entrega a Domicilio Gratis', description: 'Entregamos sus medicamentos en Hialeah sin costo adicional.' },
  { Icon: Stamp, title: 'Servicios de Notaría', description: 'Notario certificado en tienda — sin cita previa. Pase cuando quiera.' },
  { Icon: ShieldCheck, title: 'Medicare Parte D y B', description: 'Proveedor certificado de Medicare. Aceptamos la Parte D y la Parte B.' },
  { Icon: CreditCard, title: 'Seguros Privados', description: 'Aceptamos la mayoría de los seguros privados. Pregúntenos por el suyo.' },
  { Icon: ArrowsClockwise, title: 'Sincronización de Medicamentos', description: 'Sincronizamos todas sus recetas en una sola fecha de recogida al mes.' },
  { Icon: Storefront, title: 'Productos de Venta Libre', description: 'Amplia selección de medicamentos sin receta, vitaminas y productos de salud.' },
]

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 70, damping: 18, delay: i * 0.07 },
  }),
}

export default function Services() {
  return (
    <section id="services" className="relative bg-white py-12">
      {/* FIX 6: Removed overflow-hidden so blob's organic border-radius is visible */}
      {/* Orange organic blob — Pa'lais "Incredible Recipes" style */}
      <div
        className="absolute inset-x-[-4%] top-8 bottom-8 bg-blob-orange -z-0 animate-blob-morph"
        aria-hidden="true"
      />

      {/* Content above blob */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-16">
        {/* Section header on blob */}
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 70, damping: 18 }}
        >
          <p className="font-outfit text-xs tracking-[0.2em] uppercase text-white/70 mb-3">
            Lo Que Ofrecemos
          </p>
          <h2 className="font-playfair font-bold text-5xl md:text-6xl text-white tracking-tight leading-none">
            Nuestros Servicios
          </h2>
        </motion.div>

        {/* 2-column white card grid on the blob */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-30px' }}
              whileHover={{ y: -3, transition: { type: 'spring', stiffness: 200, damping: 18 } }}
              className="bg-white rounded-2xl p-6 shadow-md flex gap-4 items-start"
            >
              <s.Icon size={36} weight="light" className="text-blob-orange shrink-0 mt-0.5" />
              <div>
                <h3 className="font-playfair text-lg text-headline font-semibold mb-1">
                  {s.title}
                </h3>
                <p className="font-outfit text-sm text-muted leading-relaxed">
                  {s.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
