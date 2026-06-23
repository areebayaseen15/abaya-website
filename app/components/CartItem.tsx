"use client";
import React from "react";
import { CartItem as CartItemType } from "@/types/cart";
import { Trash2 } from "lucide-react";
import QuantitySelector from "./QuantitySelector";

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemove: (itemId: string) => void;
}

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fcf8f3",
};

const CartItem: React.FC<CartItemProps> = ({ item, onUpdateQuantity, onRemove }) => {
  const { product, quantity, selectedSize } = item;

  const itemTotal = product.price * quantity;

  const handleQuantityChange = (newQuantity: number) => {
    onUpdateQuantity(item.id, newQuantity);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 p-4 sm:p-6 bg-white rounded-lg shadow-sm border border-gray-100">
      {/* Product Image */}
      <div className="w-full sm:w-32 h-40 sm:h-32 shrink-0 overflow-hidden rounded-md">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          {/* Product Name */}
          <h3 className="font-semibold text-gray-800 hover:text-[#6b4f44] transition-colors">
            {product.name}
          </h3>

          {/* Size & Category */}
          <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
            <span>Size: <span className="font-medium text-gray-700">{selectedSize}</span></span>
            <span>Category: <span className="font-medium text-gray-700">{product.category}</span></span>
          </div>

          {/* Stock Status */}
          {product.inStock ? (
            <p className="text-xs text-green-600 mt-2">In Stock</p>
          ) : (
            <p className="text-xs text-red-600 mt-2">Out of Stock</p>
          )}
        </div>

        {/* Quantity & Price */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
          {/* Quantity Selector */}
          <QuantitySelector
            quantity={quantity}
            onQuantityChange={handleQuantityChange}
            disabled={!product.inStock}
          />

          {/* Price & Remove */}
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-lg font-bold" style={{ color: BRAND_COLORS.text }}>
                Rs. {itemTotal.toLocaleString()}
              </p>
              {quantity > 1 && (
                <p className="text-xs text-gray-500">
                  Rs. {product.price.toLocaleString()} × {quantity}
                </p>
              )}
            </div>

            {/* Remove Button */}
            <button
              onClick={() => onRemove(item.id)}
              className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
              aria-label="Remove item"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
