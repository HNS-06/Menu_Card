export type DietaryType = 'VEG' | 'NON_VEG' | 'VEGAN';
export type SpiceLevel = 'NONE' | 'MILD' | 'MEDIUM' | 'HOT';
export type OrderStatus = 'PENDING' | 'ACCEPTED' | 'PREPARING' | 'READY' | 'SERVED' | 'CANCELLED';

export interface Variant {
  id: string;
  name: string;
  price: number;
}

export interface Addon {
  id: string;
  name: string;
  price: number;
}

export interface FoodItemType {
  id: string;
  name: string;
  slug: string;
  description: string;
  categoryId: string;
  category?: {
    id: string;
    name: string;
    slug: string;
  };
  price: number;
  image: string;
  variants: Variant[];
  addons: Addon[];
  ingredients: string[];
  allergens: string[];
  tags: string[];
  spiceLevel: SpiceLevel;
  dietaryType: DietaryType;
  preparationTime: string;
  calories?: number | null;
  rating: number;
  isPopular: boolean;
  isFeatured: boolean;
  isAvailable: boolean;
  displayOrder: number;
  viewsCount?: number;
  ordersCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CategoryType {
  id: string;
  name: string;
  slug: string;
  icon: string;
  displayOrder: number;
  items?: FoodItemType[];
}

export interface CartItem {
  id: string; // unique cart entry id
  foodItemId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  selectedVariant?: Variant | null;
  selectedAddons: Addon[];
  totalItemPrice: number;
}

export interface OrderType {
  id: string;
  orderNumber: number;
  tableNumber: string;
  customerName?: string | null;
  status: OrderStatus;
  totalAmount: number;
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
  items: {
    id: string;
    foodItemId: string;
    name: string;
    price: number;
    quantity: number;
    variantName?: string | null;
    addons: Addon[];
  }[];
}

export interface RestaurantSettingsType {
  id: string;
  name: string;
  logo: string;
  coverImage: string;
  description: string;
  phone: string;
  address: string;
  mapLocation: string;
  openingHours: string;
  currency: string;
  taxRate: number;
  serviceCharge: number;
  theme: string;
}
