import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  Banknote,
  Check,
  Clock,
  CreditCard,
  Home,
  MessageSquare,
  Minus,
  Pencil,
  Plus,
  RefreshCw,
  ShoppingBag,
  Trash2,
  Truck,
  Wallet,
} from 'lucide-react';
import { CartItem, OrderRecord, PaymentMethod } from '../types';
import { DELIVERY_FEE, formatRM } from '../data/mockData';
import { PinBadge, ScooterIcon } from '../components/Icons';

export function CartScreen({
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onExplorePlaces,
  onProceedToPayment,
}: {
  cart: CartItem[];
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onExplorePlaces: () => void;
  onProceedToPayment: () => void;
}) {
  const [editMode, setEditMode] = useState(false);

  const subtotal = cart.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );
  const totalItems = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const total = cart.length > 0 ? subtotal + DELIVERY_FEE : 0;

  const uniqueRestaurants = Array.from(
    new Set(cart.map((c) => c.item.restaurantName))
  );
  const fromLabel =
    uniqueRestaurants.length === 1
      ? `From ${uniqueRestaurants[0]}`
      : `From ${uniqueRestaurants[0]} + ${uniqueRestaurants.length - 1} more`;

  if (cart.length === 0) {
    return (
      <div className="px-4 pt-2 pb-12">
        <p
          className="text-[13px] mb-3.5"
          style={{ color: 'var(--ff-accent)' }}
        >
          01 Cart &nbsp;/&nbsp; 02 Payment &nbsp;/&nbsp; 03 Delivery
        </p>
        <h1
          className="text-[36px] font-normal leading-tight tracking-[-0.02em] mb-6"
          style={{ color: 'var(--ff-text)' }}
        >
          Your cart
        </h1>
        <div
          className="rounded-[28px] p-8 border text-center"
          style={{
            backgroundColor: 'var(--ff-surface)',
            borderColor: 'var(--ff-border)',
          }}
        >
          <span
            className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{
              backgroundColor: 'var(--ff-accent-brown)',
              color: 'var(--ff-accent)',
            }}
          >
            <ShoppingBag className="w-6 h-6" />
          </span>
          <h2
            className="text-[20px] font-normal mb-2"
            style={{ color: 'var(--ff-text)' }}
          >
            Your cart is empty
          </h2>
          <p
            className="text-[14px] mb-6"
            style={{ color: 'var(--ff-text-secondary)' }}
          >
            Browse cafés, restaurants, and stalls around UUM to add dishes.
          </p>
          <button
            type="button"
            onClick={onExplorePlaces}
            className="w-full h-14 rounded-2xl px-5 inline-flex items-center justify-center gap-2 text-[15px] font-medium"
            style={{
              backgroundColor: 'var(--ff-accent)',
              color: 'var(--ff-accent-text)',
            }}
          >
            <span>Explore places</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-[calc(100dvh-64px)]">
      <div className="px-4 pt-1 pb-8 flex-1">
        <p
          className="text-[13px] mb-3.5"
          style={{ color: 'var(--ff-accent)' }}
        >
          01 Cart &nbsp;/&nbsp; 02 Payment &nbsp;/&nbsp; 03 Delivery
        </p>

        <h1
          className="text-[36px] font-normal leading-tight tracking-[-0.02em] mb-1"
          style={{ color: 'var(--ff-text)' }}
        >
          Your cart
        </h1>
        <p
          className="text-[15px] mb-6"
          style={{ color: 'var(--ff-text-secondary)' }}
        >
          {fromLabel}
        </p>

        <div className="flex items-center justify-between mb-4">
          <button
            type="button"
            onClick={() => setEditMode((e) => !e)}
            className="inline-flex items-center gap-2 text-[14px] font-medium py-1 hover:opacity-80"
            style={{ color: 'var(--ff-accent)' }}
          >
            <Pencil className="w-4 h-4" />
            <span>{editMode ? 'Done' : 'Edit'}</span>
          </button>

          <button
            type="button"
            onClick={onClearCart}
            className="inline-flex items-center gap-2 text-[14px] py-1 hover:opacity-80"
            style={{ color: 'var(--ff-text-secondary)' }}
          >
            <Trash2 className="w-4 h-4" />
            <span>Remove all</span>
          </button>
        </div>

        <div className="flex flex-col gap-3.5 mb-6">
          {cart.map(({ item, quantity }) => (
            <div
              key={item.id}
              className="rounded-2xl p-3.5 border flex items-center gap-3.5"
              style={{
                backgroundColor: 'var(--ff-surface)',
                borderColor: 'var(--ff-border)',
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-[74px] h-[74px] rounded-xl object-cover shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p
                  className="text-[16px] font-normal truncate"
                  style={{ color: 'var(--ff-text)' }}
                >
                  {item.name}
                </p>
                <p
                  className="text-[14px] mt-0.5 tabular-nums"
                  style={{ color: 'var(--ff-accent)' }}
                >
                  {formatRM(item.price)}
                </p>
              </div>
              {editMode ? (
                <button
                  type="button"
                  onClick={() => onRemoveItem(item.id)}
                  aria-label={`Remove ${item.name}`}
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: 'var(--ff-closed-bg)',
                    color: 'var(--ff-closed-text)',
                  }}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              ) : (
                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.id, -1)}
                    aria-label={`Decrease ${item.name}`}
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                      backgroundColor: 'var(--ff-surface-elevated)',
                      color: 'var(--ff-text)',
                    }}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span
                    className="text-[15px] w-4 text-center tabular-nums"
                    style={{ color: 'var(--ff-text)' }}
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.id, 1)}
                    aria-label={`Increase ${item.name}`}
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                      backgroundColor: 'var(--ff-accent-brown)',
                      color: '#f5efe6',
                    }}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div
          className="rounded-3xl p-5 border"
          style={{
            backgroundColor: 'var(--ff-surface)',
            borderColor: 'var(--ff-border)',
          }}
        >
          <h2
            className="text-[18px] font-normal mb-4"
            style={{ color: 'var(--ff-text)' }}
          >
            Order summary
          </h2>
          <div className="flex items-center justify-between text-[15px] mb-3 tabular-nums">
            <span style={{ color: 'var(--ff-text-secondary)' }}>
              Items subtotal
            </span>
            <span style={{ color: 'var(--ff-text)' }}>
              {formatRM(subtotal)}
            </span>
          </div>
          <div className="flex items-center justify-between text-[15px] mb-4 tabular-nums">
            <span style={{ color: 'var(--ff-text-secondary)' }}>
              Delivery fee
            </span>
            <span style={{ color: 'var(--ff-text)' }}>
              {formatRM(DELIVERY_FEE)}
            </span>
          </div>
          <div
            className="border-t pt-4 flex items-center justify-between tabular-nums"
            style={{ borderColor: 'var(--ff-border)' }}
          >
            <span
              className="text-[16px]"
              style={{ color: 'var(--ff-text)' }}
            >
              Total
            </span>
            <span
              className="text-[17px] font-medium"
              style={{ color: 'var(--ff-accent)' }}
            >
              {formatRM(total)}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom checkout bar */}
      <div
        className="sticky bottom-0 z-20 px-4 pt-3.5 pb-6 border-t"
        style={{
          backgroundColor: 'var(--ff-bg)',
          borderColor: 'var(--ff-border)',
        }}
      >
        <div className="flex items-center justify-between mb-3.5">
          <div>
            <p
              className="text-[13px]"
              style={{ color: 'var(--ff-text-secondary)' }}
            >
              Amount due
            </p>
            <p
              className="text-[14px] tabular-nums"
              style={{ color: 'var(--ff-text)' }}
            >
              {uniqueRestaurants[0]} · {totalItems} item(s)
            </p>
          </div>
          <span
            className="text-[20px] font-medium tabular-nums"
            style={{ color: 'var(--ff-text)' }}
          >
            {formatRM(total)}
          </span>
        </div>
        <button
          type="button"
          onClick={onProceedToPayment}
          className="w-full h-[58px] rounded-2xl px-5 flex items-center justify-between text-[15px] font-medium transition-opacity hover:opacity-95 active:scale-[0.99]"
          style={{
            backgroundColor: 'var(--ff-accent)',
            color: 'var(--ff-accent-text)',
          }}
        >
          <span>Proceed to payment</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

export function PaymentScreen({
  cart,
  locationShortName,
  onPay,
}: {
  cart: CartItem[];
  locationShortName: string;
  onPay: (method: PaymentMethod) => void;
}) {
  const [method, setMethod] = useState<PaymentMethod>('Card');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [expiry, setExpiry] = useState('08/29');
  const [cvv, setCvv] = useState('428');
  const [ewallet, setEwallet] = useState("Touch 'n Go eWallet");
  const [processing, setProcessing] = useState(false);

  const subtotal = cart.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );
  const total = subtotal + DELIVERY_FEE;

  const methods: {
    id: PaymentMethod;
    desc: string;
    icon: typeof CreditCard;
  }[] = [
    { id: 'Card', desc: 'Visa or Mastercard', icon: CreditCard },
    { id: 'E-wallet', desc: "Touch 'n Go, GrabPay, DuitNow", icon: Wallet },
    {
      id: 'Cash on delivery',
      desc: 'Pay your rider when order arrives',
      icon: Banknote,
    },
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    window.setTimeout(() => {
      onPay(method);
    }, 550);
  };

  return (
    <form onSubmit={handleSubmit} className="px-4 pt-1 pb-10">
      <p
        className="text-[13px] mb-3.5"
        style={{ color: 'var(--ff-accent)' }}
      >
        02 Payment
      </p>

      <h1
        className="text-[36px] font-normal leading-tight tracking-[-0.02em] mb-1.5"
        style={{ color: 'var(--ff-text)' }}
      >
        Payment
      </h1>
      <p
        className="text-[15px] mb-6"
        style={{ color: 'var(--ff-text-secondary)' }}
      >
        Choose how you&apos;d like to pay for your order.
      </p>

      <div
        className="rounded-2xl p-4 border flex items-center gap-3.5 mb-6"
        style={{
          backgroundColor: 'var(--ff-surface)',
          borderColor: 'var(--ff-border)',
        }}
      >
        <PinBadge />
        <div>
          <p
            className="text-[13px]"
            style={{ color: 'var(--ff-text-secondary)' }}
          >
            Delivering to
          </p>
          <p
            className="text-[15px] font-medium"
            style={{ color: 'var(--ff-text)' }}
          >
            {locationShortName}
          </p>
        </div>
      </div>

      <h2
        className="text-[15px] font-medium mb-3"
        style={{ color: 'var(--ff-text)' }}
      >
        Payment method
      </h2>

      <div className="flex flex-col gap-3 mb-5">
        {methods.map((opt) => {
          const Icon = opt.icon;
          const active = method === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setMethod(opt.id)}
              className="w-full rounded-2xl p-4 border flex items-center gap-3.5 text-left transition-colors"
              style={{
                backgroundColor: 'var(--ff-surface)',
                borderColor: active
                  ? 'var(--ff-accent)'
                  : 'var(--ff-border)',
                boxShadow: active ? '0 0 0 1px var(--ff-accent)' : undefined,
              }}
            >
              <span
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: 'var(--ff-accent-brown)',
                  color: 'var(--ff-accent)',
                }}
              >
                <Icon className="w-5 h-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p
                  className="text-[15px] font-medium"
                  style={{ color: 'var(--ff-text)' }}
                >
                  {opt.id}
                </p>
                <p
                  className="text-[13px]"
                  style={{ color: 'var(--ff-text-secondary)' }}
                >
                  {opt.desc}
                </p>
              </div>
              {active && (
                <Check
                  className="w-5 h-5 shrink-0"
                  style={{ color: 'var(--ff-accent)' }}
                />
              )}
            </button>
          );
        })}
      </div>

      {method === 'Card' && (
        <div
          className="rounded-2xl p-4 border mb-6"
          style={{
            backgroundColor: 'var(--ff-surface)',
            borderColor: 'var(--ff-border)',
          }}
        >
          <label
            className="block text-[12px] mb-1.5"
            style={{ color: 'var(--ff-text-secondary)' }}
          >
            Card number
          </label>
          <input
            type="text"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            className="w-full h-12 rounded-xl px-4 text-[14px] border mb-3 outline-none tabular-nums focus:border-[var(--ff-accent)]"
            style={{
              backgroundColor: 'var(--ff-bg)',
              borderColor: 'var(--ff-border)',
              color: 'var(--ff-text)',
            }}
          />
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                className="block text-[12px] mb-1.5"
                style={{ color: 'var(--ff-text-secondary)' }}
              >
                Expiry
              </label>
              <input
                type="text"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                className="w-full h-12 rounded-xl px-4 text-[14px] border outline-none tabular-nums focus:border-[var(--ff-accent)]"
                style={{
                  backgroundColor: 'var(--ff-bg)',
                  borderColor: 'var(--ff-border)',
                  color: 'var(--ff-text)',
                }}
              />
            </div>
            <div>
              <label
                className="block text-[12px] mb-1.5"
                style={{ color: 'var(--ff-text-secondary)' }}
              >
                CVV
              </label>
              <input
                type="text"
                value={cvv}
                onChange={(e) => setCvv(e.target.value)}
                className="w-full h-12 rounded-xl px-4 text-[14px] border outline-none tabular-nums focus:border-[var(--ff-accent)]"
                style={{
                  backgroundColor: 'var(--ff-bg)',
                  borderColor: 'var(--ff-border)',
                  color: 'var(--ff-text)',
                }}
              />
            </div>
          </div>
        </div>
      )}

      {method === 'E-wallet' && (
        <div
          className="rounded-2xl p-4 border mb-6 flex flex-col gap-2"
          style={{
            backgroundColor: 'var(--ff-surface)',
            borderColor: 'var(--ff-border)',
          }}
        >
          {["Touch 'n Go eWallet", 'GrabPay', 'DuitNow QR'].map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setEwallet(w)}
              className="h-12 px-4 rounded-xl border flex items-center justify-between text-[14px]"
              style={{
                backgroundColor:
                  ewallet === w ? 'var(--ff-accent-brown)' : 'var(--ff-bg)',
                borderColor:
                  ewallet === w ? 'var(--ff-accent)' : 'var(--ff-border)',
                color: ewallet === w ? '#f5efe6' : 'var(--ff-text)',
              }}
            >
              <span>{w}</span>
              {ewallet === w && (
                <Check
                  className="w-4 h-4"
                  style={{ color: 'var(--ff-accent)' }}
                />
              )}
            </button>
          ))}
        </div>
      )}

      <div
        className="rounded-2xl p-4 border mb-6 tabular-nums"
        style={{
          backgroundColor: 'var(--ff-surface)',
          borderColor: 'var(--ff-border)',
        }}
      >
        <div className="flex items-center justify-between text-[14px] mb-2">
          <span style={{ color: 'var(--ff-text-secondary)' }}>Subtotal</span>
          <span style={{ color: 'var(--ff-text)' }}>{formatRM(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-[14px] mb-3">
          <span style={{ color: 'var(--ff-text-secondary)' }}>
            Delivery fee
          </span>
          <span style={{ color: 'var(--ff-text)' }}>
            {formatRM(DELIVERY_FEE)}
          </span>
        </div>
        <div
          className="border-t pt-3 flex items-center justify-between"
          style={{ borderColor: 'var(--ff-border)' }}
        >
          <span
            className="text-[15px] font-medium"
            style={{ color: 'var(--ff-text)' }}
          >
            Total
          </span>
          <span
            className="text-[17px] font-medium"
            style={{ color: 'var(--ff-accent)' }}
          >
            {formatRM(total)}
          </span>
        </div>
      </div>

      <button
        type="submit"
        disabled={processing}
        className="w-full h-[58px] rounded-2xl px-5 flex items-center justify-between text-[15px] font-medium transition-opacity hover:opacity-95 disabled:opacity-70 tabular-nums"
        style={{
          backgroundColor: 'var(--ff-accent)',
          color: 'var(--ff-accent-text)',
        }}
      >
        <span>
          {processing ? 'Processing order...' : `Confirm & pay · ${formatRM(total)}`}
        </span>
        <ArrowRight className="w-5 h-5" />
      </button>
    </form>
  );
}

export function OrderConfirmedScreen({
  order,
  onTrackDelivery,
  onViewOrderHistory,
}: {
  order: OrderRecord;
  onTrackDelivery: () => void;
  onViewOrderHistory: () => void;
}) {
  return (
    <div className="px-4 pt-2 pb-10 flex flex-col min-h-[calc(100dvh-64px)]">
      <p
        className="text-[13px] mb-3.5"
        style={{ color: 'var(--ff-accent)' }}
      >
        03 Delivery
      </p>

      <h1
        className="text-[36px] font-normal leading-tight tracking-[-0.02em] mb-1.5"
        style={{ color: 'var(--ff-text)' }}
      >
        Order confirmed
      </h1>
      <p
        className="text-[15px] mb-7"
        style={{ color: 'var(--ff-text-secondary)' }}
      >
        Your order has been sent to {order.restaurantName}.
      </p>

      <div
        className="rounded-3xl p-6 border mb-4"
        style={{
          backgroundColor: 'var(--ff-surface)',
          borderColor: 'var(--ff-border)',
        }}
      >
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center mb-5"
          style={{ backgroundColor: 'var(--ff-success)' }}
        >
          <Check className="w-7 h-7 text-white" strokeWidth={2.5} />
        </div>
        <h2
          className="text-[22px] font-normal mb-1 tabular-nums"
          style={{ color: 'var(--ff-text)' }}
        >
          Order #{order.id}
        </h2>
        <p
          className="text-[15px] mb-5 tabular-nums"
          style={{ color: 'var(--ff-text-secondary)' }}
        >
          {order.restaurantName} · {order.itemCount} item(s)
        </p>
        <div
          className="border-t pt-4 flex items-center justify-between tabular-nums"
          style={{ borderColor: 'var(--ff-border)' }}
        >
          <span
            className="text-[15px]"
            style={{ color: 'var(--ff-text-secondary)' }}
          >
            Order total
          </span>
          <span
            className="text-[18px] font-medium"
            style={{ color: 'var(--ff-accent)' }}
          >
            {formatRM(order.total)}
          </span>
        </div>
      </div>

      <div
        className="rounded-2xl p-4 border flex items-center gap-3.5 mb-8"
        style={{
          backgroundColor: 'var(--ff-surface)',
          borderColor: 'var(--ff-border)',
        }}
      >
        <PinBadge />
        <div>
          <p
            className="text-[13px]"
            style={{ color: 'var(--ff-text-secondary)' }}
          >
            Delivering to
          </p>
          <p
            className="text-[15px] font-medium"
            style={{ color: 'var(--ff-text)' }}
          >
            {order.locationName}
          </p>
        </div>
      </div>

      <div className="mt-auto">
        <button
          type="button"
          onClick={onTrackDelivery}
          className="w-full h-[58px] rounded-2xl px-5 flex items-center justify-between text-[15px] font-medium mb-3 transition-opacity hover:opacity-95"
          style={{
            backgroundColor: 'var(--ff-accent)',
            color: 'var(--ff-accent-text)',
          }}
        >
          <span>Track delivery</span>
          <ArrowRight className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={onViewOrderHistory}
          className="w-full h-[58px] rounded-2xl px-5 flex items-center justify-center text-[15px] font-medium border transition-colors hover:opacity-90"
          style={{
            backgroundColor: 'var(--ff-surface)',
            borderColor: 'var(--ff-border)',
            color: 'var(--ff-text)',
          }}
        >
          View Order History
        </button>
      </div>
    </div>
  );
}

export function TrackDeliveryScreen({
  order,
  onRefreshStatus,
  onOpenChat,
  onOpenArrivedPopup,
  onWriteReview,
  onHome,
  onOrderHistory,
}: {
  order: OrderRecord;
  onRefreshStatus: () => void;
  onOpenChat: () => void;
  onOpenArrivedPopup: () => void;
  onWriteReview: () => void;
  onHome: () => void;
  onOrderHistory: () => void;
}) {
  const stepIndex =
    order.status === 'Preparing' ? 0 : order.status === 'On the way' ? 1 : 2;

  const statusMeta = [
    {
      title: 'Preparing',
      desc: 'The restaurant is preparing your dishes.',
      icon: Clock,
    },
    {
      title: 'On the way',
      desc: 'Your rider has picked up your order.',
      icon: Truck,
    },
    {
      title: 'Arrived',
      desc: 'Your order has arrived at your location.',
      icon: Check,
    },
  ];

  const currentMeta = statusMeta[stepIndex];
  const CurrentIcon = currentMeta.icon;
  const isArrived = order.status === 'Arrived';

  return (
    <div className="px-4 pt-1 pb-10">
      <p
        className="text-[12px] tracking-[0.08em] uppercase font-medium mb-1.5 tabular-nums"
        style={{ color: 'var(--ff-accent)' }}
      >
        ORDER #{order.id}
      </p>

      <h1
        className="text-[36px] font-normal leading-tight tracking-[-0.02em] mb-1.5"
        style={{ color: 'var(--ff-text)' }}
      >
        Track delivery
      </h1>
      <p
        className="text-[15px] mb-6"
        style={{ color: 'var(--ff-text-secondary)' }}
      >
        Follow your order from {order.restaurantName} · Rider {order.riderName}.
      </p>

      {/* Current status card */}
      <div
        className="rounded-3xl p-5 border flex items-center justify-between gap-4 mb-4"
        style={{
          backgroundColor: isArrived
            ? 'var(--ff-success-card-bg)'
            : 'var(--ff-surface)',
          borderColor: isArrived
            ? 'var(--ff-success-card-border)'
            : 'var(--ff-border)',
        }}
      >
        <div className="min-w-0">
          <p
            className="text-[13px] mb-1"
            style={{ color: 'var(--ff-text-secondary)' }}
          >
            Current status
          </p>
          <p
            className="text-[28px] font-normal leading-tight mb-1"
            style={{ color: 'var(--ff-text)' }}
          >
            {currentMeta.title}
          </p>
          <p
            className="text-[13px]"
            style={{ color: 'var(--ff-text-secondary)' }}
          >
            {currentMeta.desc}
          </p>
        </div>
        <span
          className="w-14 h-14 rounded-full flex items-center justify-center shrink-0"
          style={{
            backgroundColor: isArrived
              ? 'var(--ff-success)'
              : 'var(--ff-accent-brown)',
            color: isArrived ? '#ffffff' : 'var(--ff-accent)',
          }}
        >
          <CurrentIcon className="w-6 h-6" />
        </span>
      </div>

      {/* Rider card */}
      <div
        className="rounded-3xl p-4 border flex items-center gap-3.5 justify-between mb-4"
        style={{
          backgroundColor: 'var(--ff-surface)',
          borderColor: 'var(--ff-border)',
        }}
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <span
            className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
            style={{
              backgroundColor: 'var(--ff-accent-brown)',
              color: 'var(--ff-accent)',
            }}
          >
            <ScooterIcon className="w-6 h-6" />
          </span>
          <div className="min-w-0">
            <p
              className="text-[16px] font-normal truncate"
              style={{ color: 'var(--ff-text)' }}
            >
              {order.riderName}
            </p>
            <p
              className="text-[13px]"
              style={{ color: 'var(--ff-text-secondary)' }}
            >
              Your delivery rider
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenChat}
          className="h-11 px-5 rounded-full inline-flex items-center gap-2 text-[14px] font-medium shrink-0 transition-opacity hover:opacity-90"
          style={{
            backgroundColor: 'var(--ff-accent-brown)',
            color: '#f5efe6',
          }}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Chat</span>
        </button>
      </div>

      {/* Delivery progress */}
      <div
        className="rounded-3xl p-5 border mb-5"
        style={{
          backgroundColor: 'var(--ff-surface)',
          borderColor: 'var(--ff-border)',
        }}
      >
        <h2
          className="text-[19px] font-normal mb-5"
          style={{ color: 'var(--ff-text)' }}
        >
          Delivery progress
        </h2>

        <div className="flex flex-col gap-5">
          {statusMeta.map((step, idx) => {
            const done = idx < stepIndex || (idx === 2 && isArrived);
            const active = idx === stepIndex && !isArrived;
            return (
              <div key={step.title} className="flex items-center gap-3.5">
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-medium shrink-0 tabular-nums"
                  style={{
                    backgroundColor: done
                      ? 'var(--ff-success)'
                      : active
                      ? 'var(--ff-accent)'
                      : 'var(--ff-surface-elevated)',
                    color: done
                      ? '#102416'
                      : active
                      ? 'var(--ff-accent-text)'
                      : 'var(--ff-text-secondary)',
                  }}
                >
                  {done ? (
                    <Check className="w-4 h-4" strokeWidth={2.8} />
                  ) : (
                    idx + 1
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p
                    className="text-[15px] leading-snug"
                    style={{
                      color:
                        done || active
                          ? 'var(--ff-text)'
                          : 'var(--ff-text-secondary)',
                    }}
                  >
                    {step.title}
                  </p>
                  <p
                    className="text-[13px] leading-snug mt-0.5"
                    style={{ color: 'var(--ff-text-secondary)' }}
                  >
                    {step.desc}
                  </p>
                </div>
                {active && (
                  <span
                    className="px-3.5 py-1.5 rounded-full text-[13px] font-medium shrink-0"
                    style={{
                      backgroundColor: 'var(--ff-accent-brown)',
                      color: '#f5efe6',
                    }}
                  >
                    Now
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {isArrived ? (
        <button
          type="button"
          onClick={onWriteReview}
          className="w-full h-[58px] rounded-2xl px-5 flex items-center justify-between text-[15px] font-medium mb-4 transition-opacity hover:opacity-95"
          style={{
            backgroundColor: 'var(--ff-accent)',
            color: 'var(--ff-accent-text)',
          }}
        >
          <span>Write a review (Food &amp; Rider)</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      ) : (
        <button
          type="button"
          onClick={onRefreshStatus}
          className="w-full h-14 rounded-2xl border flex items-center justify-center gap-2 text-[15px] font-medium mb-4 transition-colors hover:opacity-90"
          style={{
            backgroundColor: 'var(--ff-bg)',
            borderColor: 'var(--ff-border)',
            color: 'var(--ff-text)',
          }}
        >
          <RefreshCw className="w-4 h-4" style={{ color: 'var(--ff-accent)' }} />
          <span>Refresh status</span>
        </button>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onHome}
          className="h-12 px-5 rounded-full inline-flex items-center gap-2 text-[14px] font-medium"
          style={{
            backgroundColor: 'var(--ff-accent-brown)',
            color: '#f5efe6',
          }}
        >
          <Home className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <button
          type="button"
          onClick={onOrderHistory}
          className="h-12 px-5 rounded-full border text-[14px] font-medium"
          style={{
            backgroundColor: 'var(--ff-surface)',
            borderColor: 'var(--ff-border)',
            color: 'var(--ff-text)',
          }}
        >
          Order History
        </button>

        {!isArrived && (
          <button
            type="button"
            onClick={onOpenArrivedPopup}
            className="h-12 px-5 rounded-full text-[14px] font-medium"
            style={{
              backgroundColor: 'var(--ff-accent)',
              color: 'var(--ff-accent-text)',
            }}
          >
            Arrived pop-up
          </button>
        )}
      </div>
    </div>
  );
}
