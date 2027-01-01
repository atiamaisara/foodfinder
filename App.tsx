import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AppState,
  ChatMessage,
  MenuItem,
  OrderRecord,
  OrderStatus,
  PaymentMethod,
  ReviewRecord,
  RouteName,
  ThemePreference,
} from './types';
import {
  CAMPUS_LOCATIONS,
  DELIVERY_FEE,
  HOME_POPULAR_DISH_IDS,
  INITIAL_APP_STATE,
  MENU_ITEMS,
  RESTAURANTS,
} from './data/mockData';
import { AppHeader } from './components/AppHeader';
import { NavDrawer } from './components/NavDrawer';
import {
  ArrivedModal,
  EditProfileModal,
  HowItWorksModal,
  MenuItemModal,
  RiderChatModal,
  WriteReviewModal,
} from './components/Modals';
import {
  LocationScreen,
  LoginScreen,
  SignupScreen,
  WelcomeScreen,
} from './screens/OnboardingScreens';
import {
  HomeScreen,
  RestaurantDetailScreen,
  RestaurantsScreen,
} from './screens/DiscoveryScreens';
import {
  CartScreen,
  OrderConfirmedScreen,
  PaymentScreen,
  TrackDeliveryScreen,
} from './screens/CheckoutScreens';
import {
  OrderHistoryScreen,
  ProfileScreen,
  ReviewsScreen,
  SettingsScreen,
} from './screens/AccountScreens';

const STORAGE_KEY = 'foodfinder_uum_state_v1';

function loadInitialState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_APP_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...INITIAL_APP_STATE,
      ...parsed,
      user: {
        ...INITIAL_APP_STATE.user,
        ...(parsed.user ?? {}),
      },
      cart: Array.isArray(parsed.cart) ? parsed.cart : [],
      orders:
        Array.isArray(parsed.orders) && parsed.orders.length > 0
          ? parsed.orders
          : INITIAL_APP_STATE.orders,
      reviews:
        Array.isArray(parsed.reviews) && parsed.reviews.length > 0
          ? parsed.reviews
          : INITIAL_APP_STATE.reviews,
      savedRestaurantIds: Array.isArray(parsed.savedRestaurantIds)
        ? parsed.savedRestaurantIds
        : INITIAL_APP_STATE.savedRestaurantIds,
      visitedRestaurantIds: Array.isArray(parsed.visitedRestaurantIds)
        ? parsed.visitedRestaurantIds
        : INITIAL_APP_STATE.visitedRestaurantIds,
    };
  } catch {
    return INITIAL_APP_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<AppState>(loadInitialState);
  const [route, setRoute] = useState<RouteName>(() =>
    loadInitialState().user.isAuthenticated ? 'home' : 'welcome'
  );
  const [history, setHistory] = useState<RouteName[]>([]);
  const [selectedRestaurantId, setSelectedRestaurantId] = useState<string>(
    RESTAURANTS[0].id
  );
  const [activeOrderId, setActiveOrderId] = useState<string>(
    () => loadInitialState().orders[0]?.id ?? 'FF-1042'
  );

  // Overlays & modals
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [activeDish, setActiveDish] = useState<MenuItem | null>(null);
  const [arrivedModalOpen, setArrivedModalOpen] = useState(false);
  const [reviewOrder, setReviewOrder] = useState<OrderRecord | null>(null);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [toast, setToast] = useState<string>('');
  const toastTimer = useRef<number | null>(null);

  const [chatMessagesByOrder, setChatMessagesByOrder] = useState<
    Record<string, ChatMessage[]>
  >({});

  // Track resolved dark mode for System preference
  const [systemDark, setSystemDark] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const isDarkResolved =
    state.themePreference === 'dark' ||
    (state.themePreference === 'system' && systemDark);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkResolved);
  }, [isDarkResolved]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [route, selectedRestaurantId]);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2200);
  };

  const navigate = (next: RouteName) => {
    setHistory((prev) => (route === next ? prev : [...prev.slice(-10), route]));
    setRoute(next);
  };

  const goBack = (fallback: RouteName = 'home') => {
    setHistory((prev) => {
      if (prev.length === 0) {
        setRoute(fallback);
        return prev;
      }
      const next = prev[prev.length - 1];
      setRoute(next);
      return prev.slice(0, -1);
    });
  };

  const currentLocation =
    CAMPUS_LOCATIONS.find((l) => l.id === state.selectedLocationId) ??
    CAMPUS_LOCATIONS[0];

  const cartCount = useMemo(
    () => state.cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [state.cart]
  );

  const popularDishes = useMemo(
    () =>
      HOME_POPULAR_DISH_IDS.map((id) =>
        MENU_ITEMS.find((m) => m.id === id)
      ).filter((m): m is MenuItem => Boolean(m)),
    []
  );

  const activeRestaurant =
    RESTAURANTS.find((r) => r.id === selectedRestaurantId) ?? RESTAURANTS[0];

  const activeRestaurantItems = useMemo(
    () => MENU_ITEMS.filter((m) => m.restaurantId === activeRestaurant.id),
    [activeRestaurant.id]
  );

  const activeOrder =
    state.orders.find((o) => o.id === activeOrderId) ?? state.orders[0];

  const activeChatMessages: ChatMessage[] = useMemo(() => {
    const existing = chatMessagesByOrder[activeOrder.id];
    if (existing) return existing;
    return [
      {
        id: 'init-1',
        sender: 'rider',
        text: `Hi ${state.user.name.split(' ')[0]}! I'm Amirul, your rider for order #${activeOrder.id}. Let me know if you have any delivery instructions.`,
        time: 'Just now',
      },
    ];
  }, [chatMessagesByOrder, activeOrder.id, state.user.name]);

  // Handlers
  const handleSignup = (name: string, email: string) => {
    setState((prev) => ({
      ...prev,
      user: { name, email, isAuthenticated: true },
    }));
    setRoute('location');
    setHistory([]);
  };

  const handleLogin = (email: string) => {
    const derivedName =
      email.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) ||
      state.user.name;
    setState((prev) => ({
      ...prev,
      user: {
        name:
          prev.user.email.toLowerCase() === email.toLowerCase()
            ? prev.user.name
            : derivedName,
        email,
        isAuthenticated: true,
      },
    }));
    setRoute('home');
    setHistory([]);
    if (!state.hasSeenGuide) {
      setGuideOpen(true);
    }
  };

  const handleLogout = () => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, isAuthenticated: false },
    }));
    setDrawerOpen(false);
    setRoute('welcome');
    setHistory([]);
  };

  const handleConfirmLocation = (locationId: string) => {
    const shouldShowGuide = !state.hasSeenGuide;
    setState((prev) => ({
      ...prev,
      selectedLocationId: locationId,
    }));
    setRoute('home');
    setHistory([]);
    if (shouldShowGuide) {
      setGuideOpen(true);
    } else {
      showToast('Location updated');
    }
  };

  const handleCloseGuide = () => {
    setGuideOpen(false);
    setState((prev) => ({ ...prev, hasSeenGuide: true }));
  };

  const handleOpenRestaurant = (id: string) => {
    setSelectedRestaurantId(id);
    setState((prev) => ({
      ...prev,
      visitedRestaurantIds: prev.visitedRestaurantIds.includes(id)
        ? prev.visitedRestaurantIds
        : [...prev.visitedRestaurantIds, id],
    }));
    navigate('restaurant-detail');
  };

  const handleToggleSaveRestaurant = (id: string) => {
    setState((prev) => {
      const exists = prev.savedRestaurantIds.includes(id);
      showToast(exists ? 'Removed from saved places' : 'Saved to favourites');
      return {
        ...prev,
        savedRestaurantIds: exists
          ? prev.savedRestaurantIds.filter((rid) => rid !== id)
          : [...prev.savedRestaurantIds, id],
      };
    });
  };

  const handleAddToCart = (item: MenuItem, quantity: number) => {
    setState((prev) => {
      const existing = prev.cart.find((c) => c.item.id === item.id);
      const nextCart = existing
        ? prev.cart.map((c) =>
            c.item.id === item.id
              ? { ...c, quantity: c.quantity + quantity }
              : c
          )
        : [...prev.cart, { item, quantity }];
      return { ...prev, cart: nextCart };
    });
    setActiveDish(null);
    showToast(`Added ${quantity} × ${item.name}`);
  };

  const handleUpdateCartQty = (itemId: string, delta: number) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart
        .map((c) =>
          c.item.id === itemId ? { ...c, quantity: c.quantity + delta } : c
        )
        .filter((c) => c.quantity > 0),
    }));
  };

  const handleRemoveCartItem = (itemId: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((c) => c.item.id !== itemId),
    }));
  };

  const handleClearCart = () => {
    setState((prev) => ({ ...prev, cart: [] }));
  };

  const handlePayOrder = (paymentMethod: PaymentMethod) => {
    const subtotal = state.cart.reduce(
      (sum, entry) => sum + entry.item.price * entry.quantity,
      0
    );
    const itemCount = state.cart.reduce(
      (sum, entry) => sum + entry.quantity,
      0
    );
    const firstItem = state.cart[0]?.item;
    const orderId = `FF-${state.nextOrderNum}`;
    const newOrder: OrderRecord = {
      id: orderId,
      restaurantId: firstItem?.restaurantId ?? RESTAURANTS[0].id,
      restaurantName: firstItem?.restaurantName ?? RESTAURANTS[0].name,
      items: state.cart.map((c) => ({
        name: c.item.name,
        quantity: c.quantity,
        price: c.item.price,
      })),
      itemCount,
      subtotal,
      deliveryFee: DELIVERY_FEE,
      total: subtotal + DELIVERY_FEE,
      status: 'Preparing',
      riderName: 'Amirul H.',
      locationName: currentLocation.shortName,
      paymentMethod,
      createdAt: 'Just now',
    };

    setState((prev) => ({
      ...prev,
      cart: [],
      orders: [newOrder, ...prev.orders],
      nextOrderNum: prev.nextOrderNum + 1,
    }));
    setActiveOrderId(orderId);
    navigate('order-confirmed');
  };

  const handleRefreshOrderStatus = () => {
    const order = state.orders.find((o) => o.id === activeOrderId);
    if (!order) return;
    const nextStatus: OrderStatus =
      order.status === 'Preparing'
        ? 'On the way'
        : order.status === 'On the way'
        ? 'Arrived'
        : 'Arrived';

    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === order.id ? { ...o, status: nextStatus } : o
      ),
    }));

    if (nextStatus === 'Arrived' && state.arrivalPopupsEnabled) {
      setArrivedModalOpen(true);
    }
  };

  const handleTriggerArrivedPopup = () => {
    const order = state.orders.find((o) => o.id === activeOrderId);
    if (!order) return;
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === order.id ? { ...o, status: 'Arrived' } : o
      ),
    }));
    setArrivedModalOpen(true);
  };

  const handleSubmitReview = (payload: {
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
  }) => {
    const newReview: ReviewRecord = {
      id: `rev-${Date.now()}`,
      restaurantId: payload.restaurantId,
      restaurantName: payload.restaurantName,
      restaurantImage: payload.restaurantImage,
      author: state.user.name,
      timeLabel: 'Just now',
      createdAtMs: Date.now(),
      rating: payload.rating,
      headline: payload.headline,
      body: payload.body,
      riderName: payload.riderName,
      riderRating: payload.riderRating,
      riderTags: payload.riderTags,
      riderFeedback: payload.riderFeedback || undefined,
    };

    setState((prev) => ({
      ...prev,
      reviews: [newReview, ...prev.reviews],
      orders: payload.orderId
        ? prev.orders.map((o) =>
            o.id === payload.orderId ? { ...o, reviewed: true } : o
          )
        : prev.orders,
    }));

    setReviewModalOpen(false);
    setReviewOrder(null);
    setArrivedModalOpen(false);
    showToast('Review submitted');
    navigate('reviews');
  };

  const handleSendChatMessage = (text: string) => {
    const orderId = activeOrder.id;
    const nowLabel = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    const base = chatMessagesByOrder[orderId] ?? activeChatMessages;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
      time: nowLabel,
    };
    setChatMessagesByOrder((prev) => ({
      ...prev,
      [orderId]: [...base, userMsg],
    }));

    window.setTimeout(() => {
      const replyText =
        text.toLowerCase().includes('lobby')
          ? 'Sure, I will leave it at the lobby and message you once I drop it off!'
          : text.toLowerCase().includes('call')
          ? 'No problem, I will give you a ring as soon as I arrive.'
          : 'Got it, thank you! Almost there.';
      setChatMessagesByOrder((prev) => {
        const list = prev[orderId] ?? [];
        return {
          ...prev,
          [orderId]: [
            ...list,
            {
              id: `r-${Date.now()}`,
              sender: 'rider',
              text: replyText,
              time: nowLabel,
            },
          ],
        };
      });
    }, 650);
  };

  const handleUpdateTheme = (pref: ThemePreference) => {
    setState((prev) => ({ ...prev, themePreference: pref }));
  };

  const handleUpdateProfile = (name: string, email: string) => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, name, email },
    }));
    showToast('Personal details updated');
  };

  const isAuthScreen =
    route === 'welcome' || route === 'login' || route === 'signup';

  const headerProps = (() => {
    switch (route) {
      case 'restaurants':
        return { backLabel: 'Home', onBack: () => navigate('home') };
      case 'restaurant-detail':
        return {
          backLabel: 'Restaurants and stalls',
          onBack: () => navigate('restaurants'),
          favorite: {
            isSaved: state.savedRestaurantIds.includes(activeRestaurant.id),
            onToggle: () => handleToggleSaveRestaurant(activeRestaurant.id),
          },
        };
      case 'cart':
        return { backLabel: 'Back', onBack: () => goBack('home') };
      case 'payment':
        return { backLabel: 'Back', onBack: () => goBack('cart') };
      case 'order-confirmed':
        return { backLabel: 'Checkout', onBack: () => navigate('home') };
      case 'reviews':
        return { backLabel: 'Back', onBack: () => goBack('home') };
      case 'settings':
        return { backLabel: 'Back', onBack: () => goBack('profile') };
      default:
        return { onLogoClick: () => navigate('home') };
    }
  })();

  return (
    <div
      className="min-h-[100dvh] w-full flex justify-center transition-colors duration-200"
      style={{ backgroundColor: 'var(--ff-bg)', color: 'var(--ff-text)' }}
    >
      <div
        className="w-full max-w-[480px] min-h-[100dvh] flex flex-col relative"
        style={{
          backgroundColor: 'var(--ff-bg)',
        }}
      >
        {!isAuthScreen && (
          <AppHeader
            {...headerProps}
            cartCount={cartCount}
            onOpenCart={() => navigate('cart')}
            onOpenMenu={() => setDrawerOpen(true)}
          />
        )}

        <main className="flex-1 flex flex-col">
          {route === 'welcome' && (
            <WelcomeScreen
              onCreateAccount={() => navigate('signup')}
              onLogin={() => navigate('login')}
            />
          )}

          {route === 'login' && (
            <LoginScreen
              defaultEmail={state.user.email}
              onBack={() => navigate('welcome')}
              onSignup={() => navigate('signup')}
              onSubmit={handleLogin}
            />
          )}

          {route === 'signup' && (
            <SignupScreen
              onBack={() => navigate('welcome')}
              onLogin={() => navigate('login')}
              onSubmit={handleSignup}
            />
          )}

          {route === 'location' && (
            <LocationScreen
              locations={CAMPUS_LOCATIONS}
              selectedId={state.selectedLocationId}
              onConfirm={handleConfirmLocation}
            />
          )}

          {route === 'home' && (
            <HomeScreen
              locationShortName={currentLocation.shortName}
              restaurants={RESTAURANTS}
              popularDishes={popularDishes}
              onChangeLocation={() => navigate('location')}
              onExplorePlaces={() => navigate('restaurants')}
              onOpenRestaurant={handleOpenRestaurant}
              onOpenDish={(dish) => setActiveDish(dish)}
            />
          )}

          {route === 'restaurants' && (
            <RestaurantsScreen
              locationShortName={currentLocation.shortName}
              restaurants={RESTAURANTS}
              allMenuItems={MENU_ITEMS}
              savedIds={state.savedRestaurantIds}
              onToggleSave={handleToggleSaveRestaurant}
              onOpenRestaurant={handleOpenRestaurant}
            />
          )}

          {route === 'restaurant-detail' && (
            <RestaurantDetailScreen
              restaurant={activeRestaurant}
              items={activeRestaurantItems}
              onOpenDish={(dish) => setActiveDish(dish)}
              onViewCart={() => navigate('cart')}
            />
          )}

          {route === 'cart' && (
            <CartScreen
              cart={state.cart}
              onUpdateQty={handleUpdateCartQty}
              onRemoveItem={handleRemoveCartItem}
              onClearCart={handleClearCart}
              onExplorePlaces={() => navigate('restaurants')}
              onProceedToPayment={() => navigate('payment')}
            />
          )}

          {route === 'payment' && (
            <PaymentScreen
              cart={state.cart}
              locationShortName={currentLocation.shortName}
              onPay={handlePayOrder}
            />
          )}

          {route === 'order-confirmed' && activeOrder && (
            <OrderConfirmedScreen
              order={activeOrder}
              onTrackDelivery={() => navigate('track-delivery')}
              onViewOrderHistory={() => navigate('order-history')}
            />
          )}

          {route === 'track-delivery' && activeOrder && (
            <TrackDeliveryScreen
              order={activeOrder}
              onRefreshStatus={handleRefreshOrderStatus}
              onOpenChat={() => setChatOpen(true)}
              onOpenArrivedPopup={handleTriggerArrivedPopup}
              onWriteReview={() => {
                setReviewOrder(activeOrder);
                setReviewModalOpen(true);
              }}
              onHome={() => navigate('home')}
              onOrderHistory={() => navigate('order-history')}
            />
          )}

          {route === 'order-history' && (
            <OrderHistoryScreen
              orders={state.orders}
              onWriteReview={(order) => {
                setReviewOrder(order);
                setReviewModalOpen(true);
              }}
              onTrackOrder={(order) => {
                setActiveOrderId(order.id);
                navigate('track-delivery');
              }}
              onBackToHome={() => navigate('home')}
            />
          )}

          {route === 'reviews' && (
            <ReviewsScreen
              reviews={state.reviews}
              onWriteReview={() => {
                setReviewOrder(null);
                setReviewModalOpen(true);
              }}
            />
          )}

          {route === 'profile' && (
            <ProfileScreen
              user={state.user}
              locationShortName={currentLocation.shortName}
              locationFullName={currentLocation.name}
              reviewsCount={state.reviews.length}
              savedCount={state.savedRestaurantIds.length}
              visitedCount={state.visitedRestaurantIds.length}
              ordersCount={state.orders.length}
              themePreference={state.themePreference}
              onEditDetails={() => setEditProfileOpen(true)}
              onOpenLocation={() => navigate('location')}
              onOpenOrderHistory={() => navigate('order-history')}
              onOpenReviews={() => navigate('reviews')}
              onOpenSettings={() => navigate('settings')}
              onLogout={handleLogout}
            />
          )}

          {route === 'settings' && (
            <SettingsScreen
              user={state.user}
              locationFullName={currentLocation.name}
              themePreference={state.themePreference}
              isDarkResolved={isDarkResolved}
              arrivalPopupsEnabled={state.arrivalPopupsEnabled}
              onChangeTheme={handleUpdateTheme}
              onToggleArrivalPopups={() =>
                setState((prev) => ({
                  ...prev,
                  arrivalPopupsEnabled: !prev.arrivalPopupsEnabled,
                }))
              }
              onOpenLocation={() => navigate('location')}
              onOpenGuide={() => setGuideOpen(true)}
              onEditDetails={() => setEditProfileOpen(true)}
            />
          )}
        </main>

        {/* Modals & Drawer */}
        <NavDrawer
          open={drawerOpen}
          currentRoute={route}
          cartCount={cartCount}
          locationShortName={currentLocation.shortName}
          onClose={() => setDrawerOpen(false)}
          onNavigate={navigate}
        />

        <HowItWorksModal open={guideOpen} onClose={handleCloseGuide} />

        <MenuItemModal
          item={activeDish}
          onClose={() => setActiveDish(null)}
          onConfirm={handleAddToCart}
        />

        <ArrivedModal
          order={activeOrder ?? null}
          open={arrivedModalOpen}
          onClose={() => setArrivedModalOpen(false)}
          onWriteReview={() => {
            setArrivedModalOpen(false);
            setReviewOrder(activeOrder ?? null);
            setReviewModalOpen(true);
          }}
          onOrderHistory={() => {
            setArrivedModalOpen(false);
            navigate('order-history');
          }}
          onHome={() => {
            setArrivedModalOpen(false);
            navigate('home');
          }}
        />

        <WriteReviewModal
          open={reviewModalOpen}
          order={reviewOrder}
          restaurants={RESTAURANTS}
          locationShortName={currentLocation.shortName}
          onClose={() => {
            setReviewModalOpen(false);
            setReviewOrder(null);
          }}
          onSubmit={handleSubmitReview}
        />

        {activeOrder && (
          <RiderChatModal
            open={chatOpen}
            riderName={activeOrder.riderName}
            orderId={activeOrder.id}
            messages={activeChatMessages}
            onClose={() => setChatOpen(false)}
            onSendMessage={handleSendChatMessage}
          />
        )}

        <EditProfileModal
          open={editProfileOpen}
          name={state.user.name}
          email={state.user.email}
          onClose={() => setEditProfileOpen(false)}
          onSave={handleUpdateProfile}
        />

        {/* Lightweight toast feedback */}
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] px-4 py-2.5 rounded-full text-[13px] font-medium shadow-lg border whitespace-nowrap pointer-events-none"
            style={{
              backgroundColor: 'var(--ff-surface-elevated)',
              borderColor: 'var(--ff-border-warm)',
              color: 'var(--ff-text)',
            }}
          >
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}
