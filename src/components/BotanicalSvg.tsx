// Pharmacy line-art illustrations — traced from pharmacy-stuff.png reference
// Navy stroke only, no fill. Decorative background elements.

export function PillBottle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 70 100" fill="none" aria-hidden="true">
      <rect x="18" y="3" width="34" height="18" rx="4" stroke="#1A2A3E" strokeWidth="1.2" />
      <line x1="18" y1="9" x2="52" y2="9" stroke="#1A2A3E" strokeWidth="0.7" />
      <line x1="18" y1="15" x2="52" y2="15" stroke="#1A2A3E" strokeWidth="0.7" />
      <rect x="11" y="19" width="48" height="77" rx="10" stroke="#1A2A3E" strokeWidth="1.2" />
      <rect x="18" y="42" width="34" height="34" rx="3" stroke="#1A2A3E" strokeWidth="0.9" />
      <rect x="24" y="55" width="22" height="10" rx="5" stroke="#1A2A3E" strokeWidth="0.8" />
      <line x1="35" y1="55" x2="35" y2="65" stroke="#1A2A3E" strokeWidth="0.7" />
    </svg>
  )
}

export function BlisterPack({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 65" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="92" height="57" rx="7" stroke="#1A2A3E" strokeWidth="1.2" />
      <ellipse cx="23" cy="24" rx="11" ry="8" stroke="#1A2A3E" strokeWidth="1" />
      <ellipse cx="50" cy="24" rx="11" ry="8" stroke="#1A2A3E" strokeWidth="1" />
      <ellipse cx="77" cy="24" rx="11" ry="8" stroke="#1A2A3E" strokeWidth="1" />
      <ellipse cx="23" cy="44" rx="11" ry="8" stroke="#1A2A3E" strokeWidth="1" />
      <ellipse cx="50" cy="44" rx="11" ry="8" stroke="#1A2A3E" strokeWidth="1" />
      <ellipse cx="77" cy="44" rx="11" ry="8" stroke="#1A2A3E" strokeWidth="1" />
    </svg>
  )
}

export function Syringe({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 140 44" fill="none" aria-hidden="true">
      <path d="M4 22 L22 16 L22 28 Z" stroke="#1A2A3E" strokeWidth="0.9" strokeLinejoin="round" />
      <rect x="22" y="13" width="78" height="18" rx="2" stroke="#1A2A3E" strokeWidth="1.2" />
      <line x1="44" y1="13" x2="44" y2="31" stroke="#1A2A3E" strokeWidth="0.7" />
      <line x1="62" y1="13" x2="62" y2="31" stroke="#1A2A3E" strokeWidth="0.7" />
      <line x1="80" y1="13" x2="80" y2="31" stroke="#1A2A3E" strokeWidth="0.7" />
      <line x1="98" y1="7" x2="98" y2="37" stroke="#1A2A3E" strokeWidth="1.2" />
      <line x1="94" y1="7" x2="102" y2="7" stroke="#1A2A3E" strokeWidth="1.2" />
      <line x1="94" y1="37" x2="102" y2="37" stroke="#1A2A3E" strokeWidth="1.2" />
      <line x1="102" y1="22" x2="130" y2="22" stroke="#1A2A3E" strokeWidth="1.2" />
      <line x1="128" y1="13" x2="128" y2="31" stroke="#1A2A3E" strokeWidth="1.2" />
    </svg>
  )
}

export function Capsule({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 90 58" fill="none" aria-hidden="true">
      <g transform="rotate(-15, 35, 22)">
        <rect x="8" y="12" width="54" height="20" rx="10" stroke="#1A2A3E" strokeWidth="1.2" fill="none" />
        <line x1="35" y1="12" x2="35" y2="32" stroke="#1A2A3E" strokeWidth="0.8" />
      </g>
      <g transform="rotate(15, 55, 38)">
        <rect x="28" y="28" width="54" height="20" rx="10" stroke="#1A2A3E" strokeWidth="1.2" fill="none" />
        <line x1="55" y1="28" x2="55" y2="48" stroke="#1A2A3E" strokeWidth="0.8" />
      </g>
    </svg>
  )
}

export function RxPad({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 65 82" fill="none" aria-hidden="true">
      <path d="M4 4 L52 4 L61 13 L61 78 L4 78 Z" stroke="#1A2A3E" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M52 4 L52 13 L61 13" stroke="#1A2A3E" strokeWidth="0.8" />
      <path d="M12 16 L12 34" stroke="#1A2A3E" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M12 16 C12 16 22 16 22 22 C22 28 12 28 12 28" stroke="#1A2A3E" strokeWidth="1.3" strokeLinecap="round" fill="none" />
      <path d="M18 28 L26 34" stroke="#1A2A3E" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M30 18 L40 32" stroke="#1A2A3E" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M40 18 L30 32" stroke="#1A2A3E" strokeWidth="1.3" strokeLinecap="round" />
      <line x1="10" y1="40" x2="56" y2="40" stroke="#1A2A3E" strokeWidth="0.8" />
      <line x1="10" y1="50" x2="52" y2="50" stroke="#1A2A3E" strokeWidth="0.8" />
      <line x1="10" y1="60" x2="48" y2="60" stroke="#1A2A3E" strokeWidth="0.8" />
      <line x1="10" y1="70" x2="54" y2="70" stroke="#1A2A3E" strokeWidth="0.8" />
    </svg>
  )
}

export function Thermometer({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 115" fill="none" aria-hidden="true">
      <rect x="10" y="6" width="12" height="76" rx="6" stroke="#1A2A3E" strokeWidth="1.2" />
      <circle cx="16" cy="96" r="11" stroke="#1A2A3E" strokeWidth="1.2" />
      <line x1="16" y1="78" x2="16" y2="42" stroke="#1A2A3E" strokeWidth="0.9" strokeLinecap="round" />
      <line x1="22" y1="28" x2="28" y2="28" stroke="#1A2A3E" strokeWidth="0.8" />
      <line x1="22" y1="42" x2="26" y2="42" stroke="#1A2A3E" strokeWidth="0.8" />
      <line x1="22" y1="56" x2="28" y2="56" stroke="#1A2A3E" strokeWidth="0.8" />
      <line x1="22" y1="70" x2="26" y2="70" stroke="#1A2A3E" strokeWidth="0.8" />
    </svg>
  )
}

export function MortarPestle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 90 75" fill="none" aria-hidden="true">
      <ellipse cx="45" cy="24" rx="38" ry="10" stroke="#1A2A3E" strokeWidth="1.2" />
      <path d="M10 24 C8 48 20 68 45 70 C70 68 82 48 80 24" stroke="#1A2A3E" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="25" y1="70" x2="65" y2="70" stroke="#1A2A3E" strokeWidth="1.2" />
      <line x1="18" y1="5" x2="68" y2="46" stroke="#1A2A3E" strokeWidth="1.5" strokeLinecap="round" />
      <ellipse cx="65" cy="44" rx="8" ry="5" stroke="#1A2A3E" strokeWidth="1" transform="rotate(-37, 65, 44)" />
    </svg>
  )
}

export function MedicalCross({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 65 65" fill="none" aria-hidden="true">
      <path d="M22 4 L43 4 L43 22 L61 22 L61 43 L43 43 L43 61 L22 61 L22 43 L4 43 L4 22 L22 22 Z"
        stroke="#1A2A3E" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  )
}
