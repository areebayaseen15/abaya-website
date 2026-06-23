"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Dancing_Script } from "next/font/google";
import Header from "../components/header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { NEW_ARRIVALS } from "../data/products";
import { Product } from "@/types/product";
import { useCart } from "../context/CartContext";
import { Sparkles } from "lucide-react";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fcf8f3",
};

export default function NewArrivalsPage() {
  const router = useRouter();
  const { addToCart } = useCart();

  const handleAddToCart = (product: Product) => {
    addToCart(product, 1, product.sizes[0]);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: BRAND_COLORS.background }}>
      <Header />

      {/* Page Header */}
      <div className="pt-50 pb-10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto text-center">
          {/* Icon */}
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-[#6b4f44] bg-opacity-10 flex items-center justify-center">
            <Sparkles size={40} style={{ color: BRAND_COLORS.text }} />
          </div>

          <h1
            className={`${dancingScript.className} text-4xl md:text-6xl font-bold`}
            style={{ color: BRAND_COLORS.text }}
          >
            New Arrivals
          </h1>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
            Discover our latest collection of premium abayas. Fresh styles, modern designs,
            and timeless elegance — crafted just for you.
          </p>
        </div>
      </div>

      {/* Products Grid */}
      <div className="py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {NEW_ARRIVALS.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {NEW_ARRIVALS.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">
                No new arrivals at the moment. Check back soon!
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Additional Info Section */}
      <div
        className="py-16 px-6 md:px-12"
        style={{ backgroundColor: BRAND_COLORS.background }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className={`${dancingScript.className} text-3xl md:text-4xl font-bold mb-6`}
            style={{ color: BRAND_COLORS.text }}
          >
            Stay Updated
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Be the first to know about our latest collections, exclusive offers, and special events.
            Follow us on social media or subscribe to our newsletter for all the latest updates from Nooré.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
