"use client";

import { useState, useRef, useEffect } from "react";
import { Search, X, ArrowRight } from 'lucide-react';
import { useRouter } from "next/navigation";
import { products } from "@/lib/mockData";
import Link from "next/link";

interface SearchBarProps {
  onClose?: () => void;
}

export default function SearchBar({ onClose }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const suggestions =
    query.length > 1
      ? products
          .filter(
            (p) =>
              p.name.toLowerCase().includes(query.toLowerCase()) ||
              p.category.toLowerCase().includes(query.toLowerCase()) ||
              p.brand.toLowerCase().includes(query.toLowerCase())
          )
          .slice(0, 5)
      : [];

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      router.push("/search?q=" + encodeURIComponent(query.trim()));
      onClose?.();
    }
  }

  return (
    <div className="relative">
      <form onSubmit={handleSubmit} className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 200)}
          placeholder="Search for products, brands, categories..."
          className="w-full pl-10 pr-10 py-3 border border-pink-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-pink-400 bg-pink-50"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </form>

      {focused && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-pink-100 overflow-hidden z-50">
          {suggestions.map((product) => (
            <Link
              key={product.id}
              href={"/shop/" + product.id}
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-3 hover:bg-pink-50 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg overflow-hidden bg-pink-50 flex-shrink-0">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 truncate">{product.name}</p>
                <p className="text-xs text-gray-500">{product.category} &middot; ${product.price}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
            </Link>
          ))}
          <Link
            href={"/search?q=" + encodeURIComponent(query)}
            onClick={onClose}
            className="flex items-center justify-center gap-2 px-4 py-3 bg-pink-50 text-pink-700 text-sm font-medium hover:bg-pink-100 transition-colors"
          >
            <Search className="w-4 h-4" />
            See all results for &ldquo;{query}&rdquo;
          </Link>
        </div>
      )}
    </div>
  );
}
