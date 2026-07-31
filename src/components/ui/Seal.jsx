export default function Seal({ className = '', size = 44 }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="Wanjiru Ng'ethe & Co. seal"
    >
      <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.75" />
      <text
        x="50"
        y="58"
        textAnchor="middle"
        fontFamily="Fraunces, serif"
        fontSize="30"
        fill="currentColor"
      >
        WN
      </text>
    </svg>
  )
}