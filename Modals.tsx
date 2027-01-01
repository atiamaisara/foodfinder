import { useState, useEffect, FormEvent } from 'react';
import { Minus, Plus, Send, Utensils, X } from 'lucide-react';
import {
  ChatMessage,
  MenuItem,
  OrderRecord,
  Restaurant,
} from '../types';
import { formatRMShort, RIDER_TAGS } from '../data/mockData';
import { InteractiveStarRating, ScooterIcon } from './Icons';

export function HowItWorksModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;

  const steps = [
    {
      num: 1,
      title: 'Set your location',
      desc: 'Choose your spot around UUM, Sintok, or nearby areas like Varsity Mall and Changlun.',
    },
    {
      num: 2,
      title: 'Discover places',
      desc: 'Tap Explore places or browse Local favourites to view cafés, restaurants, and stalls.',
    },
    {
      num: 3,
      title: 'Explore the menu',
      desc: 'Search dishes or filter by category. Tap + Add on any dish to choose your quantity.',
    },
    {
      num: 4,
      title: 'Review cart & pay',
      desc: 'Open the bag icon anytime, edit items, and pay by Card, E-wallet, or Cash on delivery.',
    },
    {
      num: 5,
      title: 'Track delivery',
      desc: 'Follow your order live from Preparing to On the way to Arrived.',
    },
    {
      num: 6,
      title: 'Write a review',
      desc: 'Once delivered, rate both the food and your delivery rider to help other students.',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="How it works"
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div
        className="relative z-10 w-full max-w-[420px] max-h-[90vh] overflow-y-auto rounded-[28px] p-6 border shadow-2xl no-scrollbar"
        style={{
          backgroundColor: 'var(--ff-surface)',
          borderColor: 'var(--ff-border)',
        }}
      >
        <p
          className="text-[11px] font-medium tracking-[0.12em] uppercase mb-1.5"
          style={{ color: 'var(--ff-accent)' }}
        >
          WELCOME TO FOODFINDER
        </p>
        <h2
          className="text-[28px] font-medium leading-tight mb-1.5"
          style={{ color: 'var(--ff-text)' }}
        >
          How it works
        </h2>
        <p
          className="text-[14px] leading-relaxed mb-5"
          style={{ color: 'var(--ff-text-secondary)' }}
        >
          Everything you need to order around campus in 6 quick steps.
        </p>

        <ol className="flex flex-col gap-4 mb-6">
          {steps.map((step) => (
            <li key={step.num} className="flex items-start gap-3.5">
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center text-[13px] font-semibold shrink-0 mt-0.5 tabular-nums"
                style={{
                  backgroundColor: 'var(--ff-accent)',
                  color: 'var(--ff-accent-text)',
                }}
              >
                {step.num}
              </span>
              <div className="min-w-0">
                <p
                  className="text-[15px] font-medium leading-snug"
                  style={{ color: 'var(--ff-text)' }}
                >
                  {step.title}
                </p>
                <p
                  className="text-[13px] leading-relaxed mt-0.5"
                  style={{ color: 'var(--ff-text-secondary)' }}
                >
                  {step.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div
          className="rounded-2xl px-4 py-3.5 mb-5 text-[13px] leading-relaxed"
          style={{
            backgroundColor: 'var(--ff-accent-brown)',
            color: '#f5e7dd',
          }}
        >
          Tip: Use Back to Home or the menu icon anytime to jump between pages.
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full h-14 rounded-2xl text-[15px] font-semibold transition-colors hover:opacity-95 active:scale-[0.99]"
          style={{
            backgroundColor: 'var(--ff-accent)',
            color: 'var(--ff-accent-text)',
          }}
        >
          Got it, let&apos;s eat!
        </button>
      </div>
    </div>
  );
}

export function MenuItemModal({
  item,
  onClose,
  onConfirm,
}: {
  item: MenuItem | null;
  onClose: () => void;
  onConfirm: (item: MenuItem, quantity: number) => void;
}) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [item?.id]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={item.name}
    >
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div
        className="relative z-10 w-full max-w-[420px] rounded-[28px] p-5 border shadow-2xl"
        style={{
          backgroundColor: 'var(--ff-surface)',
          borderColor: 'var(--ff-border)',
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <h3
            className="text-[16px] font-medium"
            style={{ color: 'var(--ff-text)' }}
          >
            Menu Item
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-full text-[13px] font-medium transition-opacity hover:opacity-85"
            style={{
              backgroundColor: 'var(--ff-surface-elevated)',
              color: 'var(--ff-text)',
            }}
          >
            Cancel
          </button>
        </div>

        <div className="rounded-2xl overflow-hidden aspect-[16/10] mb-5">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        </div>

        <p
          className="text-[13px] font-medium mb-1"
          style={{ color: 'var(--ff-accent)' }}
        >
          {item.restaurantName}
        </p>
        <h4
          className="text-[24px] font-medium leading-tight mb-1"
          style={{ color: 'var(--ff-text)' }}
        >
          {item.name}
        </h4>
        <p
          className="text-[14px] mb-2"
          style={{ color: 'var(--ff-text-secondary)' }}
        >
          {item.description}
        </p>
        <p
          className="text-[14px] font-medium mb-6 tabular-nums"
          style={{ color: 'var(--ff-text)' }}
        >
          {formatRMShort(item.price)} each
        </p>

        <div className="flex items-center justify-between mb-6">
          <span
            className="text-[15px]"
            style={{ color: 'var(--ff-text)' }}
          >
            Quantity
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="w-11 h-11 rounded-xl flex items-center justify-center transition-colors"
              style={{
                backgroundColor: 'var(--ff-surface-elevated)',
                color: 'var(--ff-text)',
              }}
            >
              <Minus className="w-4 h-4" />
            </button>
            <span
              className="text-[16px] font-medium w-6 text-center tabular-nums"
              style={{ color: 'var(--ff-text)' }}
            >
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
              className="w-11 h-11 rounded-xl flex items-center justify-center transition-colors"
              style={{
                backgroundColor: 'var(--ff-accent-brown)',
                color: '#f5efe6',
              }}
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onConfirm(item, quantity)}
          className="w-full h-14 rounded-2xl text-[15px] font-semibold transition-colors hover:opacity-95 active:scale-[0.99] tabular-nums"
          style={{
            backgroundColor: 'var(--ff-accent)',
            color: 'var(--ff-accent-text)',
          }}
        >
          Add to cart · {formatRMShort(item.price * quantity)}
        </button>
      </div>
    </div>
  );
}

export function ArrivedModal({
  order,
  open,
  onWriteReview,
  onOrderHistory,
  onHome,
  onClose,
}: {
  order: OrderRecord | null;
  open: boolean;
  onWriteReview: () => void;
  onOrderHistory: () => void;
  onHome: () => void;
  onClose: () => void;
}) {
  if (!open || !order) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Your order has arrived"
    >
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div
        className="relative z-10 w-full max-w-[420px] rounded-[28px] p-6 border shadow-2xl"
        style={{
          backgroundColor: 'var(--ff-surface)',
          borderColor: 'var(--ff-border)',
        }}
      >
        <h3
          className="text-[22px] font-medium mb-2.5"
          style={{ color: 'var(--ff-text)' }}
        >
          Your order has arrived!
        </h3>
        <p
          className="text-[14px] leading-relaxed mb-6"
          style={{ color: 'var(--ff-text-secondary)' }}
        >
          Order #{order.id} from {order.restaurantName} was delivered by{' '}
          {order.riderName} to {order.locationName}. Enjoy your meal!
        </p>

        <button
          type="button"
          onClick={onWriteReview}
          className="w-full h-13 rounded-2xl text-[15px] font-semibold mb-3 transition-opacity hover:opacity-95"
          style={{
            backgroundColor: 'var(--ff-accent)',
            color: 'var(--ff-accent-text)',
          }}
        >
          Write a review
        </button>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onOrderHistory}
            className="h-12 rounded-2xl text-[14px] font-medium border transition-colors"
            style={{
              backgroundColor: 'var(--ff-surface-alt)',
              borderColor: 'var(--ff-border)',
              color: 'var(--ff-text)',
            }}
          >
            Order History
          </button>
          <button
            type="button"
            onClick={onHome}
            className="h-12 rounded-2xl text-[14px] font-medium border transition-colors"
            style={{
              backgroundColor: 'var(--ff-surface-alt)',
              borderColor: 'var(--ff-border)',
              color: 'var(--ff-text)',
            }}
          >
            Home
          </button>
        </div>
      </div>
    </div>
  );
}

export function WriteReviewModal({
  open,
  order,
  restaurants,
  locationShortName,
  onClose,
  onSubmit,
}: {
  open: boolean;
  order: OrderRecord | null;
  restaurants: Restaurant[];
  locationShortName: string;
  onClose: () => void;
  onSubmit: (payload: {
    restaurantId: string;
    restaurantName: string;
    restaurantImage: string;
    rating: number;
    headline: string;
    body: string;
    riderName: string;
    riderRating: number;
    riderTags: string[];
    riderFeedback: string;
    orderId?: string;
  }) => void;
}) {
  const defaultRestaurant =
    restaurants.find((r) => r.id === order?.restaurantId) ?? restaurants[0];

  const [restaurantId, setRestaurantId] = useState(defaultRestaurant.id);
  const [foodRating, setFoodRating] = useState(5);
  const [headline, setHeadline] = useState('');
  const [body, setBody] = useState('');
  const [riderRating, setRiderRating] = useState(5);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [riderFeedback, setRiderFeedback] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setRestaurantId(
        (restaurants.find((r) => r.id === order?.restaurantId) ?? restaurants[0])
          .id
      );
      setFoodRating(5);
      setHeadline('');
      setBody('');
      setRiderRating(5);
      setSelectedTags([]);
      setRiderFeedback('');
      setError('');
    }
  }, [open, order, restaurants]);

  if (!open) return null;

  const selectedRestaurant =
    restaurants.find((r) => r.id === restaurantId) ?? restaurants[0];
  const riderName = order?.riderName ?? 'Amirul H.';
  const deliveryPlace = order?.locationName ?? locationShortName;

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!headline.trim() || !body.trim()) {
      setError('Please add a headline and food review before submitting.');
      return;
    }
    onSubmit({
      restaurantId: selectedRestaurant.id,
      restaurantName: selectedRestaurant.name,
      restaurantImage: selectedRestaurant.image,
      rating: foodRating,
      headline: headline.trim(),
      body: body.trim(),
      riderName,
      riderRating,
      riderTags: selectedTags,
      riderFeedback: riderFeedback.trim(),
      orderId: order?.id,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Write a review"
    >
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-[420px] max-h-[90vh] overflow-y-auto rounded-[28px] p-5 border shadow-2xl no-scrollbar"
        style={{
          backgroundColor: 'var(--ff-surface)',
          borderColor: 'var(--ff-border)',
        }}
      >
        <h3
          className="text-[22px] font-medium leading-tight"
          style={{ color: 'var(--ff-text)' }}
        >
          Write a review
        </h3>
        <p
          className="text-[13px] mt-1 mb-5"
          style={{ color: 'var(--ff-text-secondary)' }}
        >
          {order
            ? `Order #${order.id} · Rate your food & delivery rider`
            : 'Rate your food & delivery rider'}
        </p>

        {/* Food & restaurant card */}
        <div
          className="rounded-2xl p-4 border mb-4"
          style={{
            backgroundColor: 'var(--ff-bg)',
            borderColor: 'var(--ff-border)',
          }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span
              className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'var(--ff-accent-brown)' }}
            >
              <Utensils
                className="w-4 h-4"
                style={{ color: 'var(--ff-accent)' }}
              />
            </span>
            <div className="min-w-0 flex-1">
              <p
                className="text-[14px] font-medium leading-tight"
                style={{ color: 'var(--ff-text)' }}
              >
                Food &amp; restaurant
              </p>
              {order ? (
                <p
                  className="text-[13px] mt-0.5 truncate"
                  style={{ color: 'var(--ff-text-secondary)' }}
                >
                  {selectedRestaurant.name}
                </p>
              ) : (
                <select
                  value={restaurantId}
                  onChange={(e) => setRestaurantId(e.target.value)}
                  className="mt-1 text-[13px] bg-transparent outline-none"
                  style={{ color: 'var(--ff-accent)' }}
                >
                  {restaurants.map((r) => (
                    <option
                      key={r.id}
                      value={r.id}
                      style={{ backgroundColor: '#211a14', color: '#f5efe6' }}
                    >
                      {r.name}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>

          <div className="mb-4">
            <InteractiveStarRating
              value={foodRating}
              onChange={setFoodRating}
              label="Food rating"
            />
          </div>

          <input
            type="text"
            placeholder="Headline"
            value={headline}
            onChange={(e) => {
              setHeadline(e.target.value);
              setError('');
            }}
            className="w-full h-12 rounded-xl px-4 text-[14px] border mb-3 outline-none focus:border-[var(--ff-accent)]"
            style={{
              backgroundColor: 'var(--ff-surface)',
              borderColor: 'var(--ff-border)',
              color: 'var(--ff-text)',
            }}
          />

          <textarea
            placeholder="Food review"
            value={body}
            onChange={(e) => {
              setBody(e.target.value);
              setError('');
            }}
            rows={3}
            className="w-full rounded-xl px-4 py-3 text-[14px] border outline-none resize-none focus:border-[var(--ff-accent)]"
            style={{
              backgroundColor: 'var(--ff-surface)',
              borderColor: 'var(--ff-border)',
              color: 'var(--ff-text)',
            }}
          />
        </div>

        {/* Delivery rider card */}
        <div
          className="rounded-2xl p-4 border mb-4"
          style={{
            backgroundColor: 'var(--ff-surface-warm)',
            borderColor: 'var(--ff-border-warm)',
          }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span
              className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'var(--ff-bg)' }}
            >
              <span style={{ color: 'var(--ff-accent)' }}>
                <ScooterIcon className="w-5 h-5" />
              </span>
            </span>
            <div className="min-w-0">
              <p
                className="text-[14px] font-medium leading-tight"
                style={{ color: 'var(--ff-text)' }}
              >
                Delivery rider
              </p>
              <p
                className="text-[13px] mt-0.5 truncate"
                style={{ color: 'var(--ff-text-secondary)' }}
              >
                {riderName} · Delivered to {deliveryPlace}
              </p>
            </div>
          </div>

          <div className="mb-4">
            <InteractiveStarRating
              value={riderRating}
              onChange={setRiderRating}
              label="Rider rating"
            />
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            {RIDER_TAGS.map((tag) => {
              const selected = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className="px-3.5 py-2 rounded-xl text-[13px] font-medium border transition-colors"
                  style={{
                    backgroundColor: selected
                      ? 'var(--ff-accent)'
                      : 'var(--ff-surface)',
                    borderColor: selected
                      ? 'var(--ff-accent)'
                      : 'var(--ff-border-warm)',
                    color: selected
                      ? 'var(--ff-accent-text)'
                      : 'var(--ff-text)',
                  }}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          <textarea
            placeholder="Rider feedback (optional)"
            value={riderFeedback}
            onChange={(e) => setRiderFeedback(e.target.value)}
            rows={2}
            className="w-full rounded-xl px-4 py-3 text-[14px] border outline-none resize-none focus:border-[var(--ff-accent)]"
            style={{
              backgroundColor: 'var(--ff-surface)',
              borderColor: 'var(--ff-border-warm)',
              color: 'var(--ff-text)',
            }}
          />
        </div>

        {error && (
          <p className="text-[13px] mb-3" style={{ color: 'var(--ff-accent)' }}>
            {error}
          </p>
        )}

        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="flex-1 h-12 rounded-2xl text-[14px] font-semibold transition-opacity hover:opacity-95"
            style={{
              backgroundColor: 'var(--ff-accent)',
              color: 'var(--ff-accent-text)',
            }}
          >
            Submit review
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-6 h-12 rounded-2xl text-[14px] font-medium border transition-colors"
            style={{
              backgroundColor: 'transparent',
              borderColor: 'var(--ff-border)',
              color: 'var(--ff-text)',
            }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export function RiderChatModal({
  open,
  riderName,
  orderId,
  messages,
  onClose,
  onSendMessage,
}: {
  open: boolean;
  riderName: string;
  orderId: string;
  messages: ChatMessage[];
  onClose: () => void;
  onSendMessage: (text: string) => void;
}) {
  const [draft, setDraft] = useState('');

  if (!open) return null;

  const quickReplies = [
    'Please leave at lobby',
    'I am on my way down',
    'Call when arrived',
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    onSendMessage(draft.trim());
    setDraft('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Chat with ${riderName}`}
    >
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div
        className="relative z-10 w-full max-w-[420px] rounded-[28px] border shadow-2xl overflow-hidden flex flex-col max-h-[82vh]"
        style={{
          backgroundColor: 'var(--ff-surface)',
          borderColor: 'var(--ff-border)',
        }}
      >
        <div
          className="flex items-center justify-between px-5 py-4 border-b"
          style={{ borderColor: 'var(--ff-border)' }}
        >
          <div className="flex items-center gap-3">
            <span
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{
                backgroundColor: 'var(--ff-accent-brown)',
                color: 'var(--ff-accent)',
              }}
            >
              <ScooterIcon className="w-5 h-5" />
            </span>
            <div>
              <p
                className="text-[15px] font-medium leading-tight"
                style={{ color: 'var(--ff-text)' }}
              >
                {riderName}
              </p>
              <p
                className="text-[12px]"
                style={{ color: 'var(--ff-text-secondary)' }}
              >
                Order #{orderId} · Your delivery rider
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat"
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{
              backgroundColor: 'var(--ff-surface-elevated)',
              color: 'var(--ff-text)',
            }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2.5 min-h-[220px]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.sender === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className="max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[14px] leading-snug"
                style={{
                  backgroundColor:
                    msg.sender === 'user'
                      ? 'var(--ff-accent)'
                      : 'var(--ff-surface-elevated)',
                  color:
                    msg.sender === 'user'
                      ? 'var(--ff-accent-text)'
                      : 'var(--ff-text)',
                }}
              >
                {msg.text}
              </div>
              <span
                className="text-[11px] mt-1 px-1"
                style={{ color: 'var(--ff-text-muted)' }}
              >
                {msg.time}
              </span>
            </div>
          ))}
        </div>

        <div className="px-4 pb-2 flex gap-2 overflow-x-auto no-scrollbar">
          {quickReplies.map((reply) => (
            <button
              key={reply}
              type="button"
              onClick={() => onSendMessage(reply)}
              className="px-3 py-1.5 rounded-full text-[12px] border whitespace-nowrap shrink-0"
              style={{
                backgroundColor: 'var(--ff-bg)',
                borderColor: 'var(--ff-border)',
                color: 'var(--ff-text-secondary)',
              }}
            >
              {reply}
            </button>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-3.5 border-t flex items-center gap-2"
          style={{ borderColor: 'var(--ff-border)' }}
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Message your rider..."
            className="flex-1 h-11 rounded-xl px-4 text-[14px] border outline-none focus:border-[var(--ff-accent)]"
            style={{
              backgroundColor: 'var(--ff-bg)',
              borderColor: 'var(--ff-border)',
              color: 'var(--ff-text)',
            }}
          />
          <button
            type="submit"
            aria-label="Send message"
            className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
            style={{
              backgroundColor: 'var(--ff-accent)',
              color: 'var(--ff-accent-text)',
            }}
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

export function EditProfileModal({
  open,
  name,
  email,
  onClose,
  onSave,
}: {
  open: boolean;
  name: string;
  email: string;
  onClose: () => void;
  onSave: (name: string, email: string) => void;
}) {
  const [nextName, setNextName] = useState(name);
  const [nextEmail, setNextEmail] = useState(email);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setNextName(name);
      setNextEmail(email);
      setError('');
    }
  }, [open, name, email]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!nextName.trim() || !nextEmail.trim() || !nextEmail.includes('@')) {
      setError('Please enter a valid name and email address.');
      return;
    }
    onSave(nextName.trim(), nextEmail.trim());
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Personal details"
    >
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-[400px] rounded-[28px] p-6 border shadow-2xl"
        style={{
          backgroundColor: 'var(--ff-surface)',
          borderColor: 'var(--ff-border)',
        }}
      >
        <h3
          className="text-[22px] font-medium mb-1"
          style={{ color: 'var(--ff-text)' }}
        >
          Personal details
        </h3>
        <p
          className="text-[13px] mb-5"
          style={{ color: 'var(--ff-text-secondary)' }}
        >
          Update your name and email address.
        </p>

        <label
          className="block text-[13px] font-medium mb-1.5"
          style={{ color: 'var(--ff-text)' }}
        >
          Full name
        </label>
        <input
          type="text"
          value={nextName}
          onChange={(e) => setNextName(e.target.value)}
          className="w-full h-12 rounded-xl px-4 text-[14px] border mb-4 outline-none focus:border-[var(--ff-accent)]"
          style={{
            backgroundColor: 'var(--ff-bg)',
            borderColor: 'var(--ff-border)',
            color: 'var(--ff-text)',
          }}
        />

        <label
          className="block text-[13px] font-medium mb-1.5"
          style={{ color: 'var(--ff-text)' }}
        >
          Email address
        </label>
        <input
          type="email"
          value={nextEmail}
          onChange={(e) => setNextEmail(e.target.value)}
          className="w-full h-12 rounded-xl px-4 text-[14px] border mb-4 outline-none focus:border-[var(--ff-accent)]"
          style={{
            backgroundColor: 'var(--ff-bg)',
            borderColor: 'var(--ff-border)',
            color: 'var(--ff-text)',
          }}
        />

        {error && (
          <p className="text-[13px] mb-3" style={{ color: 'var(--ff-accent)' }}>
            {error}
          </p>
        )}

        <div className="flex items-center gap-3 mt-2">
          <button
            type="submit"
            className="flex-1 h-12 rounded-2xl text-[14px] font-semibold"
            style={{
              backgroundColor: 'var(--ff-accent)',
              color: 'var(--ff-accent-text)',
            }}
          >
            Save changes
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-5 h-12 rounded-2xl text-[14px] font-medium border"
            style={{
              borderColor: 'var(--ff-border)',
              color: 'var(--ff-text)',
            }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
