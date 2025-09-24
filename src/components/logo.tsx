export function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 350 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="DoubleDigit IT Solutions Logo"
    >
      <g transform="scale(1.2)">
        <path d="M10 10 H 40 Q 60 10, 60 35 V 65 Q 60 90, 40 90 H 10 V 10" fill="#2563EB" />
        <path d="M65 10 H 95 Q 115 10, 115 35 V 65 Q 115 90, 95 90 H 65 V 10" fill="#10B981" />
        <path d="M25 80 L 70 20 L 90 50 L 50 95 L 25 80 Z" fill="#2D3748" />
        <path d="M28 78 L 69 23 L 87 50 L 51 92 L 28 78 Z" stroke="white" strokeWidth="2" fill="none" />
      </g>
      <g transform="translate(130, 0)">
        <text x="5" y="40" fontFamily="Inter, sans-serif" fontSize="32" fontWeight="bold" fill="#2563EB">
          DOUBLE
        </text>
        <text x="5" y="80" fontFamily="Inter, sans-serif" fontSize="32" fontWeight="bold" fill="#10B981">
          DIGIT
        </text>
        <text x="140" y="80" fontFamily="Inter, sans-serif" fontSize="18" fill="#4A5568" fontStyle="italic">
          IT Solutions
        </text>
      </g>
    </svg>
  );
}
