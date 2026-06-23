"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Product } from "@/types/product";
import { ShoppingBag, Star } from "lucide-react";
import { useCart } from "../context/CartContext";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fcf8f3",
  accent: "#6b4f44",
};

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const router = useRouter();
  const { addToCart } = useCart();

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.inStock) {
      addToCart(product, 1, product.sizes[0]);
      if (onAddToCart) {
        onAddToCart(product);
      }
    }
  };

  const handleCardClick = () => {
    router.push(`/products?category=${encodeURIComponent(product.category)}`);
  };

  return (
    <div
      className="group relative bg-white shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer product-card-hover"
      onClick={handleCardClick}
    >
      {/* Image Container - Optimized aspect ratio for mobile */}
      <div className="relative aspect-[3/4] sm:aspect-[4/5] overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Badges - Smaller on mobile */}
        <div className="absolute top-2 sm:top-3 left-2 sm:left-3 flex flex-col gap-1 sm:gap-2">
          {product.isNew && (
            <span className="bg-[#6b4f44] text-white text-[10px] sm:text-xs font-semibold px-2 sm:px-3 py-0.5 sm:py-1 uppercase tracking-wide rounded-full">
              New
            </span>
          )}
          {discount > 0 && (
            <span className="bg-red-500 text-white text-[10px] sm:text-xs font-semibold px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">
              -{discount}%
            </span>
          )}
          {!product.inStock && (
            <span className="bg-gray-800 text-white text-[10px] sm:text-xs font-semibold px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">
              Out of Stock
            </span>
          )}
        </div>

        {/* Quick Add to Cart Button - Optimized for mobile */}
        {product.inStock && (
          <button
            onClick={handleAddToCart}
            className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 bg-white text-[#6b4f44] font-semibold py-2 px-4 sm:py-3 sm:px-6 rounded-full shadow-lg hover:bg-[#6b4f44] hover:text-white transition-all duration-300 flex items-center gap-1 sm:gap-2 whitespace-nowrap text-xs sm:text-sm z-10"
          >
            <ShoppingBag size={14} className="sm:w-5 sm:h-5" />
            <span className="hidden sm:inline">Add to Cart</span>
            <span className="sm:hidden">Add</span>
          </button>
        )}
      </div>

      {/* Product Info - Optimized padding and font sizes */}
      <div className="p-3 sm:p-4 space-y-1.5 sm:space-y-2">
        {/* Category */}
        <p className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wide">
          {product.category}
        </p>

        {/* Product Name - Better text truncation */}
        <h3 className="font-medium text-gray-800 group-hover:text-[#6b4f44] transition-colors line-clamp-2 text-sm sm:text-base leading-tight">
          {product.name}
        </h3>

        {/* Rating - Smaller on mobile */}
        <div className="flex items-center gap-0.5 sm:gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={12}
              className={
                i < Math.floor(product.rating)
                  ? "fill-[#6b4f44] text-[#6b4f44]"
                  : "text-gray-300"
              }
            />
          ))}
          <span className="text-[10px] sm:text-xs text-gray-500 ml-1">
            ({product.reviews})
          </span>
        </div>

        {/* Price - Responsive sizing */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="text-base sm:text-lg font-bold" style={{ color: BRAND_COLORS.text }}>
            Rs. {product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-xs sm:text-sm text-gray-400 line-through">
              Rs. {product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* Stock Label */}
        {product.inStock ? (
          <p className="text-[10px] sm:text-xs text-green-600 font-medium">
            In Stock ({product.stockCount} available)
          </p>
        ) : (
          <p className="text-[10px] sm:text-xs text-red-600 font-medium">
            Out of Stock
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
