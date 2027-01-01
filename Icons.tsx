import { MapPin, Star } from 'lucide-react';

export function BrandLogo({ onClick }: { onClick?: () => void }) {
  const content = (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
        style={{ backgroundColor: 'var(--ff-accent)' }}
      >
        <MapPin
          className="w-5 h-5"
          style={{ color: 'var(--ff-accent-text)' }}
          strokeWidth={2.5}
          fill="var(--ff-accent-text)"
          stroke="var(--ff-accent)"
        />
      </span>
      <span
        className="text-[15px] font-medium tracking-[0.14em] uppercase whitespace-nowrap"
        style={{ color: 'var(--ff-text)' }}
      >
        FOODFINDER
      </span>
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ff-accent)] rounded-xl"
      >
        {content}
      </button>
    );
  }
  return content;
}

export function ScooterIcon({
  className = 'w-5 h-5',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="6.5" cy="17.5" r="2.5" fill="currentColor" />
      <circle cx="17.5" cy="17.5" r="2.5" fill="currentColor" />
      <path
        d="M4.5 14.5H12L14 9.5H16.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="4" y="9" width="6.2" height="5" rx="1" fill="currentColor" />
      <path
        d="M15.5 7.5H17.5L19 14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 14.5L15 14.5C16.2 14.5 17 13.7 17.5 12.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function StarRatingDisplay({
  rating,
  size = 'sm',
}: {
  rating: number;
  size?: 'xs' | 'sm';
}) {
  const starClass = size === 'xs' ? 'w-3.5 h-3.5' : 'w-4 h-4';
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={starClass}
          style={{
            color: i <= Math.round(rating) ? 'var(--ff-star)' : 'var(--ff-border-warm)',
            fill: i <= Math.round(rating) ? 'var(--ff-star)' : 'transparent',
          }}
        />
      ))}
    </span>
  );
}

export function InteractiveStarRating({
  value,
  onChange,
  label,
}: {
  value: number;
  onChange: (next: number) => void;
  label: string;
}) {
  return (
    <div
      className="flex items-center justify-center gap-2.5"
      role="radiogroup"
      aria-label={label}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const active = star <= value;
        return (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={value === star}
            aria-label={`${star} star${star > 1 ? 's' : ''}`}
            onClick={() => onChange(star)}
            className="p-1 rounded-lg transition-transform active:scale-90 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ff-accent)]"
          >
            <Star
              className="w-8 h-8 transition-colors"
              style={{
                color: active ? 'var(--ff-star)' : 'var(--ff-text-muted)',
                fill: active ? 'var(--ff-star)' : 'transparent',
              }}
            />
          </button>
        );
      })}
    </div>
  );
}

export function PinBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${className}`}
      style={{ backgroundColor: 'var(--ff-accent-brown)' }}
    >
      <MapPin className="w-5 h-5" style={{ color: 'var(--ff-accent)' }} />
    </span>
  );
}
