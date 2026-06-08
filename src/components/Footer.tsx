import { FacebookLogo, MapPin } from '@phosphor-icons/react'
import logo from '../../content/images/logo.png'

const navLinks = [
  { label: 'Servicios',    href: '#services' },
  { label: 'Nosotros',     href: '#about' },
  { label: 'Encuéntranos', href: '#find-us' },
]

export default function Footer() {
  return (
    <footer className="bg-dark-navy py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            {/* Logo inverted to white */}
            <img
              src={logo}
              alt="Julio's Pharmacy"
              className="h-10 w-auto"
              style={{ filter: 'brightness(0) invert(1)' }}
            />
            <p className="font-outfit text-xs text-white/50 leading-relaxed max-w-[30ch]">
              La Farmacia De Su Familia · Sirviendo a la comunidad de Hialeah con atención personal y de confianza.
            </p>
            {/* Social */}
            <div className="flex items-center gap-4 pt-1">
              <a
                href="#"
                aria-label="Julio's Pharmacy on Facebook"
                className="text-white/40 hover:text-white transition-colors"
              >
                <FacebookLogo size={20} weight="fill" />
              </a>
              <a
                href="https://maps.google.com/?q=2875+W+2nd+Ave+Hialeah+FL+33010"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Find us on Google Maps"
                className="text-white/40 hover:text-white transition-colors"
              >
                <MapPin size={20} weight="fill" />
              </a>
            </div>
          </div>

          {/* Navigate */}
          <nav className="flex flex-col gap-3">
            <p className="font-outfit text-xs tracking-[0.15em] uppercase text-white/40 mb-1">
              Navegar
            </p>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-outfit text-sm text-white/70 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <p className="font-outfit text-xs tracking-[0.15em] uppercase text-white/40 mb-1">
              Contacto
            </p>
            <a
              href="tel:3058840703"
              className="font-outfit text-sm text-white/70 hover:text-white transition-colors"
            >
              (305) 884-0703
            </a>
            <p className="font-outfit text-sm text-white/50">
              2875 W 2nd Ave<br />Hialeah, FL 33010
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="font-outfit text-xs text-white/30 text-center sm:text-left">
            © 2026 Julio's Pharmacy · La Farmacia De Su Familia · Hialeah, FL
          </p>
          <p className="font-outfit text-xs text-white/20">
            Website by{' '}
            <span className="text-white/40 font-medium">DLG Technologies</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
