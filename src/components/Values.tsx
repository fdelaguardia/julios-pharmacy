import { motion } from 'framer-motion'
import { Capsule, RxPad } from './BotanicalSvg'
import familyImage1 from '../../content/images/familyImage1.png'
import familyImage2 from '../../content/images/familyImage2.png'

export default function Values() {
  return (
    <section className="bg-offwhite py-24 px-6 overflow-hidden relative">

      {/* Pharmacy illustrations */}
      <Capsule
        className="absolute bottom-[-4%] left-[-1%] w-32 opacity-[0.10] pointer-events-none hidden lg:block rotate-[10deg]"
      />
      <RxPad
        className="absolute top-[10%] right-[3%] w-12 opacity-[0.09] pointer-events-none hidden lg:block"
      />

      {/* Centered photo collage */}
      <div className="max-w-6xl mx-auto flex justify-center">

        {/* Desktop: overlapping collage */}
        <div className="relative h-[440px] w-full max-w-[580px] hidden lg:flex items-center">
          <motion.div
            className="absolute top-0 right-0 w-[60%] aspect-square rounded-full overflow-hidden shadow-[0_12px_40px_-8px_rgba(27,42,62,0.18)]"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 60, damping: 18, delay: 0.1 }}
          >
            <img
              src={familyImage1}
              alt="A Hialeah family — Julio's Pharmacy community"
              className="w-full h-full object-cover"
              draggable={false}
            />
          </motion.div>

          <motion.div
            className="absolute bottom-0 left-0 w-[50%] aspect-square rounded-full overflow-hidden shadow-[0_12px_40px_-8px_rgba(27,42,62,0.15)]"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 60, damping: 18, delay: 0.22 }}
          >
            <img
              src={familyImage2}
              alt="Families served by Julio's Pharmacy in Hialeah"
              className="w-full h-full object-cover"
              draggable={false}
            />
          </motion.div>

          {/* Capsule accent between photos */}
          <Capsule
            className="absolute top-[42%] left-[38%] w-14 opacity-[0.12] pointer-events-none rotate-[45deg]"
          />
        </div>

        {/* Mobile: single circular photo */}
        <div className="lg:hidden flex justify-center">
          <div className="w-64 aspect-square rounded-full overflow-hidden shadow-lg">
            <img src={familyImage1} alt="Julio's Pharmacy community" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
