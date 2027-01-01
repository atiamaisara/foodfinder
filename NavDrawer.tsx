import {
  ArrowRight,
  Home,
  MapPin,
  ReceiptText,
  Settings,
  ShoppingBag,
  Star,
  User,
  Utensils,
  X,
} from 'lucide-react';
import { RouteName } from '../types';
import { BrandLogo } from './Icons';

interface NavDrawerProps {
  open: boolean;
  currentRoute: RouteName;
  cartCount: number;
  locationShortName: string;
  onClose: () => void;
  onNavigate: (route: RouteName) => void;
}

export function NavDrawer({
  open,
  currentRoute,
  cartCount,
  locationShortName,
  onClose,
  onNavigate,
}: NavDrawerProps) {
  if (!open) return null;

  const navItems: {
    route: RouteName;
    label: string;
    icon: typeof Home;
    matchRoutes: RouteName[];
  }[] = [
    { route: 'home', label: 'Home', icon: Home, matchRoutes: ['home'] },
    {
      route: 'restaurants',
      label: 'Restaurants and stalls',
      icon: Utensils,
      matchRoutes: ['restaurants', 'restaurant-detail'],
    },
    {
      route: 'cart',
      label: cartCount > 0 ? `Cart (${cartCount})` : 'Cart',
      icon: ShoppingBag,
      matchRoutes: ['cart', 'payment', 'order-confirmed'],
    },
    {
      route: 'order-history',
      label: 'Order history',
      icon: ReceiptText,
      matchRoutes: ['order-history', 'track-delivery'],
    },
    {
      route: 'location',
      label: 'Location',
      icon: MapPin,
      matchRoutes: ['location'],
    },
    {
      route: 'profile',
      label: 'Profile',
      icon: User,
      matchRoutes: ['profile'],
    },
    {
      route: 'reviews',
      label: 'Reviews & ratings',
      icon: Star,
      matchRoutes: ['reviews'],
    },
    {
      route: 'settings',
      label: 'Settings',
      icon: Settings,
      matchRoutes: ['settings'],
    },
  ];

  const handleSelect = (route: RouteName) => {
    onNavigate(route);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      <div
        className="absolute inset-0 bg-black/55 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />
      <aside
        className="relative z-10 w-[82%] max-w-[360px] h-full flex flex-col px-5 py-6 overflow-y-auto shadow-2xl"
        style={{
          backgroundColor: 'var(--ff-bg)',
          borderLeft: '1px solid var(--ff-border)',
        }}
      >
        <div className="flex items-center justify-between mb-3">
          <BrandLogo onClick={() => handleSelect('home')} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ff-accent)]"
            style={{ color: 'var(--ff-text)' }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p
          className="text-[13px] mb-5"
          style={{ color: 'var(--ff-text-secondary)' }}
        >
          Your campus. Your favourites.
        </p>

        <nav className="flex flex-col gap-1.5" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.matchRoutes.includes(currentRoute);
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleSelect(item.route)}
                className="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ff-accent)]"
                style={{
                  backgroundColor: active ? 'var(--ff-accent)' : 'transparent',
                  color: active ? 'var(--ff-accent-text)' : 'var(--ff-text)',
                }}
              >
                <span className="flex items-center gap-3.5 min-w-0">
                  <Icon className="w-[18px] h-[18px] shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                <ArrowRight
                  className="w-4 h-4 shrink-0"
                  style={{
                    color: active
                      ? 'var(--ff-accent-text)'
                      : 'var(--ff-text-muted)',
                  }}
                />
              </button>
            );
          })}
        </nav>

        <div
          className="my-5 border-t"
          style={{ borderColor: 'var(--ff-border)' }}
        />

        <button
          type="button"
          onClick={() => handleSelect('location')}
          className="flex items-start gap-3 text-left mb-5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ff-accent)] rounded-xl"
        >
          <MapPin
            className="w-[18px] h-[18px] mt-0.5 shrink-0"
            style={{ color: 'var(--ff-accent)' }}
          />
          <div>
            <p
              className="text-[14px] font-medium leading-tight"
              style={{ color: 'var(--ff-text)' }}
            >
              {locationShortName}
            </p>
            <p
              className="text-[13px] mt-0.5 group-hover:underline"
              style={{ color: 'var(--ff-accent)' }}
            >
              Change your location
            </p>
          </div>
        </button>

        <div
          className="rounded-2xl p-4 flex items-center gap-3 justify-between mb-4 border"
          style={{
            backgroundColor: 'var(--ff-surface)',
            borderColor: 'var(--ff-border)',
          }}
        >
          <div className="min-w-0">
            <p
              className="text-[14px] font-medium leading-snug"
              style={{ color: 'var(--ff-text)' }}
            >
              Your next bite,
              <br />a little closer.
            </p>
            <p
              className="text-[12px] mt-1.5"
              style={{ color: 'var(--ff-text-muted)' }}
            >
              Discover food around UUM.
            </p>
          </div>
          <div
            className="w-20 h-20 rounded-xl overflow-hidden shrink-0 flex items-center justify-center"
            style={{ backgroundColor: 'var(--ff-cream)' }}
          >
            <img
              src="/images/stall-sketch.jpg"
              alt="Campus food stall sketch"
              className="w-full h-full object-contain p-1"
            />
          </div>
        </div>

        <p
          className="text-[12px] mt-auto pt-2"
          style={{ color: 'var(--ff-text-muted)' }}
        >
          Made for the places around you.
        </p>
      </aside>
    </div>
  );
}
