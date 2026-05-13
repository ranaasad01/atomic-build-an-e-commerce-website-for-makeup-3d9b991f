import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Glam & Glow Cosmetics | Luxury Makeup & Beauty",
  description:
    "Discover luxurious makeup and skincare products at Glam & Glow Cosmetics. Shop lipsticks, foundations, eyeshadows, skincare, and more.",
  keywords: "makeup, cosmetics, beauty, lipstick, foundation, skincare, luxury beauty",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <WishlistProvider>
            <div className="min-h-screen flex flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
