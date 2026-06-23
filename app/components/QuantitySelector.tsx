"use client";
import React from "react";
import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  quantity: number;
  min?: number;
  max?: number;
  onQuantityChange: (quantity: number) => void;
  disabled?: boolean;
}

const BRAND_COLORS = {
  text: "#6b4f44",
  border: "#6b4f44",
};

const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  min = 1,
  max = 99,
  onQuantityChange,
  disabled = false,
}) => {
  const handleDecrement = () => {
    if (quantity > min && !disabled) {
      onQuantityChange(quantity - 1);
    }
  };

  const handleIncrement = () => {
    if (quantity < max && !disabled) {
      onQuantityChange(quantity + 1);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value) && value >= min && value <= max) {
      onQuantityChange(value);
    }
  };

  return (
    <div className="flex items-center border rounded-full overflow-hidden w-fit" style={{ borderColor: BRAND_COLORS.border + "40" }}>
      <button
        onClick={handleDecrement}
        disabled={disabled || quantity <= min}
        className="w-10 h-10 flex items-center justify-center hover:bg-[#6b4f44] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        style={{ color: BRAND_COLORS.text }}
        aria-label="Decrease quantity"
      >
        <Minus size={18} />
      </button>

      <input
        type="number"
        value={quantity}
        onChange={handleInputChange}
        min={min}
        max={max}
        disabled={disabled}
        className="w-16 text-center bg-transparent focus:outline-none text-sm font-medium"
        style={{ color: BRAND_COLORS.text }}
      />

      <button
        onClick={handleIncrement}
        disabled={disabled || quantity >= max}
        className="w-10 h-10 flex items-center justify-center hover:bg-[#6b4f44] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        style={{ color: BRAND_COLORS.text }}
        aria-label="Increase quantity"
      >
        <Plus size={18} />
      </button>
    </div>
  );
};

export default QuantitySelector;
