import { useState } from 'react';
import { BookOpen, Droplets, HeartHandshake, Landmark, Leaf, Utensils } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: 'landmark' | 'leaf' | 'droplet' | 'book' | 'heart' | 'utensils';
  fallbackLabel?: string;
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'landmark',
  fallbackLabel,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    const Icon =
      fallbackIcon === 'leaf'
        ? Leaf
        : fallbackIcon === 'droplet'
          ? Droplets
          : fallbackIcon === 'book'
            ? BookOpen
            : fallbackIcon === 'heart'
              ? HeartHandshake
              : fallbackIcon === 'utensils'
                ? Utensils
                : Landmark;

    return (
      <div
        className={`bg-gradient-to-br from-light-primary via-[#14614B] to-[#0A3A2C] text-light-on-primary flex flex-col items-center justify-center gap-2 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-full border border-muted-gold/60 bg-white/10 flex items-center justify-center">
          <Icon className="w-6 h-6 text-light-secondary-container" aria-hidden="true" />
        </div>
        {fallbackLabel && (
          <span className="font-headline text-sm text-light-on-primary/95 max-w-[200px] leading-snug">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
