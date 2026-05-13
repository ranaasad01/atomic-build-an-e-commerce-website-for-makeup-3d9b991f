"use client";

import Link from "next/link";
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { Product } from "@/lib/types";
import StarRating from "@/components/ui/StarRating";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [added, setAdded] = useState(false);
  const wishlisted = isInWishlist(product.id);

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    addItem(product, 1, product.shades?.[0]);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  function handleWishlist(e: React.MouseEvent) {
    e.preventDefault();
    if (wishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  }

  return (
    <Link href={"/shop/" + product.id} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-pink-50">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.discount && (
              <span className="badge-discount">-{product.discount}%</span>
            )}
            {product.isNew && <span className="badge-new">New</span>}
            {product.isBestseller && !product.isNew && (
              <span className="badge-bestseller">Best Seller</span>
            )}
          </div>

          {/* Actions overlay */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={handleWishlist}
              className="w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-pink-50 transition-colors"
              aria-label="Add to wishlist"
            >
              <Heart
                className="w-4 h-4"
                fill={wishlisted ? "#BE185D" : "none"}
                stroke={wishlisted ? "#BE185D" : "currentColor"}
              />
            </button>
            <Link
              href={"/shop/" + product.id}
              className="w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-pink-50 transition-colors"
              aria-label="Quick view"
            >
              <Eye className="w-4 h-4 text-gray-600" />
            </Link>
          </div>

          {!product.inStock && (
            <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
              <span className="text-sm font-semibold text-gray-500 bg-white px-3 py-1 rounded-full shadow">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4 flex flex-col flex-1">
          <p className="text-xs text-pink-600 font-medium uppercase tracking-wide mb-1">
            {product.brand}
          </p>
          <h3 className="text-sm font-semibold text-gray-800 mb-1 line-clamp-2 flex-1">
            {product.name}
          </h3>

          <div className="flex items-center gap-1.5 mb-3">
            <StarRating rating={product.rating} />
            <span className="text-xs text-gray-500">({product.reviewCount})</span>
          </div>

          {/* Shades preview */}
          {product.shades && product.shades.length > 0 && (
            <div className="flex gap-1 mb-3">
              {product.shades.slice(0, 5).map((shade) => (
                <div
                  key={shade.id}
                  className="w-4 h-4 rounded-full border border-white shadow-sm"
                  style={{ backgroundColor: shade.color }}
                  title={shade.name}
                />
              ))}
              {product.shades.length > 5 && (
                <span className="text-xs text-gray-400 self-center">
                  +{product.shades.length - 5}
                </span>
              )}
            </div>
          )}

          <div className="flex items-center justify-between mt-auto">
            <div className="flex items-center gap-2">
              <span className="text-base font-bold text-gray-900">${product.price}</span>
              {product.originalPrice && (
                <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
              )}
            </div>
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="flex items-center gap-1.5 bg-pink-700 hover:bg-pink-800 disabled:bg-gray-200 disabled:text-gray-400 text-white text-xs font-medium px-3 py-2 rounded-full transition-all duration-200 active:scale-95"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              {added ? "Added!" : "Add"}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
