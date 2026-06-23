"use client";
import React, { useState, useMemo, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Dancing_Script } from "next/font/google";
import { DUMMY_PRODUCTS } from "../data/products";
import ProductCard from "../components/ProductCard";
import Header from "../components/header";
import Footer from "../components/Footer";
import { Product } from "@/types/product";
import { useCart } from "../context/CartContext";
import { SlidersHorizontal } from "lucide-react";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

const CATEGORIES = ["All", "Abayas", "Modest Wear", "Hijabs", "Gift Boxes"];
const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "name", label: "Name: A-Z" },
];

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fcf8f3",
};

function ProductsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addToCart } = useCart();
  
  const initialCategory = searchParams.get("category") || "All";
  const initialSearch = searchParams.get("search") || "";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 60000]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState(initialSearch);

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...DUMMY_PRODUCTS];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (sortBy === "newest") {
      result = result.filter((p) => p.isNew);
    }

    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "featured":
      default:
        result = result.filter((p) => p.isFeatured);
    }

    return result;
  }, [selectedCategory, sortBy, priceRange, searchQuery]);

  const handleAddToCart = (product: Product) => {
    addToCart(product, 1, product.sizes[0]);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    const params = new URLSearchParams(searchParams.toString());
    if (category !== "All") {
      params.set("category", category);
    } else {
      params.delete("category");
    }
    router.push(`/products?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: BRAND_COLORS.background }}>
      <Header />

      {/* Page Header - Reduced padding */}
      <div className="pt-50 pb-8 px-4 sm:px-6 md:px-12" style={{ backgroundColor: BRAND_COLORS.background }}>
        <div className="max-w-7xl mx-auto">
          <h1
            className={`${dancingScript.className} text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center`}
            style={{ color: BRAND_COLORS.text }}
          >
            Shop All Products
          </h1>
          <p className="text-center text-gray-600 mt-3 sm:mt-4 max-w-2xl mx-auto text-sm sm:text-base">
            Explore our complete collection of premium abayas, modest wear, hijabs, and gift boxes.
          </p>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="sticky top-[70px] sm:top-[80px] z-30 bg-white/95 backdrop-blur-sm shadow-sm border-b" style={{ borderColor: BRAND_COLORS.text + "20" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-3">
          <div className="flex items-center justify-between gap-3">
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="lg:hidden flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full border text-sm"
              style={{ borderColor: BRAND_COLORS.text, color: BRAND_COLORS.text }}
            >
              <SlidersHorizontal size={16} />
              <span>Filters</span>
            </button>

            {/* Category Pills (Desktop) */}
            <div className="hidden lg:flex items-center gap-2 flex-wrap">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer border-none ${
                    selectedCategory === category
                      ? "bg-[#6b4f44] text-white"
                      : "bg-white text-gray-600 hover:bg-[#6b4f44] hover:text-white"
                  }`}
                  style={
                    selectedCategory !== category
                      ? { borderColor: BRAND_COLORS.text + "40", borderWidth: "1px" }
                      : {}
                  }
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-xs sm:text-sm text-gray-600 hidden sm:inline">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 sm:px-4 py-2 rounded-full border bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#6b4f44]"
                style={{ borderColor: BRAND_COLORS.text + "40" }}
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Mobile Filters Panel */}
          {isFilterOpen && (
            <div className="lg:hidden mt-3 pt-3 border-t space-y-3" style={{ borderColor: BRAND_COLORS.text + "20" }}>
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">
                  Category
                </label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((category) => (
                    <button
                      key={category}
                      onClick={() => handleCategoryChange(category)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer border-none ${
                        selectedCategory === category
                          ? "bg-[#6b4f44] text-white"
                          : "bg-white text-gray-600 border"
                      }`}
                      style={
                        selectedCategory !== category
                          ? { borderColor: BRAND_COLORS.text + "40", borderWidth: "1px" }
                          : {}
                      }
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Products Grid - 2 columns on mobile */}
      <div className="py-8 sm:py-10 md:py-12 px-4 sm:px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Results Count */}
          <p className="text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6">
            Showing {filteredAndSortedProducts.length} of {DUMMY_PRODUCTS.length} products
            {searchQuery && ` matching "${searchQuery}"`}
          </p>

          {filteredAndSortedProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              {filteredAndSortedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 sm:py-20">
              <p className="text-gray-500 text-sm sm:text-lg">
                No products found matching your criteria.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSortBy("featured");
                  setPriceRange([0, 60000]);
                  setSearchQuery("");
                  router.push("/products");
                }}
                className="mt-4 text-[#6b4f44] font-medium hover:underline bg-transparent border-none cursor-pointer text-sm sm:text-base"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}

function ProductsLoading() {
  const BRAND_COLORS = {
    text: "#6b4f44",
    background: "#fcf8f3",
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: BRAND_COLORS.background }}>
      <Header />
      <div className="pt-32 pb-20 px-6 text-center">
        <p className="text-gray-600">Loading products...</p>
      </div>
      <Footer />
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductsLoading />}>
      <ProductsContent />
    </Suspense>
  );
}
