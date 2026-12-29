import PropTypes from 'prop-types'

export default function PulseMascot({ size = 'md', className = '' }) {
  const sizes = { sm: 64, md: 116, lg: 168 }
  const box = sizes[size] || sizes.md

  return (
    <div className={`pulse-mascot pulse-mascot-${size} ${className}`} style={{ width: box, height: box }} aria-label="Маскот Пульса" role="img">
      <svg viewBox="0 0 168 168" width="100%" height="100%" aria-hidden="true">
        <defs>
          <linearGradient id="pulsePlanet" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#E6FAF4" />
            <stop offset="1" stopColor="#A7DDEC" />
          </linearGradient>
          <filter id="pulseSoftGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <ellipse cx="84" cy="84" rx="61" ry="34" fill="none" stroke="#B7DCE7" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" transform="rotate(-16 84 84)" />
        <circle cx="84" cy="84" r="39" fill="url(#pulsePlanet)" filter="url(#pulseSoftGlow)" />
        <path d="M53 94c10-8 18 2 27-4 9-6 15-6 22-1 7 5 13 3 19-2" fill="none" stroke="#4D94B4" strokeWidth="3" strokeLinecap="round" className="pulse-mascot-wave" />
        <circle cx="72" cy="76" r="4" fill="#263846" />
        <circle cx="96" cy="76" r="4" fill="#263846" />
        <path d="M73 91c6 7 15 7 22 0" fill="none" stroke="#263846" strokeWidth="3" strokeLinecap="round" />
        <g className="pulse-mascot-spark">
          <circle cx="121" cy="43" r="10" fill="#F3D37E" />
          <path d="M121 37v12M115 43h12" stroke="#FFFDF4" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  )
}

PulseMascot.propTypes = {
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  className: PropTypes.string,
}
