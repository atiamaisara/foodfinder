import { useMemo, useState } from 'react';
import {
  Bell,
  ChevronRight,
  HelpCircle,
  Home,
  LogOut,
  MapPin,
  Monitor,
  Moon,
  Pencil,
  ReceiptText,
  Settings,
  Star,
  Sun,
} from 'lucide-react';
import {
  OrderRecord,
  ReviewRecord,
  ThemePreference,
  UserProfile,
} from '../types';
import { formatRM } from '../data/mockData';
import { ScooterIcon, StarRatingDisplay } from '../components/Icons';

export function OrderHistoryScreen({
  orders,
  onWriteReview,
  onTrackOrder,
  onBackToHome,
}: {
  orders: OrderRecord[];
  onWriteReview: (order: OrderRecord) => void;
  onTrackOrder: (order: OrderRecord) => void;
  onBackToHome: () => void;
}) {
  return (
    <div className="px-4 pt-1 pb-10">
      <h1
        className="text-[34px] font-normal leading-tight tracking-[-0.02em] mb-1"
        style={{ color: 'var(--ff-text)' }}
      >
        Order History
      </h1>
      <p
        className="text-[15px] mb-6"
        style={{ color: 'var(--ff-text-secondary)' }}
      >
        Your past and current orders in one place.
      </p>

      <div className="flex flex-col gap-4 mb-6">
        {orders.map((order) => {
          const isArrived = order.status === 'Arrived';
          return (
            <div
              key={order.id}
              className="rounded-3xl p-5 border"
              style={{
                backgroundColor: 'var(--ff-surface-warm)',
                borderColor: 'var(--ff-border-warm)',
              }}
            >
              <div className="flex items-start justify-between gap-3 mb-1.5">
                <h2
                  className="text-[20px] font-normal tabular-nums"
                  style={{ color: 'var(--ff-text)' }}
                >
                  Order #{order.id}
                </h2>
                <span
                  className="px-3.5 py-1 rounded-full text-[13px] font-medium shrink-0"
                  style={{
                    backgroundColor: isArrived
                      ? 'var(--ff-open-bg)'
                      : 'var(--ff-accent-brown)',
                    color: isArrived ? 'var(--ff-open-text)' : '#f5efe6',
                  }}
                >
                  {order.status}
                </span>
              </div>

              <p
                className="text-[15px] mb-2 tabular-nums"
                style={{ color: 'var(--ff-text-secondary)' }}
              >
                {order.restaurantName} · {order.itemCount} items ·{' '}
                {formatRM(order.total)}
              </p>

              <p
                className="inline-flex items-center gap-2 text-[13px] mb-5"
                style={{ color: 'var(--ff-text-secondary)' }}
              >
                <span style={{ color: 'var(--ff-text-muted)' }}>
                  <ScooterIcon className="w-4 h-4" />
                </span>
                <span>Rider: {order.riderName}</span>
              </p>

              {isArrived ? (
                <button
                  type="button"
                  onClick={() => onWriteReview(order)}
                  className="w-full h-12 rounded-2xl px-4 flex items-center gap-2 text-[14px] font-medium transition-opacity hover:opacity-95"
                  style={{
                    backgroundColor: 'var(--ff-accent)',
                    color: 'var(--ff-accent-text)',
                  }}
                >
                  <Pencil className="w-4 h-4" />
                  <span>
                    {order.reviewed
                      ? 'Write another review (Food & Rider)'
                      : 'Write a review (Food & Rider)'}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onTrackOrder(order)}
                  className="w-full h-12 rounded-2xl px-4 flex items-center justify-center gap-2 text-[14px] font-medium transition-opacity hover:opacity-95"
                  style={{
                    backgroundColor: 'var(--ff-accent)',
                    color: 'var(--ff-accent-text)',
                  }}
                >
                  <span>Track delivery</span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onBackToHome}
        className="h-12 px-5 rounded-full inline-flex items-center gap-2 text-[14px] font-medium"
        style={{
          backgroundColor: 'var(--ff-accent-brown)',
          color: '#f5efe6',
        }}
      >
        <Home className="w-4 h-4" />
        <span>Back to Home</span>
      </button>
    </div>
  );
}

export function ReviewsScreen({
  reviews,
  onWriteReview,
}: {
  reviews: ReviewRecord[];
  onWriteReview: () => void;
}) {
  const [sortMode, setSortMode] = useState<'newest' | 'highest' | 'lowest'>(
    'newest'
  );

  const cycleSort = () => {
    setSortMode((prev) =>
      prev === 'newest' ? 'highest' : prev === 'highest' ? 'lowest' : 'newest'
    );
  };

  const sortLabel =
    sortMode === 'newest'
      ? 'Newest first'
      : sortMode === 'highest'
      ? 'Highest rated'
      : 'Lowest rated';

  const sorted = useMemo(() => {
    const list = [...reviews];
    if (sortMode === 'highest') {
      return list.sort((a, b) => b.rating - a.rating || b.createdAtMs - a.createdAtMs);
    }
    if (sortMode === 'lowest') {
      return list.sort((a, b) => a.rating - b.rating || b.createdAtMs - a.createdAtMs);
    }
    return list.sort((a, b) => b.createdAtMs - a.createdAtMs);
  }, [reviews, sortMode]);

  return (
    <div className="px-4 pt-1 pb-10">
      <p
        className="text-[12px] tracking-[0.12em] uppercase font-medium mb-1.5"
        style={{ color: 'var(--ff-accent)' }}
      >
        CAMPUS COMMUNITY
      </p>

      <div className="flex items-start justify-between gap-3 mb-2">
        <h1
          className="text-[36px] font-normal leading-tight tracking-[-0.02em]"
          style={{ color: 'var(--ff-text)' }}
        >
          Reviews
        </h1>
        <button
          type="button"
          onClick={onWriteReview}
          className="h-11 px-5 rounded-full inline-flex items-center gap-2 text-[14px] font-medium mt-1 shrink-0"
          style={{
            backgroundColor: 'var(--ff-accent-brown)',
            color: '#f5efe6',
          }}
        >
          <Pencil className="w-3.5 h-3.5" />
          <span>Write</span>
        </button>
      </div>

      <p
        className="text-[15px] leading-relaxed mb-6"
        style={{ color: 'var(--ff-text-secondary)' }}
      >
        Browse ratings and written reviews from diners around UUM.
      </p>

      <div className="flex items-center justify-between mb-4">
        <h2
          className="text-[18px] font-normal"
          style={{ color: 'var(--ff-text)' }}
        >
          Recent reviews
        </h2>
        <button
          type="button"
          onClick={cycleSort}
          className="h-10 px-4 rounded-full text-[13px] font-medium border"
          style={{
            backgroundColor: 'var(--ff-surface)',
            borderColor: 'var(--ff-border)',
            color: 'var(--ff-text)',
          }}
        >
          {sortLabel}
        </button>
      </div>

      <div className="flex flex-col gap-4">
        {sorted.map((rev) => (
          <article
            key={rev.id}
            className="rounded-3xl p-4 border"
            style={{
              backgroundColor: 'var(--ff-surface)',
              borderColor: 'var(--ff-border)',
            }}
          >
            <div className="flex items-start gap-3 mb-4">
              <img
                src={rev.restaurantImage}
                alt={rev.restaurantName}
                className="w-12 h-12 rounded-xl object-cover shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p
                  className="text-[15px] font-medium truncate"
                  style={{ color: 'var(--ff-text)' }}
                >
                  {rev.restaurantName}
                </p>
                <p
                  className="text-[13px] truncate"
                  style={{ color: 'var(--ff-text-secondary)' }}
                >
                  {rev.author} · {rev.timeLabel}
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0 mt-0.5 tabular-nums">
                <StarRatingDisplay rating={rev.rating} size="xs" />
                <span
                  className="text-[13px]"
                  style={{ color: 'var(--ff-text)' }}
                >
                  {rev.rating}/5
                </span>
              </div>
            </div>

            <h3
              className="text-[16px] font-medium mb-1"
              style={{ color: 'var(--ff-text)' }}
            >
              {rev.headline}
            </h3>
            <p
              className="text-[14px] leading-relaxed"
              style={{ color: 'var(--ff-text-secondary)' }}
            >
              {rev.body}
            </p>

            {rev.riderTags.length > 0 || rev.riderFeedback ? (
              <div
                className="mt-4 rounded-2xl p-3.5 border"
                style={{
                  backgroundColor: 'var(--ff-surface-warm)',
                  borderColor: 'var(--ff-border-warm)',
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className="inline-flex items-center gap-2 text-[13px] font-medium"
                    style={{ color: 'var(--ff-text)' }}
                  >
                    <span style={{ color: 'var(--ff-accent)' }}>
                      <ScooterIcon className="w-4 h-4" />
                    </span>
                    <span>Rider: {rev.riderName}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <StarRatingDisplay rating={rev.riderRating} size="xs" />
                    <span
                      className="text-[12px]"
                      style={{ color: 'var(--ff-text)' }}
                    >
                      {rev.riderRating}/5
                    </span>
                  </span>
                </div>
                {rev.riderTags.length > 0 && (
                  <p
                    className="text-[13px] leading-snug"
                    style={{ color: 'var(--ff-text-secondary)' }}
                  >
                    {rev.riderTags.join(' · ')}
                  </p>
                )}
                {rev.riderFeedback && (
                  <p
                    className="text-[13px] leading-snug mt-1"
                    style={{ color: 'var(--ff-text-secondary)' }}
                  >
                    {rev.riderFeedback}
                  </p>
                )}
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}

export function ProfileScreen({
  user,
  locationShortName,
  locationFullName,
  reviewsCount,
  savedCount,
  visitedCount,
  ordersCount,
  themePreference,
  onEditDetails,
  onOpenLocation,
  onOpenOrderHistory,
  onOpenReviews,
  onOpenSettings,
  onLogout,
}: {
  user: UserProfile;
  locationShortName: string;
  locationFullName: string;
  reviewsCount: number;
  savedCount: number;
  visitedCount: number;
  ordersCount: number;
  themePreference: ThemePreference;
  onEditDetails: () => void;
  onOpenLocation: () => void;
  onOpenOrderHistory: () => void;
  onOpenReviews: () => void;
  onOpenSettings: () => void;
  onLogout: () => void;
}) {
  const themeLabel =
    themePreference === 'dark'
      ? 'Dark'
      : themePreference === 'light'
      ? 'Light'
      : 'System';

  const rows = [
    {
      title: 'Personal details',
      subtitle: 'Edit your name and email',
      icon: Pencil,
      onClick: onEditDetails,
    },
    {
      title: 'Your location',
      subtitle: locationFullName,
      icon: MapPin,
      onClick: onOpenLocation,
    },
    {
      title: 'Order history',
      subtitle: `${ordersCount} order(s) recorded`,
      icon: ReceiptText,
      onClick: onOpenOrderHistory,
    },
    {
      title: 'My reviews',
      subtitle: "See what you've shared",
      icon: Star,
      onClick: onOpenReviews,
    },
    {
      title: 'Settings',
      subtitle: `Theme: ${themeLabel} · Preferences`,
      icon: Settings,
      onClick: onOpenSettings,
    },
  ];

  return (
    <div className="px-4 pt-1 pb-10">
      <h1
        className="text-[36px] font-normal leading-tight tracking-[-0.02em] mb-1"
        style={{ color: 'var(--ff-text)' }}
      >
        Your profile
      </h1>
      <p
        className="text-[15px] mb-6"
        style={{ color: 'var(--ff-text-secondary)' }}
      >
        A little about you and your food journey.
      </p>

      {/* Profile identity card */}
      <div
        className="rounded-3xl p-5 border mb-6"
        style={{
          backgroundColor: 'var(--ff-surface)',
          borderColor: 'var(--ff-border)',
        }}
      >
        <p
          className="text-[11px] font-medium tracking-[0.12em] uppercase mb-2"
          style={{ color: 'var(--ff-accent)' }}
        >
          CAMPUS FOOD EXPLORER
        </p>
        <h2
          className="text-[26px] font-normal leading-tight mb-0.5 truncate"
          style={{ color: 'var(--ff-text)' }}
        >
          {user.name}
        </h2>
        <p
          className="text-[15px] mb-3.5 truncate"
          style={{ color: 'var(--ff-text-secondary)' }}
        >
          {user.email}
        </p>
        <p
          className="inline-flex items-center gap-1.5 text-[14px]"
          style={{ color: 'var(--ff-text)' }}
        >
          <MapPin
            className="w-4 h-4 shrink-0"
            style={{ color: 'var(--ff-accent)' }}
          />
          <span>{locationShortName}</span>
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 mb-6 tabular-nums">
        {[
          { value: reviewsCount, label: 'Reviews shared' },
          { value: savedCount, label: 'Saved places' },
          { value: visitedCount, label: 'Places visited' },
        ].map((stat) => (
          <div key={stat.label}>
            <p
              className="text-[26px] font-normal leading-tight"
              style={{ color: 'var(--ff-text)' }}
            >
              {stat.value}
            </p>
            <p
              className="text-[13px] mt-0.5"
              style={{ color: 'var(--ff-text-secondary)' }}
            >
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Menu rows */}
      <div
        className="border-t mb-7"
        style={{ borderColor: 'var(--ff-border)' }}
      >
        {rows.map((row) => {
          const Icon = row.icon;
          return (
            <button
              key={row.title}
              type="button"
              onClick={row.onClick}
              className="w-full py-4 border-b flex items-center gap-3.5 text-left transition-opacity hover:opacity-85"
              style={{ borderColor: 'var(--ff-border)' }}
            >
              <span
                className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: 'var(--ff-accent-brown)',
                  color: 'var(--ff-accent)',
                }}
              >
                <Icon className="w-[18px] h-[18px]" />
              </span>
              <div className="min-w-0 flex-1">
                <p
                  className="text-[16px] font-normal leading-snug"
                  style={{ color: 'var(--ff-text)' }}
                >
                  {row.title}
                </p>
                <p
                  className="text-[13px] truncate mt-0.5"
                  style={{ color: 'var(--ff-text-secondary)' }}
                >
                  {row.subtitle}
                </p>
              </div>
              <ChevronRight
                className="w-5 h-5 shrink-0"
                style={{ color: 'var(--ff-text-muted)' }}
              />
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onLogout}
        className="w-full h-14 rounded-2xl border flex items-center justify-center gap-2.5 text-[15px] font-medium transition-colors hover:opacity-90"
        style={{
          backgroundColor: 'transparent',
          borderColor: 'var(--ff-border)',
          color: 'var(--ff-text)',
        }}
      >
        <LogOut className="w-4 h-4" />
        <span>Log out</span>
      </button>
    </div>
  );
}

function ToggleSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className="w-[54px] h-[32px] rounded-full p-1 transition-colors shrink-0 flex items-center"
      style={{
        backgroundColor: checked
          ? 'var(--ff-accent)'
          : 'var(--ff-surface-elevated)',
        justifyContent: checked ? 'flex-end' : 'flex-start',
      }}
    >
      <span
        className="w-6 h-6 rounded-full transition-transform shadow-sm"
        style={{
          backgroundColor: checked
            ? 'var(--ff-accent-text)'
            : 'var(--ff-text-secondary)',
        }}
      />
    </button>
  );
}

export function SettingsScreen({
  user,
  locationFullName,
  themePreference,
  isDarkResolved,
  arrivalPopupsEnabled,
  onChangeTheme,
  onToggleArrivalPopups,
  onOpenLocation,
  onOpenGuide,
  onEditDetails,
}: {
  user: UserProfile;
  locationFullName: string;
  themePreference: ThemePreference;
  isDarkResolved: boolean;
  arrivalPopupsEnabled: boolean;
  onChangeTheme: (pref: ThemePreference) => void;
  onToggleArrivalPopups: () => void;
  onOpenLocation: () => void;
  onOpenGuide: () => void;
  onEditDetails: () => void;
}) {
  const themeOptions: {
    id: ThemePreference;
    label: string;
    icon: typeof Sun;
  }[] = [
    { id: 'light', label: 'Light', icon: Sun },
    { id: 'dark', label: 'Dark', icon: Moon },
    { id: 'system', label: 'System', icon: Monitor },
  ];

  return (
    <div className="px-4 pt-1 pb-10">
      <h1
        className="text-[36px] font-normal leading-tight tracking-[-0.02em] mb-1"
        style={{ color: 'var(--ff-text)' }}
      >
        Settings
      </h1>
      <p
        className="text-[15px] mb-7"
        style={{ color: 'var(--ff-text-secondary)' }}
      >
        Customize how FOODFINDER looks and behaves.
      </p>

      {/* Appearance */}
      <p
        className="text-[12px] font-medium tracking-[0.12em] uppercase mb-2.5"
        style={{ color: 'var(--ff-accent)' }}
      >
        APPEARANCE
      </p>
      <div
        className="rounded-3xl p-4 border mb-7"
        style={{
          backgroundColor: 'var(--ff-surface)',
          borderColor: 'var(--ff-border)',
        }}
      >
        <div
          className="flex items-center justify-between gap-3 pb-4 border-b mb-4"
          style={{ borderColor: 'var(--ff-border)' }}
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <span
              className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
              style={{
                backgroundColor: 'var(--ff-accent-brown)',
                color: 'var(--ff-accent)',
              }}
            >
              {isDarkResolved ? (
                <Moon className="w-[18px] h-[18px]" />
              ) : (
                <Sun className="w-[18px] h-[18px]" />
              )}
            </span>
            <div className="min-w-0">
              <p
                className="text-[16px] font-normal"
                style={{ color: 'var(--ff-text)' }}
              >
                Dark mode
              </p>
              <p
                className="text-[13px] truncate"
                style={{ color: 'var(--ff-text-secondary)' }}
              >
                {isDarkResolved
                  ? 'Deep cocoa dark theme'
                  : 'Warm cream light theme'}
              </p>
            </div>
          </div>
          <ToggleSwitch
            checked={isDarkResolved}
            onChange={() => onChangeTheme(isDarkResolved ? 'light' : 'dark')}
            label="Toggle dark mode"
          />
        </div>

        <p
          className="text-[13px] mb-3"
          style={{ color: 'var(--ff-text-secondary)' }}
        >
          Theme preference
        </p>
        <div className="grid grid-cols-3 gap-2.5">
          {themeOptions.map((opt) => {
            const Icon = opt.icon;
            const active = themePreference === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeTheme(opt.id)}
                className="h-[78px] rounded-2xl border flex flex-col items-center justify-center gap-2 text-[14px] font-medium transition-colors"
                style={{
                  backgroundColor: active
                    ? 'var(--ff-accent-brown)'
                    : 'var(--ff-surface-elevated)',
                  borderColor: active
                    ? 'var(--ff-accent)'
                    : 'var(--ff-border)',
                  color: active ? '#f5efe6' : 'var(--ff-text)',
                }}
              >
                <Icon
                  className="w-5 h-5"
                  style={{
                    color: active
                      ? 'var(--ff-accent)'
                      : 'var(--ff-text-secondary)',
                  }}
                />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Preferences */}
      <p
        className="text-[12px] font-medium tracking-[0.12em] uppercase mb-2.5"
        style={{ color: 'var(--ff-accent)' }}
      >
        PREFERENCES
      </p>
      <div
        className="rounded-3xl p-4 border mb-7"
        style={{
          backgroundColor: 'var(--ff-surface)',
          borderColor: 'var(--ff-border)',
        }}
      >
        <div
          className="flex items-center justify-between gap-3 pb-4 border-b"
          style={{ borderColor: 'var(--ff-border)' }}
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <span
              className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
              style={{
                backgroundColor: 'var(--ff-surface-elevated)',
                color: 'var(--ff-text)',
              }}
            >
              <Bell className="w-[18px] h-[18px]" />
            </span>
            <div className="min-w-0">
              <p
                className="text-[15px] font-normal"
                style={{ color: 'var(--ff-text)' }}
              >
                Order arrival pop-ups
              </p>
              <p
                className="text-[13px]"
                style={{ color: 'var(--ff-text-secondary)' }}
              >
                Show an alert when your food reaches you
              </p>
            </div>
          </div>
          <ToggleSwitch
            checked={arrivalPopupsEnabled}
            onChange={onToggleArrivalPopups}
            label="Order arrival pop-ups"
          />
        </div>

        <button
          type="button"
          onClick={onOpenLocation}
          className="w-full py-4 border-b flex items-center gap-3.5 text-left"
          style={{ borderColor: 'var(--ff-border)' }}
        >
          <span
            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
            style={{
              backgroundColor: 'var(--ff-surface-elevated)',
              color: 'var(--ff-text)',
            }}
          >
            <MapPin className="w-[18px] h-[18px]" />
          </span>
          <div className="min-w-0 flex-1">
            <p
              className="text-[15px] font-normal"
              style={{ color: 'var(--ff-text)' }}
            >
              Default location
            </p>
            <p
              className="text-[13px] truncate"
              style={{ color: 'var(--ff-text-secondary)' }}
            >
              {locationFullName}
            </p>
          </div>
          <ChevronRight
            className="w-5 h-5 shrink-0"
            style={{ color: 'var(--ff-text-muted)' }}
          />
        </button>

        <button
          type="button"
          onClick={onOpenGuide}
          className="w-full pt-4 flex items-center gap-3.5 text-left"
        >
          <span
            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
            style={{
              backgroundColor: 'var(--ff-surface-elevated)',
              color: 'var(--ff-text)',
            }}
          >
            <HelpCircle className="w-[18px] h-[18px]" />
          </span>
          <div className="min-w-0 flex-1">
            <p
              className="text-[15px] font-normal"
              style={{ color: 'var(--ff-text)' }}
            >
              How to order guide
            </p>
            <p
              className="text-[13px] truncate"
              style={{ color: 'var(--ff-text-secondary)' }}
            >
              View the step-by-step campus guide again
            </p>
          </div>
          <ChevronRight
            className="w-5 h-5 shrink-0"
            style={{ color: 'var(--ff-text-muted)' }}
          />
        </button>
      </div>

      {/* Account */}
      <p
        className="text-[12px] font-medium tracking-[0.12em] uppercase mb-2.5"
        style={{ color: 'var(--ff-accent)' }}
      >
        ACCOUNT
      </p>
      <div
        className="rounded-3xl p-4 border"
        style={{
          backgroundColor: 'var(--ff-surface)',
          borderColor: 'var(--ff-border)',
        }}
      >
        <button
          type="button"
          onClick={onEditDetails}
          className="w-full flex items-center gap-3.5 text-left"
        >
          <span
            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
            style={{
              backgroundColor: 'var(--ff-surface-elevated)',
              color: 'var(--ff-text)',
            }}
          >
            <Pencil className="w-[18px] h-[18px]" />
          </span>
          <div className="min-w-0 flex-1">
            <p
              className="text-[15px] font-normal"
              style={{ color: 'var(--ff-text)' }}
            >
              Personal details
            </p>
            <p
              className="text-[13px] truncate"
              style={{ color: 'var(--ff-text-secondary)' }}
            >
              {user.name} · {user.email}
            </p>
          </div>
          <ChevronRight
            className="w-5 h-5 shrink-0"
            style={{ color: 'var(--ff-text-muted)' }}
          />
        </button>
      </div>
    </div>
  );
}
