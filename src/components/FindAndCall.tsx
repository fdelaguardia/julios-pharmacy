import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { MapPin, PhoneCall } from '@phosphor-icons/react'

function MagneticOutlineBtn({
  children,
  href,
}: {
  children: React.ReactNode
  href: string
}) {
  const ref = useRef<HTMLAnchorElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 20 })
  const sy = useSpring(y, { stiffness: 200, damping: 20 })

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.3)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3)
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={() => { x.set(0); y.set(0) }}
      whileTap={{ scale: 0.97 }}
      className="inline-block border border-white text-white font-outfit font-medium text-sm tracking-wide uppercase px-7 py-3 rounded-full hover:bg-white hover:text-headline transition-colors duration-200"
    >
      {children}
    </motion.a>
  )
}

export default function FindAndCall() {
  return (
    <section id="find-us" className="bg-sand py-20 px-6">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1: Find Our Pharmacy — blue */}
        <motion.div
          className="bg-card-blue rounded-3xl p-10 flex flex-col gap-6"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ type: 'spring', stiffness: 60, damping: 18 }}
          whileHover={{ scale: 1.02, transition: { type: 'spring', stiffness: 200, damping: 18 } }}
        >
          <MapPin size={44} weight="fill" className="text-white" />
          <div>
            <h3 className="font-playfair font-bold text-3xl text-white mb-3">
              Encuéntranos
            </h3>
            <p className="font-outfit text-sm text-white/75 leading-relaxed mb-1">
              Lun–Vie · 9:30 AM – 6:30 PM
            </p>
            <p className="font-outfit text-sm text-white/75 leading-relaxed">
              2875 W 2nd Ave, Hialeah, FL 33010
            </p>
          </div>

          {/* Embedded map */}
          <div className="rounded-2xl overflow-hidden h-44">
            <iframe
              title="Julio's Pharmacy map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3590.3914!2d-80.2863057!3d25.8477703!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9ba7ae19d1887%3A0xa83068c9f60e0df!2sJulio's%20Pharmacy%20Discount!5e0!3m2!1sen!2sus!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <MagneticOutlineBtn href="https://maps.google.com/?q=2875+W+2nd+Ave+Hialeah+FL+33010">
            Cómo Llegar
          </MagneticOutlineBtn>
        </motion.div>

        {/* Card 2: Call Us Now — dark navy */}
        <motion.div
          className="bg-dark-navy rounded-3xl p-10 flex flex-col gap-6"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ type: 'spring', stiffness: 60, damping: 18, delay: 0.12 }}
          whileHover={{ scale: 1.02, transition: { type: 'spring', stiffness: 200, damping: 18 } }}
        >
          <PhoneCall size={44} weight="fill" className="text-white" />
          <div>
            <h3 className="font-playfair font-bold text-3xl text-white mb-3">
              Llámenos
            </h3>
            <a
              href="tel:3058840703"
              className="font-playfair text-4xl font-bold text-white hover:text-white/80 transition-colors leading-none block mb-2"
            >
              (305) 884-0703
            </a>
            <p className="font-outfit text-sm text-white/60 leading-relaxed">
              Lun–Vie, 9:30 AM – 6:30 PM<br />
              Hable con un farmacéutico hoy.
            </p>
          </div>

          <MagneticOutlineBtn href="tel:3058840703">
            Llamar Ahora
          </MagneticOutlineBtn>
        </motion.div>
      </div>
    </section>
  )
}
