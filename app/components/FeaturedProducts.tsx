"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Dancing_Script } from "next/font/google";
import { Product } from "@/types/product";
import ProductCard from "./ProductCard";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

interface FeaturedProductsProps {
  products: Product[];
  onAddToCart?: (product: Product) => void;
}

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fffaf5",
};

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ products, onAddToCart }) => {
  const router = useRouter();

  const handleViewAll = () => {
    router.push("/products");
  };

  return (
    <section
      className="pt-10 pb-10 px-4 sm:px-6 md:px-12"
      style={{ backgroundColor: BRAND_COLORS.background }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-8">
          <h2
            className={`${dancingScript.className} text-3xl sm:text-4xl md:text-5xl font-bold`}
            style={{ color: BRAND_COLORS.text }}
          >
            Featured Products
          </h2>
          <p className="text-gray-600 mt-2 max-w-2xl text-sm sm:text-base">
            Discover our handpicked selection of premium abayas, crafted with elegance and sophistication.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-8">
          <button
            onClick={handleViewAll}
            className="inline-block bg-[#6b4f44] text-white font-semibold uppercase py-3 px-8 sm:px-10 rounded-full hover:bg-[#8c6d5d] transition-colors duration-300 cursor-pointer border-none text-sm sm:text-base"
          >
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
