import { ArrowLeft, Heart, Menu, ShoppingBag } from 'lucide-react';
import { BrandLogo } from './Icons';

interface AppHeaderProps {
  backLabel?: string;
  onBack?: () => void;
  onLogoClick?: () => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenMenu: () => void;
  showRightActions?: boolean;
  favorite?: {
    isSaved: boolean;
    onToggle: () => void;
  };
}

export function AppHeader({
  backLabel,
  onBack,
  onLogoClick,
  cartCount,
  onOpenCart,
  onOpenMenu,
  showRightActions = true,
  favorite,
}: AppHeaderProps) {
  return (
    <header
      className="sticky top-0 z-30 flex items-center justify-between gap-3 px-4 h-16 shrink-0 backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--ff-bg) 92%, transparent)',
      }}
    >
      <div className="min-w-0 flex items-center">
        {backLabel && onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 py-2 pr-2 text-[15px] font-medium transition-opacity hover:opacity-80 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ff-accent)] rounded-lg"
            style={{ color: 'var(--ff-text)' }}
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>{backLabel}</span>
          </button>
        ) : (
          <BrandLogo onClick={onLogoClick} />
        )}
      </div>

      {showRightActions && (
        <div className="flex items-center gap-2.5 shrink-0">
          {favorite && (
            <button
              type="button"
              onClick={favorite.onToggle}
              aria-label={favorite.isSaved ? 'Remove from saved places' : 'Save place'}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ff-accent)]"
            >
              <Heart
                className="w-5 h-5"
                style={{
                  color: favorite.isSaved ? 'var(--ff-accent)' : 'var(--ff-text)',
                  fill: favorite.isSaved ? 'var(--ff-accent)' : 'transparent',
                }}
              />
            </button>
          )}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open cart (${cartCount} items)`}
            className="relative w-10 h-10 rounded-full flex items-center justify-center border transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ff-accent)]"
            style={{
              backgroundColor: 'var(--ff-surface-elevated)',
              borderColor: 'var(--ff-border)',
              color: 'var(--ff-text)',
            }}
          >
            <ShoppingBag className="w-[18px] h-[18px]" />
            {cartCount > 0 && (
              <span
                className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full text-[11px] font-bold flex items-center justify-center tabular-nums"
                style={{
                  backgroundColor: 'var(--ff-accent)',
                  color: 'var(--ff-accent-text)',
                }}
              >
                {cartCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            className="w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ff-accent)]"
            style={{ color: 'var(--ff-text)' }}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      )}
    </header>
  );
}
