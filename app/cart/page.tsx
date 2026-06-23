"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Dancing_Script } from "next/font/google";
import Header from "../components/header";
import Footer from "../components/Footer";
import CartItem from "../components/CartItem";
import { useCart } from "../context/CartContext";
import { DUMMY_PRODUCTS } from "../data/products";
import { ShoppingBag, Trash2, ArrowRight } from "lucide-react";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fcf8f3",
};

export default function CartPage() {
  const router = useRouter();
  const { items, updateQuantity, removeFromCart, clearCart } = useCart();

  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    updateQuantity(itemId, newQuantity);
  };

  const handleRemoveItem = (itemId: string) => {
    removeFromCart(itemId);
  };

  const cartTotals = React.useMemo(() => {
    const subtotal = items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
    const shipping = subtotal > 5000 ? 0 : 200;
    const total = subtotal + shipping;
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

    return { subtotal, shipping, total, itemCount };
  }, [items]);

  const handleProceedToCheckout = () => {
    router.push("/checkout");
  };

  const handleContinueShopping = () => {
    router.push("/products");
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: BRAND_COLORS.background }}>
      <Header />

      {/* Page Header */}
      <div className="pt-24 pb-10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h1
            className={`${dancingScript.className} text-4xl md:text-5xl font-bold text-center`}
            style={{ color: BRAND_COLORS.text }}
          >
            Shopping Cart
          </h1>
          {items.length > 0 && (
            <p className="text-center text-gray-600 mt-4">
              {cartTotals.itemCount} item{cartTotals.itemCount !== 1 ? "s" : ""} in your cart
            </p>
          )}
        </div>
      </div>

      {/* Cart Content */}
      <div className="py-8 px-6 md:px-12 pb-20">
        <div className="max-w-7xl mx-auto">
          {items.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemove={handleRemoveItem}
                  />
                ))}

                {/* Continue Shopping Button */}
                <div className="flex gap-4 pt-4">
                  <button
                    onClick={handleContinueShopping}
                    className="flex items-center gap-2 text-[#6b4f44] font-medium hover:underline"
                  >
                    <ArrowRight size={18} className="rotate-180" />
                    Continue Shopping
                  </button>
                  <button
                    onClick={clearCart}
                    className="flex items-center gap-2 text-red-500 font-medium hover:underline"
                  >
                    <Trash2 size={18} />
                    Clear Cart
                  </button>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                  <h2
                    className={`${dancingScript.className} text-2xl font-bold mb-6`}
                    style={{ color: BRAND_COLORS.text }}
                  >
                    Order Summary
                  </h2>

                  <div className="space-y-4">
                    {/* Subtotal */}
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal ({cartTotals.itemCount} items)</span>
                      <span className="font-medium">Rs. {cartTotals.subtotal.toLocaleString()}</span>
                    </div>

                    {/* Shipping */}
                    <div className="flex justify-between text-gray-600">
                      <span>Shipping</span>
                      <span className="font-medium">
                        {cartTotals.shipping === 0 ? (
                          <span className="text-green-600">FREE</span>
                        ) : (
                          `Rs. ${cartTotals.shipping.toLocaleString()}`
                        )}
                      </span>
                    </div>

                    {cartTotals.shipping === 0 && (
                      <p className="text-xs text-green-600 bg-green-50 p-2 rounded">
                        ✓ You've qualified for free shipping!
                      </p>
                    )}

                    {/* Discount */}
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span className="font-medium">- Rs. 0</span>
                    </div>

                    {/* Divider */}
                    <div className="border-t" style={{ borderColor: BRAND_COLORS.text + "20" }} />

                    {/* Total */}
                    <div className="flex justify-between text-lg font-bold">
                      <span style={{ color: BRAND_COLORS.text }}>Total</span>
                      <span style={{ color: BRAND_COLORS.text }}>
                        Rs. {cartTotals.total.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Promo Code */}
                  <div className="mt-6 pt-6 border-t" style={{ borderColor: BRAND_COLORS.text + "20" }}>
                    <label className="text-sm font-semibold text-gray-700 mb-2 block">
                      Promo Code
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Enter code"
                        className="flex-1 px-4 py-2 border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#6b4f44]"
                        style={{ borderColor: BRAND_COLORS.text + "40" }}
                      />
                      <button className="px-4 py-2 bg-[#6b4f44] text-white rounded-full text-sm font-medium hover:bg-[#8c6d5d] transition-colors">
                        Apply
                      </button>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <button
                    onClick={handleProceedToCheckout}
                    className="w-full mt-6 bg-[#6b4f44] text-white font-semibold py-4 rounded-full hover:bg-[#8c6d5d] transition-colors uppercase tracking-wide"
                  >
                    Proceed to Checkout
                  </button>

                  {/* Trust Badges */}
                  <div className="mt-6 space-y-2 text-xs text-gray-500">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      <span>Secure Checkout</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      <span>Free shipping over Rs. 5,000</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      <span>Easy returns within 7 days</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Empty Cart State */
            <div className="text-center py-20">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[#6b4f44] bg-opacity-10 flex items-center justify-center">
                <ShoppingBag size={48} style={{ color: BRAND_COLORS.text }} />
              </div>
              <h2
                className={`${dancingScript.className} text-3xl font-bold mb-4`}
                style={{ color: BRAND_COLORS.text }}
              >
                Your cart is empty
              </h2>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                Looks like you haven't added anything to your cart yet.
                Start exploring our beautiful collection of abayas!
              </p>
              <button
                onClick={handleContinueShopping}
                className="inline-block bg-[#6b4f44] text-white font-semibold py-3 px-10 rounded-full hover:bg-[#8c6d5d] transition-colors"
              >
                Start Shopping
              </button>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
