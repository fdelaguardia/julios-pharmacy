import { motion } from 'framer-motion'
import { Translate, ShieldCheck, MapPin } from '@phosphor-icons/react'
import familyImage2 from '../../content/images/familyImage2.png'

const badges = [
  { Icon: ShieldCheck, label: 'Certificado Medicare' },
  { Icon: Translate, label: 'Personal Bilingüe' },
  { Icon: MapPin, label: 'Hialeah, FL' },
]

export default function AboutUs() {
  return (
    <section id="about" className="bg-white py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-16 items-center">
        {/* Left: text content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 60, damping: 20 }}
        >
          <p className="font-outfit text-xs tracking-[0.2em] uppercase text-muted mb-4">
            Quiénes Somos
          </p>
          <h2 className="font-playfair font-bold text-4xl md:text-5xl text-headline tracking-tight leading-tight mb-6">
            La Farmacia<br />de Su Familia.
          </h2>
          <p className="font-outfit text-base text-bodytxt leading-relaxed max-w-[52ch] mb-8">
            Una farmacia donde el farmacéutico conoce su nombre, su familia y sus
            medicamentos. Servimos a Hialeah con personal bilingüe, atención
            personalizada y un profundo compromiso con su bienestar — desde
            suministros diabéticos hasta entrega a domicilio gratis, notaría y
            Medicare. Todo bajo un mismo techo, con personas que genuinamente
            se preocupan por usted.
          </p>

          {/* Inline trust badges — no card boxes */}
          <div className="flex flex-wrap gap-6">
            {badges.map(({ Icon, label }) => (
              <div key={label} className="flex items-center gap-2">
                <Icon size={16} weight="fill" className="text-blob-orange" />
                <span className="font-outfit text-sm font-medium text-headline">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: organic blob-cropped photo */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 60, damping: 20, delay: 0.1 }}
        >
          {/* Decorative amber blur behind photo */}
          <div className="absolute inset-0 bg-split-amber/20 rounded-full blur-3xl -z-10 scale-110" />

          {/* Organic blob crop — Pa'lais style */}
          <motion.div
            className="w-full aspect-[4/5] overflow-hidden"
            style={{ borderRadius: '42% 58% 30% 70% / 50% 42% 58% 50%' }}
            animate={{
              borderRadius: [
                '42% 58% 30% 70% / 50% 42% 58% 50%',
                '60% 40% 50% 50% / 40% 60% 40% 60%',
                '42% 58% 30% 70% / 50% 42% 58% 50%',
              ],
            }}
            transition={{ repeat: Infinity, duration: 14, ease: 'easeInOut' }}
          >
            <img
              src={familyImage2}
              alt="A family enjoying time together in Hialeah"
              className="w-full h-full object-cover"
              draggable={false}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
