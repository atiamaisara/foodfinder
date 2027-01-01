export type RouteName =
  | 'welcome'
  | 'login'
  | 'signup'
  | 'location'
  | 'home'
  | 'restaurants'
  | 'restaurant-detail'
  | 'cart'
  | 'payment'
  | 'order-confirmed'
  | 'track-delivery'
  | 'order-history'
  | 'reviews'
  | 'profile'
  | 'settings';

export type ThemePreference = 'light' | 'dark' | 'system';

export type OrderStatus = 'Preparing' | 'On the way' | 'Arrived';

export type PaymentMethod = 'Card' | 'E-wallet' | 'Cash on delivery';

export interface UserProfile {
  name: string;
  email: string;
  isAuthenticated: boolean;
}

export interface CampusLocation {
  id: string;
  name: string;
  shortName: string;
  address: string;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  restaurantName: string;
  distanceKm: number;
  name: string;
  description: string;
  price: number;
  category: string;
  isPopular?: boolean;
  image: string;
}

export interface Restaurant {
  id: string;
  name: string;
  category: string;
  type: 'Restaurant' | 'Stall';
  rating: number;
  reviewCount: number;
  distanceKm: number;
  priceRange: string;
  isOpen: boolean;
  statusLabel: string;
  homeStatusLabel: string;
  image: string;
  menuCategories: string[];
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  restaurantId: string;
  restaurantName: string;
  items: { name: string; quantity: number; price: number }[];
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  riderName: string;
  locationName: string;
  paymentMethod: PaymentMethod;
  createdAt: string;
  reviewed?: boolean;
}

export interface ReviewRecord {
  id: string;
  restaurantId: string;
  restaurantName: string;
  restaurantImage: string;
  author: string;
  timeLabel: string;
  createdAtMs: number;
  rating: number;
  headline: string;
  body: string;
  riderName: string;
  riderRating: number;
  riderTags: string[];
  riderFeedback?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'rider' | 'user';
  text: string;
  time: string;
}

export interface AppState {
  user: UserProfile;
  selectedLocationId: string;
  savedRestaurantIds: string[];
  visitedRestaurantIds: string[];
  cart: CartItem[];
  orders: OrderRecord[];
  reviews: ReviewRecord[];
  themePreference: ThemePreference;
  arrivalPopupsEnabled: boolean;
  hasSeenGuide: boolean;
  nextOrderNum: number;
}
