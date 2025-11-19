interface LogoProps {
  className?: string;
  animate?: boolean;
}

export function Logo({ className = 'h-6 w-6', animate = false }: LogoProps) {
  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={animate ? 'animate-spin' : ''}
        style={animate ? { animationDuration: '3s' } : {}}
      >
        {/* Outer circle */}
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke="url(#logo-gradient)"
          strokeWidth="2"
          fill="none"
          opacity="0.3"
        />
        
        {/* Inner arcs - creating the windmill/spinner effect */}
        <path
          d="M12 2C12 2 14 4 16 6C18 8 20 10 22 12"
          stroke="url(#logo-gradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M22 12C22 12 20 14 18 16C16 18 14 20 12 22"
          stroke="url(#logo-gradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />
        <path
          d="M12 22C12 22 10 20 8 18C6 16 4 14 2 12"
          stroke="url(#logo-gradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.5"
        />
        <path
          d="M2 12C2 12 4 10 6 8C8 6 10 4 12 2"
          stroke="url(#logo-gradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.3"
        />
        
        {/* Center dot */}
        <circle
          cx="12"
          cy="12"
          r="2"
          fill="url(#logo-gradient)"
        />
        
        <defs>
          <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#20808d" />
            <stop offset="100%" stopColor="#1a6b76" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
