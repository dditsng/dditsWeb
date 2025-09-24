export function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 350 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="DoubleDigit IT Solutions Logo"
    >
      <g transform="scale(1.2)">
        {/* Left 'D' shape */}
        <path d="M10 10 H 30 V 90 H 10 Z" fill="#2563EB" />
        <path d="M30 10 C 55 10, 55 90, 30 90" fill="#2563EB" />

        {/* Right 'D' shape (mirrored) */}
        <path d="M110 10 H 90 V 90 H 110 Z" fill="#10B981" />
        <path d="M90 10 C 65 10, 65 90, 90 90" fill="#10B981" />

        {/* Center checkmark/bolt - white outline */}
        <path
          d="M25 80 L 70 20 L 90 50 L 50 95 Z"
          stroke="white"
          strokeWidth="6"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Center checkmark/bolt - black fill */}
        <path
          d="M25 80 L 70 20 L 90 50 L 50 95 Z"
          fill="#2D3748"
        />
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
