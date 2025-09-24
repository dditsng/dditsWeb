export function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 50"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="DoubleDigit IT Solutions Logo"
    >
      <g fontFamily="Arial, sans-serif" fontWeight="bold">
        <rect x="0" y="0" width="200" height="50" fill="white" />
        <text x="10" y="35" fontSize="30" fill="#1E40AF">D</text>
        <text x="35" y="35" fontSize="30" fill="#10B981">D</text>

        <text x="70" y="25" fontSize="16" fill="#1E40AF">DOUBLE</text>
        <text x="70" y="45" fontSize="16" fill="#10B981">DIGIT</text>
        <text
          x="135"
          y="45"
          fontSize="10"
          fill="#A1A1AA"
          fontFamily="cursive"
          fontWeight="normal"
        >
          IT Solutions
        </text>
      </g>
    </svg>
  );
}
