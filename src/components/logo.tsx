export function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 300 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="DoubleDigit IT Solutions Logo"
    >
      <g fontFamily="Arial, sans-serif" fontWeight="bold">
        {/* The two 'D's */}
        <text x="5" y="85" fontSize="110" fill="#1E40AF">D</text>
        <text x="65" y="85" fontSize="110" fill="#10B981">D</text>
        
        {/* The lightning bolt */}
        <path 
          d="M 40 70 L 80 20 L 95 65 L 140 15" 
          stroke="white" 
          strokeWidth="6" 
          fill="none" 
        />
        <path 
          d="M 40 70 L 80 20 L 95 65 L 140 15" 
          stroke="#27272A" 
          strokeWidth="4" 
          fill="none" 
        />

        {/* The text part */}
        <text x="160" y="45" fontSize="30" fill="#1E40AF">DOUBLE</text>
        <text x="160" y="80" fontSize="30" fill="#10B981">DIGIT</text>
        <text 
          x="195" 
          y="98" 
          fontSize="16" 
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
