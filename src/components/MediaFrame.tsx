import { useState } from 'react';
import { SchoolLogo } from './SchoolLogo';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = 'h-full w-full object-cover',
  fallbackTitle = 'Peponi Hills Academy',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#142B45] via-[#1B3A3B] to-[#234D3D] p-6 text-center text-[#F7F6F1] ${className}`}
      >
        <SchoolLogo variant="light" size="lg" />
        <p className="font-display text-base font-medium text-[#F7F6F1]">{fallbackTitle}</p>
        <p className="max-w-xs text-xs text-[#F7F6F1]/75">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#142B45]/10 ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </div>
  );
}
