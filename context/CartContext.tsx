"use client";

import React, { createContext, useContext, useReducer, useEffect } from "react";
import { CartState, CartAction, CartItem, Product, Shade } from "@/lib/types";

const initialState: CartState = {
  items: [],
  discount: 0,
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const { product, quantity, selectedShade } = action.payload;
      const existingIndex = state.items.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedShade?.id === selectedShade?.id
      );
      if (existingIndex >= 0) {
        const updated = [...state.items];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return { ...state, items: updated };
      }
      return {
        ...state,
        items: [...state.items, { product, quantity, selectedShade }],
      };
    }
    case "REMOVE_ITEM": {
      return {
        ...state,
        items: state.items.filter(
          (item) =>
            !(
              item.product.id === action.payload.productId &&
              item.selectedShade?.id === action.payload.shadeId
            )
        ),
      };
    }
    case "UPDATE_QUANTITY": {
      const { productId, shadeId, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(
            (item) =>
              !(item.product.id === productId && item.selectedShade?.id === shadeId)
          ),
        };
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.product.id === productId && item.selectedShade?.id === shadeId
            ? { ...item, quantity }
            : item
        ),
      };
    }
    case "APPLY_COUPON": {
      return { ...state, couponCode: action.payload.code, discount: action.payload.discount };
    }
    case "CLEAR_CART": {
      return initialState;
    }
    default:
      return state;
  }
}

interface CartContextType {
  state: CartState;
  addItem: (product: Product, quantity: number, selectedShade?: Shade) => void;
  removeItem: (productId: string, shadeId?: string) => void;
  updateQuantity: (productId: string, shadeId: string | undefined, quantity: number) => void;
  applyCoupon: (code: string, discount: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState, (init) => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("glamglow_cart");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          return init;
        }
      }
    }
    return init;
  });

  useEffect(() => {
    localStorage.setItem("glamglow_cart", JSON.stringify(state));
  }, [state]);

  const addItem = (product: Product, quantity: number, selectedShade?: Shade) =>
    dispatch({ type: "ADD_ITEM", payload: { product, quantity, selectedShade } });

  const removeItem = (productId: string, shadeId?: string) =>
    dispatch({ type: "REMOVE_ITEM", payload: { productId, shadeId } });

  const updateQuantity = (productId: string, shadeId: string | undefined, quantity: number) =>
    dispatch({ type: "UPDATE_QUANTITY", payload: { productId, shadeId, quantity } });

  const applyCoupon = (code: string, discount: number) =>
    dispatch({ type: "APPLY_COUPON", payload: { code, discount } });

  const clearCart = () => dispatch({ type: "CLEAR_CART" });

  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = state.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const discountAmount = (subtotal * state.discount) / 100;
  const total = subtotal - discountAmount;

  return (
    <CartContext.Provider
      value={{ state, addItem, removeItem, updateQuantity, applyCoupon, clearCart, itemCount, subtotal, total }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
