export const dynamic = "force-dynamic";
import Link from "next/link";
import { ArrowRight, Star, Sparkles, Heart, ShoppingBag } from 'lucide-react';
import { products, categories } from "@/lib/mockData";
import ProductCard from "@/components/shop/ProductCard";

const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 4);
const bestsellers = products.filter((p) => p.isBestseller).slice(0, 4);

const categoryPages = [
  {
    name: "Lips",
    slug: "lips",
    description: "Boldly define your pout with our luxurious lip collection — from velvety mattes to glossy nudes.",
    image: "https://images.unsplash.com/photo-1599733589046-833a5af82c5c?w=800&q=80",
    icon: "💄",
    subcategories: ["Lipstick", "Lip Gloss", "Lip Liner", "Lip Balm", "Lip Plumper"],
    color: "from-rose-50 to-pink-100",
    accent: "rose",
  },
  {
    name: "Eyes",
    slug: "eyes",
    description: "Make your eyes the star of every look with palettes, liners, and mascaras that last all day.",
    image: "https://images.unsplash.com/photo-1512207736890-6ffed8a84e8d?w=800&q=80",
    icon: "👁️",
    subcategories: ["Eyeshadow", "Eyeliner", "Mascara", "Brow Products", "Eye Primer"],
    color: "from-purple-50 to-pink-100",
    accent: "purple",
  },
  {
    name: "Face",
    slug: "face",
    description: "Achieve a flawless, radiant complexion with our foundation, blush, bronzer, and more.",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80",
    icon: "✨",
    subcategories: ["Foundation", "Concealer", "Blush", "Bronzer", "Setting Powder", "Primer"],
    color: "from-amber-50 to-pink-100",
    accent: "amber",
  },
  {
    name: "Skincare",
    slug: "skincare",
    description: "Nourish and protect your skin with our science-backed, cruelty-free skincare essentials.",
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80",
    icon: "🌿",
    subcategories: ["Serums", "Moisturizers", "Cleansers", "Toners", "SPF", "Masks"],
    color: "from-green-50 to-pink-100",
    accent: "green",
  },
  {
    name: "Brushes",
    slug: "brushes",
    description: "Professional-grade brushes and tools designed to help you blend, buff, and define with ease.",
    image: "https://images.unsplash.com/photo-1583241800698-e8ab01830a22?w=800&q=80",
    icon: "🖌️",
    subcategories: ["Face Brushes", "Eye Brushes", "Lip Brushes", "Brush Sets", "Sponges & Applicators"],
    color: "from-sky-50 to-pink-100",
    accent: "sky",
  },
  {
    name: "Sets & Gifts",
    slug: "sets-gifts",
    description: "Give the gift of beauty with our curated sets — perfect for birthdays, holidays, or treating yourself.",
    image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=800&q=80",
    icon: "🎁",
    subcategories: ["Gift Sets", "Lip Sets", "Eye Sets", "Skincare Sets", "Full Face Kits"],
    color: "from-pink-50 to-rose-100",
    accent: "pink",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100 min-h-[85vh] flex items-center">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-10 w-72 h-72 bg-pink-200 rounded-full opacity-30 blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-rose-200 rounded-full opacity-20 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-100 rounded-full opacity-40 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-pink-200 rounded-full px-4 py-2 text-sm text-pink-700 font-medium shadow-sm">
              <Sparkles className="w-4 h-4" />
              New Collection — Holiday Glam 2024
            </div>

            <div>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                Beauty That
                <span className="block text-pink-700">Speaks For</span>
                <span className="block italic text-pink-500">Itself.</span>
              </h1>
            </div>

            <p className="text-lg text-gray-600 max-w-md leading-relaxed">
              Discover luxurious, cruelty-free makeup crafted for every skin tone. From bold lips to glowing skin — your beauty, elevated.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/shop"
                className="btn-primary text-base px-8 py-4 shadow-lg shadow-pink-200"
              >
                Shop Now <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/shop?filter=bestseller" className="btn-secondary text-base px-8 py-4">
                Bestsellers
              </Link>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div className="text-center">
                <div className="font-serif text-2xl font-bold text-gray-900">50K+</div>
                <div className="text-xs text-gray-500 mt-0.5">Happy Customers</div>
              </div>
              <div className="w-px h-10 bg-gray-200" />
              <div className="text-center">
                <div className="font-serif text-2xl font-bold text-gray-900">200+</div>
                <div className="text-xs text-gray-500 mt-0.5">Products</div>
              </div>
              <div className="w-px h-10 bg-gray-200" />
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                <div className="font-serif text-2xl font-bold text-gray-900">4.9</div>
                <div className="text-xs text-gray-500 mt-0.5 ml-1">Avg Rating</div>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-200 to-rose-300 rounded-[40%_60%_60%_40%/40%_40%_60%_60%] opacity-40" />
              <img
                src="https://epbeautysupply.com/cdn/shop/files/Poster_300x300.jpg?v=1692377299"
                alt="Glam & Glow Collection"
                className="relative z-10 w-full h-full object-cover rounded-[40%_60%_60%_40%/40%_40%_60%_60%] shadow-2xl"
              />
              {/* Floating cards */}
              <div className="absolute -left-8 top-1/4 bg-white rounded-2xl shadow-xl p-3 z-20 flex items-center gap-3 animate-fade-in">
                <div className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center">
                  <Heart className="w-5 h-5 text-pink-600 fill-pink-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-800">Cruelty-Free</p>
                  <p className="text-[10px] text-gray-500">100% Vegan</p>
                </div>
              </div>
              <div className="absolute -right-6 bottom-1/4 bg-white rounded-2xl shadow-xl p-3 z-20 flex items-center gap-3 animate-fade-in">
                <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                  <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-800">Top Rated</p>
                  <p className="text-[10px] text-gray-500">4.9/5 Stars</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Shop by Category</h2>
            <p className="text-gray-500 max-w-md mx-auto">
              Explore our curated collections for every part of your beauty routine.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={"/shop?category=" + cat.name}
                className="group flex flex-col items-center gap-3"
              >
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-pink-50 shadow-sm group-hover:shadow-md transition-all duration-300">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-3 left-0 right-0 text-center">
                    <span className="text-2xl">{cat.icon}</span>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-gray-800 group-hover:text-pink-700 transition-colors">
                    {cat.name}
                  </p>
                  <p className="text-xs text-gray-400">{cat.count} products</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Category Pages Section */}
      <section className="py-20 bg-pink-50/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-pink-600 font-medium text-sm uppercase tracking-wider mb-2">Explore More</p>
            <h2 className="section-title mb-3">Our Collections</h2>
            <p className="text-gray-500 max-w-lg mx-auto">
              Dive deep into each category — discover bestsellers, new arrivals, and editor&apos;s picks.
            </p>
          </div>

          <div className="space-y-6">
            {categoryPages.map((cat, idx) => (
              <div
                key={cat.slug}
                className={`group relative rounded-3xl overflow-hidden bg-gradient-to-r ${cat.color} border border-pink-100 shadow-sm hover:shadow-xl transition-all duration-500`}
              >
                <div className={`grid md:grid-cols-2 gap-0 ${idx % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""}`}>
                  {/* Image */}
                  <div className="relative h-56 md:h-72 overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20" />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-2xl px-3 py-1.5 flex items-center gap-2 shadow-sm">
                      <span className="text-xl">{cat.icon}</span>
                      <span className="font-semibold text-gray-800 text-sm">{cat.name}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-center px-8 py-8 md:py-12">
                    <h3 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                      {cat.name}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-6 max-w-sm">
                      {cat.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {cat.subcategories.map((sub) => (
                        <Link
                          key={sub}
                          href={`/shop?category=${cat.slug}&sub=${encodeURIComponent(sub)}`}
                          className="text-xs font-medium bg-white/70 hover:bg-white border border-pink-100 hover:border-pink-300 text-gray-700 hover:text-pink-700 px-3 py-1.5 rounded-full transition-all duration-200 shadow-sm"
                        >
                          {sub}
                        </Link>
                      ))}
                    </div>
                    <Link
                      href={`/shop?category=${cat.slug}`}
                      className="inline-flex items-center gap-2 bg-pink-700 hover:bg-pink-800 text-white font-semibold px-6 py-3 rounded-full w-fit transition-colors shadow-md shadow-pink-200"
                    >
                      Shop {cat.name} <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-8 bg-gradient-to-r from-pink-700 via-rose-600 to-pink-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-white">
            <div className="text-center md:text-left">
              <p className="text-sm font-medium opacity-80 uppercase tracking-wider mb-1">Limited Time Offer</p>
              <h3 className="font-serif text-3xl font-bold">Get 20% Off Your First Order</h3>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-6 py-3 text-center">
                <p className="text-xs opacity-70 mb-1">Use Code</p>
                <p className="font-mono font-bold text-xl tracking-widest">GLAM20</p>
              </div>
              <Link
                href="/shop"
                className="bg-white text-pink-700 font-semibold px-6 py-3 rounded-full hover:bg-pink-50 transition-colors shadow-lg"
              >
                Shop Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-pink-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-pink-600 font-medium text-sm uppercase tracking-wider mb-2">Handpicked For You</p>
              <h2 className="section-title">Featured Products</h2>
            </div>
            <Link href="/shop" className="btn-ghost hidden md:flex">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-8 md:hidden">
            <Link href="/shop" className="btn-secondary">
              View All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Why Glam &amp; Glow?</h2>
            <p className="text-gray-500 max-w-md mx-auto">
              We believe beauty should be inclusive, sustainable, and luxurious.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: "🌿", title: "100% Vegan", desc: "All products are cruelty-free and made without animal-derived ingredients." },
              { icon: "✨", title: "Luxury Quality", desc: "Premium formulas developed by world-class cosmetic chemists." },
              { icon: "🌍", title: "Inclusive Shades", desc: "Designed for every skin tone, from fair to deep and rich." },
              { icon: "♻️", title: "Eco-Conscious", desc: "Sustainable packaging and carbon-neutral shipping on all orders." },
            ].map((val) => (
              <div key={val.title} className="text-center p-6 rounded-2xl bg-pink-50 hover:bg-pink-100 transition-colors">
                <div className="text-4xl mb-4">{val.icon}</div>
                <h3 className="font-serif text-lg font-semibold text-gray-900 mb-2">{val.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-pink-400 font-medium text-sm uppercase tracking-wider mb-2">Customer Favorites</p>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-white">Bestsellers</h2>
            </div>
            <Link href="/shop?filter=bestseller" className="text-pink-400 hover:text-pink-300 font-medium text-sm flex items-center gap-1 hidden md:flex">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">What Our Customers Say</h2>
            <div className="flex items-center justify-center gap-1 mt-2">
              {[1,2,3,4,5].map((s) => (
                <Star key={s} className="w-5 h-5 text-amber-400 fill-amber-400" />
              ))}
              <span className="ml-2 text-gray-600 font-medium">4.9 out of 5</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Sophie M.", location: "New York, NY", rating: 5, text: "The Velvet Matte Lipstick is absolutely stunning. The color payoff is incredible and it lasts all day without drying out my lips. I've already bought three more shades!", product: "Velvet Matte Lipstick" },
              { name: "Amara J.", location: "Atlanta, GA", rating: 5, text: "I've tried so many foundations and this is THE ONE. Perfect coverage, doesn't oxidize, and the SPF is a bonus. My skin looks like skin, not a mask.", product: "Luminous Foundation SPF 30" },
              { name: "Mei L.", location: "San Francisco, CA", rating: 5, text: "After 4 weeks of using this serum, my dark spots have visibly faded and my skin glows. Worth every penny. This is now a permanent part of my routine.", product: "Hydra-Glow Serum" },
            ].map((review) => (
              <div key={review.name} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-0.5 mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4 italic">&ldquo;{review.text}&rdquo;</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm text-gray-900">{review.name}</p>
                    <p className="text-xs text-gray-400">{review.location}</p>
                  </div>
                  <span className="text-xs text-pink-600 font-medium bg-pink-50 px-2 py-1 rounded-full">
                    {review.product}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-br from-pink-700 to-rose-800 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <Sparkles className="w-10 h-10 mx-auto mb-6 opacity-80" />
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Ready to Glow?
          </h2>
          <p className="text-pink-100 text-lg mb-8 leading-relaxed">
            Join over 50,000 beauty lovers who trust Glam &amp; Glow for their everyday luxury.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/shop" className="bg-white text-pink-700 font-semibold px-8 py-4 rounded-full hover:bg-pink-50 transition-colors shadow-lg flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" /> Shop the Collection
            </Link>
            <Link href="/about" className="border-2 border-white/50 text-white font-semibold px-8 py-4 rounded-full hover:bg-white/10 transition-colors flex items-center gap-2">
              Our Story <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}