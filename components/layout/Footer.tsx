import Link from "next/link";
import { Camera as Instagram, MessageCircle as Twitter, Globe as Facebook, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <div className="font-serif text-2xl font-bold text-pink-400">Glam &amp; Glow</div>
              <div className="text-xs tracking-[0.2em] text-gray-500 uppercase">Cosmetics</div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Luxury beauty products crafted for every skin tone. Cruelty-free, vegan, and made with love.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 bg-gray-800 hover:bg-pink-700 rounded-full flex items-center justify-center transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 hover:bg-pink-700 rounded-full flex items-center justify-center transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 hover:bg-pink-700 rounded-full flex items-center justify-center transition-colors" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div className="space-y-4">
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider">Shop</h4>
            <ul className="space-y-2.5">
              {[
                { label: "All Products", href: "/shop" },
                { label: "Lips", href: "/shop?category=Lips" },
                { label: "Eyes", href: "/shop?category=Eyes" },
                { label: "Face", href: "/shop?category=Face" },
                { label: "Skincare", href: "/shop?category=Skincare" },
                { label: "Gift Sets", href: "/shop?category=Sets" },
                { label: "Bestsellers", href: "/shop?filter=bestseller" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-pink-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div className="space-y-4">
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider">Help</h4>
            <ul className="space-y-2.5">
              {[
                { label: "About Us", href: "/about" },
                { label: "Contact Us", href: "/contact" },
                { label: "Shipping Policy", href: "#" },
                { label: "Returns & Exchanges", href: "#" },
                { label: "FAQ", href: "#" },
                { label: "Track Your Order", href: "#" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-pink-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-pink-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-400">123 Beauty Blvd, Suite 100<br />New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-pink-400 flex-shrink-0" />
                <a href="tel:+18005551234" className="text-sm text-gray-400 hover:text-pink-400 transition-colors">
                  1-800-555-1234
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-pink-400 flex-shrink-0" />
                <a href="mailto:hello@glamandglow.com" className="text-sm text-gray-400 hover:text-pink-400 transition-colors">
                  hello@glamandglow.com
                </a>
              </li>
            </ul>
            <div className="mt-4">
              <p className="text-xs text-gray-500 mb-2">Subscribe for exclusive offers</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pink-500"
                />
                <button className="bg-pink-700 hover:bg-pink-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Glam &amp; Glow Cosmetics. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-500">Cruelty-Free</span>
            <span className="text-gray-700">|</span>
            <span className="text-xs text-gray-500">Vegan</span>
            <span className="text-gray-700">|</span>
            <span className="text-xs text-gray-500">Sustainably Sourced</span>
          </div>
          <div className="flex gap-4">
            <Link href="#" className="text-xs text-gray-500 hover:text-pink-400 transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-xs text-gray-500 hover:text-pink-400 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
