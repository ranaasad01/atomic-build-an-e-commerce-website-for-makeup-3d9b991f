export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviewCount: number;
  image: string;
  images: string[];
  description: string;
  ingredients?: string;
  shades?: Shade[];
  tags: string[];
  isBestseller?: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
  inStock: boolean;
  skinTones?: SkinTone[];
}

export type Category = "Lips" | "Eyes" | "Face" | "Skincare" | "Brushes" | "Sets";

export type SkinTone = "Fair" | "Light" | "Medium" | "Tan" | "Deep" | "Rich";

export interface Shade {
  id: string;
  name: string;
  color: string;
  inStock: boolean;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
  skinTone?: SkinTone;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedShade?: Shade;
}

export interface CartState {
  items: CartItem[];
  couponCode?: string;
  discount: number;
}

export type CartAction =
  | { type: "ADD_ITEM"; payload: { product: Product; quantity: number; selectedShade?: Shade } }
  | { type: "REMOVE_ITEM"; payload: { productId: string; shadeId?: string } }
  | { type: "UPDATE_QUANTITY"; payload: { productId: string; shadeId?: string; quantity: number } }
  | { type: "APPLY_COUPON"; payload: { code: string; discount: number } }
  | { type: "CLEAR_CART" };

export interface WishlistState {
  items: Product[];
}

export type WishlistAction =
  | { type: "ADD_ITEM"; payload: Product }
  | { type: "REMOVE_ITEM"; payload: string }
  | { type: "CLEAR" };

export interface FilterState {
  categories: Category[];
  brands: string[];
  priceRange: [number, number];
  skinTones: SkinTone[];
  rating: number | null;
  inStockOnly: boolean;
}

export interface OrderDetails {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  shippingAddress: ShippingAddress;
  estimatedDelivery: string;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}
