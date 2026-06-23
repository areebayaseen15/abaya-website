"use client";
import React, { createContext, useContext, useState, useCallback, useMemo } from "react";
import { CartItem } from "@/types/cart";
import { Product } from "@/types/product";

interface CartContextType {
  items: CartItem[];
  itemCount: number;
  addToCart: (product: Product, quantity?: number, size?: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  getItemId: (product: Product, size: string) => string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const generateItemId = (productId: string, size: string): string => {
  return `${productId}-${size}`;
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const getItemId = useCallback((product: Product, size: string): string => {
    return generateItemId(product.id, size);
  }, []);

  const itemCount = useMemo(() => {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }, [items]);

  const addToCart = useCallback((product: Product, quantity: number = 1, size?: string) => {
    const selectedSize = size || product.sizes[0] || "One Size";
    const itemId = generateItemId(product.id, selectedSize);

    setItems((prev) => {
      const existingItem = prev.find((item) => item.id === itemId);
      
      if (existingItem) {
        return prev.map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      const newItem: CartItem = {
        id: itemId,
        product,
        quantity,
        selectedSize,
      };

      return [...prev, newItem];
    });
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity < 1) {
      return;
    }

    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      )
    );
  }, []);

  const removeFromCart = useCallback((itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        getItemId,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
