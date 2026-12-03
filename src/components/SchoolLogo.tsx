interface SchoolLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export function SchoolLogo({ variant = 'dark', size = 'md' }: SchoolLogoProps) {
  const iconDimensions =
    size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';

  const shieldFill = variant === 'light' ? '#FFFFFF' : '#142B45';
  const innerFill = variant === 'light' ? '#142B45' : '#234D3D';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${iconDimensions} shrink-0`}
      aria-hidden="true"
    >
      {/* Outer Crest Shield */}
      <path
        d="M24 3L41 9.5V23.5C41 34.2 33.4 42.1 24 45C14.6 42.1 7 34.2 7 23.5V9.5L24 3Z"
        fill={shieldFill}
        stroke="#C6A15B"
        strokeWidth="2.2"
      />
      {/* Inner Forest Highland Field */}
      <path
        d="M24 7.5L36.5 12.2V23.2C36.5 31.3 30.8 37.6 24 40.1C17.2 37.6 11.5 31.3 11.5 23.2V12.2L24 7.5Z"
        fill={innerFill}
      />
      {/* Rising Gold Sun */}
      <circle cx="24" cy="17.5" r="3.4" fill="#C6A15B" />
      {/* Rolling Peponi Hills */}
      <path
        d="M12.5 28.5C16.2 24.5 19.8 24.5 24 27.5C28.2 24.2 31.8 24.4 35.5 28.5V31.5C32.2 35.2 28.1 37.6 24 38.9C19.9 37.6 15.8 35.2 12.5 31.5V28.5Z"
        fill="#142B45"
        stroke="#C6A15B"
        strokeWidth="1.3"
      />
      {/* Open Book Pages */}
      <path
        d="M16.5 22.8C19 22 21.6 22.3 24 23.8C26.4 22.3 29 22 31.5 22.8V28.2C29 27.5 26.4 27.8 24 29.2C21.6 27.8 19 27.5 16.5 28.2V22.8Z"
        fill="#F7F6F1"
      />
      <path d="M24 23.8V29.2" stroke="#C6A15B" strokeWidth="1.2" />
    </svg>
  );
}
