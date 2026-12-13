import { useState } from 'react';
import { Heart, MapPin } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  onClick?: () => void;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  objectPosition = '50% 35%',
  onClick,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3E9DD] to-[#E9DDD0] text-[#7D6C60] p-4 text-center ${className}`}
      >
        <Heart className="w-6 h-6 text-[#8E2942]/50 mb-2" strokeWidth={1.5} />
        <span className="font-editorial italic text-sm">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      onClick={onClick}
      style={{ objectPosition }}
      className={`${className} ${onClick ? 'cursor-zoom-in' : ''}`}
    />
  );
}

interface PolaroidFrameProps {
  src: string;
  alt: string;
  location?: string;
  caption: string;
  dateNote?: string;
  rotateClass?: string;
  aspectClass?: string;
  objectPosition?: string;
  onInspect?: (src: string, caption: string) => void;
}

export function PolaroidFrame({
  src,
  alt,
  location,
  caption,
  dateNote,
  rotateClass = '-rotate-2',
  aspectClass = 'aspect-[4/4.6]',
  objectPosition = '50% 35%',
  onInspect,
}: PolaroidFrameProps) {
  return (
    <figure
      className={`group relative bg-[#FFFDF9] p-3 pb-5 sm:p-3.5 sm:pb-6 shadow-[0_14px_34px_-12px_rgba(42,33,28,0.22)] border border-[#E5DACB] transition-transform duration-300 ease-out hover:rotate-0 hover:-translate-y-1 ${rotateClass}`}
    >
      {/* Translucent archival paper tape strip at top */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-5 bg-[#EFE5D4]/80 border border-[#DFD2BE]/70 rotate-[-1.5deg] shadow-xs"
      />

      <div className={`relative w-full overflow-hidden bg-[#EFE8DC] ${aspectClass}`}>
        <ResilientImage
          src={src}
          alt={alt}
          objectPosition={objectPosition}
          onClick={onInspect ? () => onInspect(src, caption) : undefined}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <figcaption className="mt-3.5 px-1 text-center">
        {location && (
          <div className="inline-flex items-center justify-center gap-1.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#8E2942] mb-1">
            <MapPin className="w-3 h-3 shrink-0" strokeWidth={1.8} />
            <span>{location}</span>
          </div>
        )}
        <p className="font-editorial italic text-[17px] sm:text-[19px] leading-snug text-[#2A211C]">
          {caption}
        </p>
        {dateNote && (
          <p className="mt-0.5 text-[11px] text-[#7D6C60] tabular-nums">{dateNote}</p>
        )}
      </figcaption>
    </figure>
  );
}
