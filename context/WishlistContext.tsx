"use client";

import React, { createContext, useContext, useReducer, useEffect } from "react";
import { WishlistState, WishlistAction, Product } from "@/lib/types";

const initialState: WishlistState = { items: [] };

function wishlistReducer(state: WishlistState, action: WishlistAction): WishlistState {
  switch (action.type) {
    case "ADD_ITEM":
      if (state.items.find((p) => p.id === action.payload.id)) return state;
      return { items: [...state.items, action.payload] };
    case "REMOVE_ITEM":
      return { items: state.items.filter((p) => p.id !== action.payload) };
    case "CLEAR":
      return initialState;
    default:
      return state;
  }
}

interface WishlistContextType {
  state: WishlistState;
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
  itemCount: number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(wishlistReducer, initialState, (init) => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("glamglow_wishlist");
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
    localStorage.setItem("glamglow_wishlist", JSON.stringify(state));
  }, [state]);

  const addToWishlist = (product: Product) =>
    dispatch({ type: "ADD_ITEM", payload: product });

  const removeFromWishlist = (productId: string) =>
    dispatch({ type: "REMOVE_ITEM", payload: productId });

  const isInWishlist = (productId: string) =>
    state.items.some((p) => p.id === productId);

  const clearWishlist = () => dispatch({ type: "CLEAR" });

  return (
    <WishlistContext.Provider
      value={{ state, addToWishlist, removeFromWishlist, isInWishlist, clearWishlist, itemCount: state.items.length }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
