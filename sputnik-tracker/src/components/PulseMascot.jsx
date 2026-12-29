import PropTypes from 'prop-types'

export default function PulseMascot({ size = 'md', className = '' }) {
  const sizes = {
    sm: { box: 64 },
    md: { box: 116 },
    lg: { box: 168 },
  }
  const current = sizes[size] || sizes.md

  return (
    <div
      className={`pulse-mascot pulse-mascot-${size} ${className}`}
      style={{ width: current.box, height: current.box }}
      aria-label="Маскот Пульса"
      role="img"
    >
      <svg viewBox="0 0 168 168" width="100%" height="100%" aria-hidden="true">
        <defs>
          <linearGradient id="pulsePlanet" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#DDF4D6" />
            <stop offset="1" stopColor="#75C88B" />
          </linearGradient>
          <filter id="pulseSoftGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <ellipse cx="84" cy="84" rx="66" ry="26" fill="none" stroke="#A9DCD6" strokeWidth="3" strokeDasharray="4 8" transform="rotate(-20 84 84)" className="pulse-mascot-orbit" />
        <circle cx="84" cy="84" r="39" fill="url(#pulsePlanet)" filter="url(#pulseSoftGlow)" />
        <path d="M52 93c15-7 27 3 39-4 12-7 21-6 28-2" fill="none" stroke="#4B9D91" strokeWidth="3" strokeLinecap="round" className="pulse-mascot-wave" />
        <circle cx="72" cy="76" r="4" fill="#27362E" />
        <circle cx="96" cy="76" r="4" fill="#27362E" />
        <path d="M73 91c6 7 15 7 22 0" fill="none" stroke="#27362E" strokeWidth="3" strokeLinecap="round" />
        <circle cx="119" cy="46" r="10" fill="#F3C969" />
        <path d="M119 40v12M113 46h12" stroke="#FFF8DF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  )
}

PulseMascot.propTypes = {
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  className: PropTypes.string,
}
