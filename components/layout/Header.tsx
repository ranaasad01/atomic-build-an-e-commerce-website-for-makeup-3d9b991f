"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, Heart, Search, Menu, X, ChevronDown } from 'lucide-react';
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import SearchBar from "@/components/ui/SearchBar";

const navLinks = [
  { label: "Shop All", href: "/shop" },
  {
    label: "Categories",
    href: "#",
    children: [
      { label: "Lips", href: "/shop?category=Lips" },
      { label: "Eyes", href: "/shop?category=Eyes" },
      { label: "Face", href: "/shop?category=Face" },
      { label: "Skincare", href: "/shop?category=Skincare" },
      { label: "Brushes", href: "/shop?category=Brushes" },
      { label: "Sets & Gifts", href: "/shop?category=Sets" },
    ],
  },
  { label: "Bestsellers", href: "/shop?filter=bestseller" },
  { label: "New Arrivals", href: "/shop?filter=new" },
  { label: "About", href: "/about" },
];

export default function Header() {
  const { itemCount } = useCart();
  const { itemCount: wishlistCount } = useWishlist();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headerClass = scrolled
    ? "sticky top-0 z-50 bg-white shadow-md transition-shadow duration-300"
    : "sticky top-0 z-50 bg-white shadow-sm transition-shadow duration-300";

  return (
    <>
      <div className="bg-pink-700 text-white text-center text-xs py-2 px-4 font-medium tracking-wide">
        Free shipping on orders over $50 &middot; Use code{" "}
        <span className="font-bold underline">GLAM20</span> for 20% off
      </div>

      <header className={headerClass}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link href="/" className="flex-shrink-0">
              <div className="flex flex-col leading-none">
                <span className="font-serif text-xl md:text-2xl font-bold text-pink-700 tracking-tight">
                  Glam &amp; Glow
                </span>
                <span className="text-[10px] tracking-[0.2em] text-gray-400 uppercase font-medium">
                  Cosmetics
                </span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) =>
                link.children ? (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(link.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-pink-700 transition-colors rounded-lg hover:bg-pink-50">
                      {link.label}
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                    {activeDropdown === link.label && (
                      <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-xl shadow-lg border border-pink-100 py-2 z-50">
                        {link.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="block px-4 py-2 text-sm text-gray-700 hover:text-pink-700 hover:bg-pink-50 transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-pink-700 transition-colors rounded-lg hover:bg-pink-50"
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>

            <div className="flex items-center gap-1 md:gap-2">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-gray-600 hover:text-pink-700 hover:bg-pink-50 rounded-full transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              <Link
                href="/wishlist"
                className="relative p-2 text-gray-600 hover:text-pink-700 hover:bg-pink-50 rounded-full transition-colors"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-pink-700 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <Link
                href="/cart"
                className="relative p-2 text-gray-600 hover:text-pink-700 hover:bg-pink-50 rounded-full transition-colors"
                aria-label="Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-pink-700 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {itemCount > 9 ? "9+" : itemCount}
                  </span>
                )}
              </Link>

              <button
                className="lg:hidden p-2 text-gray-600 hover:text-pink-700 rounded-full transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {searchOpen && (
            <div className="pb-4">
              <SearchBar onClose={() => setSearchOpen(false)} />
            </div>
          )}
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-pink-100 bg-white">
            <nav className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <div key={link.label}>
                  <Link
                    href={link.href}
                    className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-pink-700 hover:bg-pink-50 rounded-lg transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <div className="ml-4 mt-1 space-y-1">
                      {link.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block px-3 py-2 text-sm text-gray-500 hover:text-pink-700 hover:bg-pink-50 rounded-lg transition-colors"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-2 border-t border-pink-100 flex gap-4">
                <Link
                  href="/wishlist"
                  className="flex items-center gap-2 text-sm text-gray-600 hover:text-pink-700"
                  onClick={() => setMobileOpen(false)}
                >
                  <Heart className="w-4 h-4" /> Wishlist ({wishlistCount})
                </Link>
                <Link
                  href="/cart"
                  className="flex items-center gap-2 text-sm text-gray-600 hover:text-pink-700"
                  onClick={() => setMobileOpen(false)}
                >
                  <ShoppingBag className="w-4 h-4" /> Cart ({itemCount})
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
