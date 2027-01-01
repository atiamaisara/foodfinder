import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Heart,
  MapPin,
  Search,
  Star,
} from 'lucide-react';
import { MenuItem, Restaurant } from '../types';
import { formatRMShort } from '../data/mockData';
import { PinBadge } from '../components/Icons';

export function HomeScreen({
  locationShortName,
  restaurants,
  popularDishes,
  onChangeLocation,
  onExplorePlaces,
  onOpenRestaurant,
  onOpenDish,
}: {
  locationShortName: string;
  restaurants: Restaurant[];
  popularDishes: MenuItem[];
  onChangeLocation: () => void;
  onExplorePlaces: () => void;
  onOpenRestaurant: (id: string) => void;
  onOpenDish: (item: MenuItem) => void;
}) {
  return (
    <div className="px-4 pt-1 pb-10">
      <button
        type="button"
        onClick={onChangeLocation}
        className="inline-flex items-center gap-2 text-[14px] mb-5 py-1 hover:opacity-80"
        style={{ color: 'var(--ff-text)' }}
      >
        <MapPin
          className="w-4 h-4 shrink-0"
          style={{ color: 'var(--ff-accent)' }}
        />
        <span>{locationShortName}</span>
      </button>

      {/* Hero banner */}
      <section
        className="rounded-[28px] p-5 mb-8 flex items-center gap-4 justify-between border"
        style={{
          backgroundColor: 'var(--ff-accent-soft)',
          borderColor: 'var(--ff-border)',
        }}
      >
        <div className="min-w-0 flex-1">
          <h1
            className="text-[28px] font-normal leading-[1.15] tracking-[-0.02em] mb-2.5"
            style={{ color: 'var(--ff-text)' }}
          >
            A good day
            <br />
            starts nearby.
          </h1>
          <p
            className="text-[13px] leading-[1.5] mb-5"
            style={{ color: 'var(--ff-text-secondary)' }}
          >
            Discover local favourites, from cosy cafés to your go-to street
            stalls.
          </p>
          <button
            type="button"
            onClick={onExplorePlaces}
            className="inline-flex items-center gap-2 h-12 px-5 rounded-2xl text-[14px] font-medium transition-opacity hover:opacity-95 active:scale-[0.98] whitespace-nowrap"
            style={{
              backgroundColor: 'var(--ff-accent)',
              color: 'var(--ff-accent-text)',
            }}
          >
            <span>Explore places</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div
          className="w-[136px] h-[168px] rounded-[22px] overflow-hidden shrink-0 flex items-center justify-center"
          style={{ backgroundColor: 'var(--ff-cream)' }}
        >
          <img
            src="/images/stall-sketch.jpg"
            alt="Local stall sketch"
            className="w-full h-full object-contain p-1.5"
          />
        </div>
      </section>

      {/* Local favourites */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-3.5">
          <h2
            className="text-[20px] font-normal"
            style={{ color: 'var(--ff-text)' }}
          >
            Local favourites
          </h2>
          <button
            type="button"
            onClick={onExplorePlaces}
            className="text-[14px] hover:underline"
            style={{ color: 'var(--ff-accent)' }}
          >
            See all
          </button>
        </div>

        <div className="flex gap-3.5 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1">
          {restaurants.map((rest) => (
            <button
              key={rest.id}
              type="button"
              onClick={() => onOpenRestaurant(rest.id)}
              className="w-[216px] shrink-0 rounded-2xl overflow-hidden border text-left transition-transform active:scale-[0.98]"
              style={{
                backgroundColor: 'var(--ff-surface)',
                borderColor: 'var(--ff-border)',
              }}
            >
              <div className="relative h-[132px] w-full overflow-hidden">
                <img
                  src={rest.image}
                  alt={rest.name}
                  className="w-full h-full object-cover"
                />
                <span
                  className="absolute top-2.5 left-2.5 px-3 py-1 rounded-full text-[12px] font-medium"
                  style={{
                    backgroundColor: rest.isOpen
                      ? 'var(--ff-open-bg)'
                      : 'var(--ff-closed-bg)',
                    color: rest.isOpen
                      ? 'var(--ff-open-text)'
                      : 'var(--ff-closed-text)',
                  }}
                >
                  {rest.homeStatusLabel}
                </span>
              </div>
              <div className="p-3.5">
                <p
                  className="text-[16px] font-normal truncate mb-1"
                  style={{ color: 'var(--ff-text)' }}
                >
                  {rest.name}
                </p>
                <div
                  className="flex items-center gap-1.5 text-[13px] mb-1 tabular-nums"
                  style={{ color: 'var(--ff-text-secondary)' }}
                >
                  <Star
                    className="w-3.5 h-3.5 shrink-0"
                    style={{
                      color: 'var(--ff-star)',
                      fill: 'var(--ff-star)',
                    }}
                  />
                  <span style={{ color: 'var(--ff-text)' }}>
                    {rest.rating.toFixed(1)}
                  </span>
                  <span>· {rest.priceRange}</span>
                </div>
                <p
                  className="text-[13px] truncate tabular-nums"
                  style={{ color: 'var(--ff-text-secondary)' }}
                >
                  {rest.category} · {rest.distanceKm.toFixed(1)} km away
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Near you */}
      <section className="mb-8">
        <div className="flex items-start justify-between mb-3.5">
          <div>
            <h2
              className="text-[20px] font-normal leading-tight"
              style={{ color: 'var(--ff-text)' }}
            >
              Near you
            </h2>
            <p
              className="text-[13px] mt-0.5"
              style={{ color: 'var(--ff-text-secondary)' }}
            >
              Popular dishes around {locationShortName}
            </p>
          </div>
          <button
            type="button"
            onClick={onExplorePlaces}
            className="text-[14px] hover:underline mt-1"
            style={{ color: 'var(--ff-accent)' }}
          >
            See all
          </button>
        </div>

        <div className="flex flex-col gap-3.5">
          {popularDishes.map((dish) => (
            <div
              key={dish.id}
              className="rounded-2xl p-3.5 border flex items-center gap-3.5"
              style={{
                backgroundColor: 'var(--ff-surface)',
                borderColor: 'var(--ff-border)',
              }}
            >
              <button
                type="button"
                onClick={() => onOpenDish(dish)}
                className="w-[82px] h-[82px] rounded-xl overflow-hidden shrink-0"
              >
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover"
                />
              </button>
              <div className="min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => onOpenDish(dish)}
                  className="text-left w-full"
                >
                  <p
                    className="text-[16px] font-normal leading-snug truncate"
                    style={{ color: 'var(--ff-text)' }}
                  >
                    {dish.name}
                  </p>
                  <p
                    className="text-[13px] truncate mt-0.5"
                    style={{ color: 'var(--ff-text-secondary)' }}
                  >
                    {dish.description}
                  </p>
                  <p
                    className="flex items-center gap-1 text-[12px] mt-1 tabular-nums"
                    style={{ color: 'var(--ff-text-muted)' }}
                  >
                    <MapPin
                      className="w-3 h-3 shrink-0"
                      style={{ color: 'var(--ff-accent)' }}
                    />
                    <span className="truncate">
                      {dish.restaurantName} · {dish.distanceKm.toFixed(1)} km
                    </span>
                  </p>
                </button>
                <div className="flex items-center justify-between mt-2.5">
                  <span
                    className="text-[15px] font-medium tabular-nums"
                    style={{ color: 'var(--ff-accent)' }}
                  >
                    {formatRMShort(dish.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenDish(dish)}
                    className="h-9 px-4 rounded-full text-[13px] font-medium transition-opacity hover:opacity-90 active:scale-95"
                    style={{
                      backgroundColor: 'var(--ff-accent-brown)',
                      color: '#f5efe6',
                    }}
                  >
                    + Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom location promo */}
      <button
        type="button"
        onClick={onChangeLocation}
        className="w-full rounded-2xl p-4 border flex items-center gap-3.5 text-left transition-colors hover:opacity-95"
        style={{
          backgroundColor: 'var(--ff-surface)',
          borderColor: 'var(--ff-border)',
        }}
      >
        <PinBadge />
        <div className="min-w-0">
          <p
            className="text-[15px] font-normal leading-snug"
            style={{ color: 'var(--ff-text)' }}
          >
            A little closer to your next bite.
          </p>
          <p
            className="text-[13px] mt-0.5"
            style={{ color: 'var(--ff-text-secondary)' }}
          >
            Explore places around {locationShortName}.
          </p>
          <p
            className="inline-flex items-center gap-1 text-[13px] mt-1.5"
            style={{ color: 'var(--ff-accent)' }}
          >
            <span>Explore location</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </p>
        </div>
      </button>
    </div>
  );
}

export function RestaurantsScreen({
  locationShortName,
  restaurants,
  allMenuItems,
  savedIds,
  onToggleSave,
  onOpenRestaurant,
}: {
  locationShortName: string;
  restaurants: Restaurant[];
  allMenuItems: MenuItem[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onOpenRestaurant: (id: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Café', 'Malaysian', 'Noodles', 'Local favourites'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return restaurants.filter((rest) => {
      const catMatch =
        activeCategory === 'All' || rest.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      if (
        rest.name.toLowerCase().includes(q) ||
        rest.category.toLowerCase().includes(q)
      ) {
        return true;
      }
      return allMenuItems.some(
        (m) =>
          m.restaurantId === rest.id &&
          (m.name.toLowerCase().includes(q) ||
            m.description.toLowerCase().includes(q))
      );
    });
  }, [restaurants, allMenuItems, query, activeCategory]);

  return (
    <div className="px-4 pt-1 pb-10">
      <p
        className="text-[13px] mb-3"
        style={{ color: 'var(--ff-accent)' }}
      >
        01 Discover &nbsp;/&nbsp; 02 Choose &nbsp;/&nbsp; 03 Menu
      </p>

      <h1
        className="text-[32px] font-normal leading-tight tracking-[-0.02em] mb-1"
        style={{ color: 'var(--ff-text)' }}
      >
        Restaurants and stalls
      </h1>
      <p
        className="text-[14px] mb-5 tabular-nums"
        style={{ color: 'var(--ff-text-secondary)' }}
      >
        Around {locationShortName} · {filtered.length} places
      </p>

      <div className="relative mb-4">
        <Search
          className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
          style={{ color: 'var(--ff-text-muted)' }}
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search restaurant or dish"
          className="w-full h-14 rounded-2xl pl-12 pr-4 text-[15px] border outline-none focus:border-[var(--ff-accent)]"
          style={{
            backgroundColor: 'var(--ff-surface)',
            borderColor: 'var(--ff-border)',
            color: 'var(--ff-text)',
          }}
        />
      </div>

      {/* Filter pills */}
      <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1 mb-5 -mx-4 px-4">
        {categories.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className="h-11 px-5 rounded-xl text-[14px] font-medium whitespace-nowrap shrink-0 border transition-colors"
              style={{
                backgroundColor: active
                  ? 'var(--ff-accent)'
                  : 'var(--ff-surface)',
                borderColor: active
                  ? 'var(--ff-accent)'
                  : 'var(--ff-border)',
                color: active
                  ? 'var(--ff-accent-text)'
                  : 'var(--ff-text)',
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-5">
        {filtered.map((rest) => {
          const saved = savedIds.includes(rest.id);
          return (
            <div
              key={rest.id}
              className="rounded-[24px] overflow-hidden border"
              style={{
                backgroundColor: 'var(--ff-surface)',
                borderColor: 'var(--ff-border)',
              }}
            >
              <div className="relative">
                <button
                  type="button"
                  onClick={() => onOpenRestaurant(rest.id)}
                  className="block w-full aspect-[16/9.5] overflow-hidden"
                >
                  <img
                    src={rest.image}
                    alt={rest.name}
                    className="w-full h-full object-cover"
                  />
                </button>
                <span
                  className="absolute top-3 left-3 px-3.5 py-1.5 rounded-full text-[13px] font-medium pointer-events-none"
                  style={{
                    backgroundColor: rest.isOpen
                      ? 'var(--ff-open-bg)'
                      : 'var(--ff-closed-bg)',
                    color: rest.isOpen
                      ? 'var(--ff-open-text)'
                      : 'var(--ff-closed-text)',
                  }}
                >
                  {rest.statusLabel}
                </span>
                <button
                  type="button"
                  onClick={() => onToggleSave(rest.id)}
                  aria-label={saved ? `Unsave ${rest.name}` : `Save ${rest.name}`}
                  className="absolute top-3 right-3 w-11 h-11 rounded-full flex items-center justify-center bg-black/55 backdrop-blur-sm transition-transform active:scale-90"
                >
                  <Heart
                    className="w-5 h-5"
                    style={{
                      color: saved ? 'var(--ff-accent)' : '#ffffff',
                      fill: saved ? 'var(--ff-accent)' : 'transparent',
                    }}
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onOpenRestaurant(rest.id)}
                className="w-full p-4 text-left"
              >
                <h2
                  className="text-[20px] font-normal mb-0.5"
                  style={{ color: 'var(--ff-text)' }}
                >
                  {rest.name}
                </h2>
                <p
                  className="text-[14px] mb-2.5"
                  style={{ color: 'var(--ff-text-secondary)' }}
                >
                  {rest.category} · {rest.type}
                </p>
                <div className="flex items-center justify-between gap-2 text-[14px] tabular-nums">
                  <span
                    className="inline-flex items-center gap-1.5"
                    style={{ color: 'var(--ff-text)' }}
                  >
                    <Star
                      className="w-4 h-4 shrink-0"
                      style={{
                        color: 'var(--ff-star)',
                        fill: 'var(--ff-star)',
                      }}
                    />
                    <span>{rest.rating.toFixed(1)}</span>
                    <span style={{ color: 'var(--ff-text-secondary)' }}>
                      ({rest.reviewCount})
                    </span>
                  </span>
                  <span style={{ color: 'var(--ff-text-secondary)' }}>
                    {rest.priceRange} / person
                  </span>
                </div>
                <p
                  className="inline-flex items-center gap-1.5 text-[14px] mt-1.5 tabular-nums"
                  style={{ color: 'var(--ff-text-secondary)' }}
                >
                  <MapPin
                    className="w-4 h-4 shrink-0"
                    style={{ color: 'var(--ff-accent)' }}
                  />
                  <span>{rest.distanceKm.toFixed(1)} km away</span>
                </p>
              </button>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div
            className="rounded-2xl p-8 text-center border"
            style={{
              backgroundColor: 'var(--ff-surface)',
              borderColor: 'var(--ff-border)',
            }}
          >
            <p
              className="text-[15px] mb-2"
              style={{ color: 'var(--ff-text)' }}
            >
              No restaurants found
            </p>
            <p
              className="text-[13px]"
              style={{ color: 'var(--ff-text-secondary)' }}
            >
              Try a different keyword or switch back to All.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function RestaurantDetailScreen({
  restaurant,
  items,
  onOpenDish,
  onViewCart,
}: {
  restaurant: Restaurant;
  items: MenuItem[];
  onOpenDish: (item: MenuItem) => void;
  onViewCart: () => void;
}) {
  const [search, setSearch] = useState('');
  const [selectedTab, setSelectedTab] = useState(
    restaurant.menuCategories[0] ?? 'Popular'
  );

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCat =
        selectedTab === 'Popular'
          ? Boolean(item.isPopular) || true
          : item.category === selectedTab;
      if (!matchesCat && selectedTab !== 'Popular') return false;
      if (selectedTab === 'Popular' && !q) {
        return item.isPopular ?? true;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [items, search, selectedTab]);

  return (
    <div className="px-4 pt-1 pb-10">
      <p
        className="text-[13px] mb-3.5"
        style={{ color: 'var(--ff-accent)' }}
      >
        01 Discover &nbsp;/&nbsp; 02 Choose &nbsp;/&nbsp; 03 Menu
      </p>

      <div className="relative rounded-[24px] overflow-hidden aspect-[16/9.5] mb-5">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <span
          className="absolute top-3.5 left-3.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium"
          style={{
            backgroundColor: restaurant.isOpen
              ? 'var(--ff-open-bg)'
              : 'var(--ff-closed-bg)',
            color: restaurant.isOpen
              ? 'var(--ff-open-text)'
              : 'var(--ff-closed-text)',
          }}
        >
          {restaurant.statusLabel}
        </span>
      </div>

      <h1
        className="text-[32px] font-normal leading-tight tracking-[-0.02em] mb-1"
        style={{ color: 'var(--ff-text)' }}
      >
        {restaurant.name}
      </h1>
      <p
        className="text-[15px] mb-3"
        style={{ color: 'var(--ff-text-secondary)' }}
      >
        {restaurant.category} · {restaurant.type}
      </p>

      <div className="flex items-center justify-between text-[14px] mb-1.5 tabular-nums">
        <span
          className="inline-flex items-center gap-1.5"
          style={{ color: 'var(--ff-text)' }}
        >
          <Star
            className="w-4 h-4 shrink-0"
            style={{ color: 'var(--ff-star)', fill: 'var(--ff-star)' }}
          />
          <span>
            {restaurant.rating.toFixed(1)} ({restaurant.reviewCount} reviews)
          </span>
        </span>
        <span style={{ color: 'var(--ff-text-secondary)' }}>
          {restaurant.priceRange} / person
        </span>
      </div>

      <p
        className="inline-flex items-center gap-1.5 text-[14px] mb-7 tabular-nums"
        style={{ color: 'var(--ff-text-secondary)' }}
      >
        <MapPin
          className="w-4 h-4 shrink-0"
          style={{ color: 'var(--ff-accent)' }}
        />
        <span>{restaurant.distanceKm.toFixed(1)} km away</span>
      </p>

      <div className="flex items-center justify-between mb-4">
        <h2
          className="text-[22px] font-normal"
          style={{ color: 'var(--ff-text)' }}
        >
          Sample menu
        </h2>
        <button
          type="button"
          onClick={onViewCart}
          className="px-5 h-10 rounded-full text-[13px] font-medium border transition-colors hover:opacity-90"
          style={{
            borderColor: 'var(--ff-accent)',
            color: 'var(--ff-accent)',
          }}
        >
          View cart
        </button>
      </div>

      <div className="relative mb-4">
        <Search
          className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
          style={{ color: 'var(--ff-text-muted)' }}
        />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search menu"
          className="w-full h-14 rounded-2xl pl-12 pr-4 text-[15px] border outline-none focus:border-[var(--ff-accent)]"
          style={{
            backgroundColor: 'var(--ff-surface)',
            borderColor: 'var(--ff-border)',
            color: 'var(--ff-text)',
          }}
        />
      </div>

      {/* Category tabs */}
      <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1 mb-5 -mx-4 px-4">
        {restaurant.menuCategories.map((tab) => {
          const active = selectedTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setSelectedTab(tab)}
              className="h-12 px-5 rounded-xl text-[14px] font-medium whitespace-nowrap shrink-0 border transition-colors"
              style={{
                backgroundColor: active
                  ? 'var(--ff-tab-active-bg)'
                  : 'var(--ff-surface)',
                borderColor: active
                  ? 'var(--ff-tab-active-bg)'
                  : 'var(--ff-border)',
                color: active
                  ? 'var(--ff-tab-active-text)'
                  : 'var(--ff-text)',
              }}
            >
              {tab}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-3.5">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl p-4 border flex items-center gap-4 justify-between"
            style={{
              backgroundColor: 'var(--ff-surface)',
              borderColor: 'var(--ff-border)',
            }}
          >
            <div className="min-w-0 flex-1 flex flex-col justify-between self-stretch">
              <div>
                <h3
                  className="text-[17px] font-normal leading-snug"
                  style={{ color: 'var(--ff-text)' }}
                >
                  {item.name}
                </h3>
                <p
                  className="text-[13px] leading-snug mt-1"
                  style={{ color: 'var(--ff-text-secondary)' }}
                >
                  {item.description}
                </p>
              </div>
              <div className="flex items-center justify-between mt-4">
                <span
                  className="text-[15px] font-medium tabular-nums"
                  style={{ color: 'var(--ff-accent)' }}
                >
                  {formatRMShort(item.price)}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenDish(item)}
                  className="h-9 px-4 rounded-full text-[13px] font-medium transition-opacity hover:opacity-90 active:scale-95"
                  style={{
                    backgroundColor: 'var(--ff-accent-brown)',
                    color: '#f5efe6',
                  }}
                >
                  + Add
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenDish(item)}
              className="w-[100px] h-[100px] rounded-2xl overflow-hidden shrink-0"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </button>
          </div>
        ))}
        {filteredItems.length === 0 && (
          <p
            className="text-[14px] py-8 text-center"
            style={{ color: 'var(--ff-text-muted)' }}
          >
            No dishes match &ldquo;{search}&rdquo;.
          </p>
        )}
      </div>
    </div>
  );
}
