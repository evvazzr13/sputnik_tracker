import PropTypes from 'prop-types'

/** A static character mascot for Pulse. No animation, orbit or looping effects. */
export default function PulseMascot({ size = 'md', className = '' }) {
  const sizes = { sm: 64, md: 116, lg: 168 }
  const box = sizes[size] || sizes.md

  return (
    <div
      className={`pulse-mascot pulse-mascot-${size} ${className}`}
      style={{ width: box, height: box }}
      aria-label="Персонаж Пульса"
      role="img"
    >
      <svg viewBox="0 0 168 168" width="100%" height="100%" aria-hidden="true">
        {/* soft cap */}
        <path d="M50 61c0-22 15-37 34-37s34 15 34 37" fill="#88A2FF" />
        <path d="M56 49c8-13 17-18 28-18 12 0 22 6 29 18" fill="none" stroke="#C0E0FF" strokeWidth="6" strokeLinecap="round" />
        {/* character body */}
        <rect x="41" y="52" width="86" height="84" rx="28" fill="#253A82" />
        <rect x="48" y="62" width="72" height="65" rx="22" fill="#88A2FF" />
        {/* face */}
        <circle cx="70" cy="84" r="4.5" fill="#253A82" />
        <circle cx="99" cy="84" r="4.5" fill="#253A82" />
        <path d="M72 99c7 7 17 7 24 0" fill="none" stroke="#253A82" strokeWidth="4" strokeLinecap="round" />
        {/* pulse scarf */}
        <path d="M49 111c10-8 16 6 25-2 9-8 16-8 24-2 8 6 14 3 22-4" fill="none" stroke="#E3FC87" strokeWidth="5" strokeLinecap="round" />
        {/* signal badge */}
        <path d="M111 64l5 8 9 2-7 6 1 9-8-4-8 4 1-9-7-6 9-2 5-8Z" fill="#FFB2F7" />
        {/* feet */}
        <path d="M55 135v8c0 6 5 10 11 10h10" fill="none" stroke="#253A82" strokeWidth="9" strokeLinecap="round" />
        <path d="M103 135v8c0 6-5 10-11 10h-9" fill="none" stroke="#253A82" strokeWidth="9" strokeLinecap="round" />
        {/* friendly hand */}
        <path d="M42 96h-9c-7 0-11-5-9-10 2-4 6-6 10-4l8 3" fill="none" stroke="#253A82" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M27 80l-4-6M22 88l-7-1" stroke="#E3FC87" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </div>
  )
}

PulseMascot.propTypes = {
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  className: PropTypes.string,
}
