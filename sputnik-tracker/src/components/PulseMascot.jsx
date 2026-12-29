import PropTypes from 'prop-types'

/**
 * The Pulse ribbon: an abstract, non-childish companion built from the product's
 * signature rhythm line. It stays recognisable at small sizes without a face,
 * planet or decorative orbit.
 */
export default function PulseMascot({ size = 'md', className = '' }) {
  const sizes = { sm: 64, md: 116, lg: 168 }
  const box = sizes[size] || sizes.md

  return (
    <div
      className={`pulse-mascot pulse-mascot-${size} ${className}`}
      style={{ width: box, height: box }}
      aria-label="Лента ритма Пульса"
      role="img"
    >
      <svg viewBox="0 0 168 168" width="100%" height="100%" aria-hidden="true">
        <path
          d="M34 47h65c26 0 45 16 45 39 0 16-9 29-24 36l-22 10c-12 6-16 18-10 29 5 10 18 14 28 9l21-10"
          fill="none"
          stroke="#88A2FF"
          strokeWidth="24"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M34 47h65c26 0 45 16 45 39 0 16-9 29-24 36l-22 10c-12 6-16 18-10 29 5 10 18 14 28 9l21-10"
          fill="none"
          stroke="#253A82"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity=".95"
        />
        <path
          d="M24 89c13-8 20 8 31-1 12-10 19-9 29-2 10 7 18 4 28-5"
          fill="none"
          stroke="#E3FC87"
          strokeWidth="6"
          strokeLinecap="round"
          className="pulse-mascot-wave"
        />
        <path
          d="M35 120c8 8 18 13 29 15"
          fill="none"
          stroke="#C0E0FF"
          strokeWidth="4"
          strokeLinecap="round"
          opacity=".95"
        />
        <g className="pulse-mascot-spark" stroke="#FFB2F7" strokeWidth="5" strokeLinecap="round">
          <path d="M123 30v22" />
          <path d="M112 41h22" />
          <path d="m115 33 16 16" />
          <path d="m131 33-16 16" />
        </g>
      </svg>
    </div>
  )
}

PulseMascot.propTypes = {
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  className: PropTypes.string,
}
