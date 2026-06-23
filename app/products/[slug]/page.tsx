"use client";
import React, { useState, useMemo } from "react";
import { Dancing_Script } from "next/font/google";
import { DUMMY_PRODUCTS } from "../../data/products";
import Header from "../../components/header";
import Footer from "../../components/Footer";
import QuantitySelector from "../../components/QuantitySelector";
import { Product } from "@/types/product";
import { Star, Heart, Share2, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { notFound } from "next/navigation";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fcf8f3",
  border: "#6b4f44",
};

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default function SingleProductPage({ params }: ProductPageProps) {
  const resolvedParams = React.use(params);
  
  const product = useMemo(() => {
    return DUMMY_PRODUCTS.find((p) => p.slug === resolvedParams.slug);
  }, [resolvedParams.slug]);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  if (!product) {
    notFound();
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size first");
      return;
    }
    console.log("Added to cart:", {
      product: product.name,
      size: selectedSize,
      quantity,
    });
  };

  const handleImageNext = () => {
    setSelectedImage((prev) => (prev + 1) % product.images.length);
  };

  const handleImagePrev = () => {
    setSelectedImage((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: BRAND_COLORS.background }}>
      <Header />

      {/* Breadcrumb */}
      <div className="pt-24 pb-4 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <nav className="text-sm text-gray-500">
            <ol className="flex items-center gap-2">
              <li><a href="/" className="hover:text-[#6b4f44]">Home</a></li>
              <li>/</li>
              <li><a href="/products" className="hover:text-[#6b4f44]">Products</a></li>
              <li>/</li>
              <li><a href={`/products?category=${product.category}`} className="hover:text-[#6b4f44]">{product.category}</a></li>
              <li>/</li>
              <li className="text-gray-800">{product.name}</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Product Details */}
      <div className="py-8 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Left: Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-[3/4] bg-white rounded-lg overflow-hidden shadow-md">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              
              {/* Navigation Arrows */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={handleImagePrev}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={handleImageNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}

              {/* Discount Badge */}
              {discount > 0 && (
                <span className="absolute top-4 left-4 bg-red-500 text-white text-sm font-semibold px-3 py-1 rounded-full">
                  -{discount}% OFF
                </span>
              )}
            </div>

            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-24 shrink-0 rounded-md overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? "border-[#6b4f44]"
                        : "border-transparent hover:border-gray-300"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info */}
          <div className="space-y-6">
            {/* Category & Title */}
            <div>
              <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">
                {product.category}
              </p>
              <h1
                className={`${dancingScript.className} text-3xl md:text-4xl font-bold`}
                style={{ color: BRAND_COLORS.text }}
              >
                {product.name}
              </h1>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={
                      i < Math.floor(product.rating)
                        ? "fill-[#6b4f44] text-[#6b4f44]"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4">
              <span
                className="text-3xl font-bold"
                style={{ color: BRAND_COLORS.text }}
              >
                Rs. {product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-xl text-gray-400 line-through">
                  Rs. {product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            {/* Stock Status */}
            {product.inStock ? (
              <div className="flex items-center gap-2 text-green-600">
                <Check size={18} />
                <span className="font-medium">In Stock ({product.stockCount} available)</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-red-600">
                <span className="font-medium">Out of Stock</span>
              </div>
            )}

            {/* Description */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Description</h3>
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Size Selector */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-800">Select Size</h3>
                <a href="/size-guide" className="text-sm text-[#6b4f44] hover:underline">
                  Size Guide
                </a>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-14 h-14 rounded-md border-2 font-medium transition-all ${
                      selectedSize === size
                        ? "border-[#6b4f44] bg-[#6b4f44] text-white"
                        : "border-gray-300 text-gray-700 hover:border-[#6b4f44]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {!selectedSize && (
                <p className="text-xs text-red-500 mt-2">Please select a size</p>
              )}
            </div>

            {/* Quantity Selector */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Quantity</h3>
              <QuantitySelector
                quantity={quantity}
                onQuantityChange={setQuantity}
                max={product.stockCount}
                disabled={!product.inStock}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock || !selectedSize}
                className="flex-1 bg-[#6b4f44] text-white font-semibold py-4 px-8 rounded-full hover:bg-[#8c6d5d] transition-colors disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wide"
              >
                Add to Cart
              </button>
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all ${
                  isWishlisted
                    ? "border-[#6b4f44] bg-[#6b4f44] text-white"
                    : "border-[#6b4f44] text-[#6b4f44] hover:bg-[#6b4f44] hover:text-white"
                }`}
                aria-label="Add to wishlist"
              >
                <Heart size={22} className={isWishlisted ? "fill-white" : ""} />
              </button>
              <button
                className="w-14 h-14 rounded-full border-2 border-[#6b4f44] text-[#6b4f44] hover:bg-[#6b4f44] hover:text-white transition-all flex items-center justify-center"
                aria-label="Share"
              >
                <Share2 size={22} />
              </button>
            </div>

            {/* Additional Info */}
            <div className="pt-6 border-t space-y-3 text-sm text-gray-600" style={{ borderColor: BRAND_COLORS.border + "30" }}>
              <div className="flex items-center gap-3">
                <Check size={16} className="text-green-600" />
                <span>Free shipping on orders over Rs. 5,000</span>
              </div>
              <div className="flex items-center gap-3">
                <Check size={16} className="text-green-600" />
                <span>Easy returns within 7 days</span>
              </div>
              <div className="flex items-center gap-3">
                <Check size={16} className="text-green-600" />
                <span>Secure payment options</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
