interface BrandMarkProps {
  className?: string;
  inverted?: boolean;
}

/**
 * Minimalist geometric open-book and warm study-lamp emblem.
 */
export function BrandMark({ className = 'w-9 h-9', inverted = false }: BrandMarkProps) {
  const strokeColor = inverted ? '#FAF9F6' : '#14243B';
  const accentColor = inverted ? '#D8A444' : '#C28A2B';
  const bgColor = inverted ? 'rgba(255,255,255,0.08)' : '#F2F6F3';
  const borderColor = inverted ? 'rgba(216,164,68,0.35)' : '#C8D9CC';

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="9"
        fill={bgColor}
        stroke={borderColor}
        strokeWidth="1.25"
      />
      {/* Lamp warm glow rays */}
      <path
        d="M20 7.5V9.5M14.2 10.2L15.6 11.6M25.8 10.2L24.4 11.6"
        stroke={accentColor}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Minimalist study lamp shade & stem */}
      <path
        d="M16 15.5C16 13.29 17.79 11.5 20 11.5C22.21 11.5 24 13.29 24 15.5H16Z"
        fill={accentColor}
        fillOpacity="0.22"
        stroke={accentColor}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M20 15.5V19"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Open book wings */}
      <path
        d="M9.5 21.5C12.5 20.4 16.4 20.7 20 22.8C23.6 20.7 27.5 20.4 30.5 21.5V30C27.5 28.9 23.6 29.2 20 31.2C16.4 29.2 12.5 28.9 9.5 30V21.5Z"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M20 22.8V31.2"
        stroke={strokeColor}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
