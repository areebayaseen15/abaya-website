"use client";
import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Dancing_Script } from "next/font/google";
import Header from "../components/header";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { CartItem as CartItemType } from "@/types/cart";
import { CheckoutFormData, PaymentMethod } from "@/types/order";
import { Check, CreditCard, Truck, Building, Smartphone } from "lucide-react";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fcf8f3",
  border: "#6b4f44",
};

const PAYMENT_METHODS: { id: PaymentMethod; label: string; icon: React.ReactNode }[] = [
  { id: "COD", label: "Cash on Delivery", icon: <Truck size={20} /> },
  { id: "EasyPaisa", label: "EasyPaisa", icon: <Smartphone size={20} /> },
  { id: "JazzCash", label: "JazzCash", icon: <Smartphone size={20} /> },
  { id: "BankTransfer", label: "Bank Transfer", icon: <Building size={20} /> },
];

const CITIES = [
  "Lahore",
  "Karachi",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
  "Peshawar",
  "Quetta",
  "Sialkot",
  "Gujranwala",
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart } = useCart();
  
  const [formData, setFormData] = useState<CheckoutFormData>({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    paymentMethod: "COD",
    transactionId: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const orderTotals = useMemo(() => {
    const subtotal = items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
    const shipping = subtotal > 5000 ? 0 : 200;
    const total = subtotal + shipping;
    return { subtotal, shipping, total };
  }, [items]);

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof CheckoutFormData, string>> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^03\d{9}$/.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Please enter a valid Pakistani phone number (03XXXXXXXXX)";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    if (!formData.city) {
      newErrors.city = "Please select a city";
    }

    if (formData.paymentMethod !== "COD" && !formData.transactionId?.trim()) {
      newErrors.transactionId = "Transaction ID is required for this payment method";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof CheckoutFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handlePaymentMethodChange = (method: PaymentMethod) => {
    setFormData((prev) => ({
      ...prev,
      paymentMethod: method,
      transactionId: method === "COD" ? "" : prev.transactionId,
    }));
    if (errors.transactionId) {
      setErrors((prev) => ({ ...prev, transactionId: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate order submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log("Order submitted:", { formData, items, totals: orderTotals });

    // Clear cart and redirect to order success page
    clearCart();
    router.push("/order-success");
  };

  // Redirect to cart if empty
  if (items.length === 0) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: BRAND_COLORS.background }}>
        <Header />
        <div className="pt-32 pb-20 px-6 text-center">
          <h2 className={`${dancingScript.className} text-3xl font-bold mb-4`} style={{ color: BRAND_COLORS.text }}>
            Your cart is empty
          </h2>
          <p className="text-gray-600 mb-6">Add items to your cart before checking out.</p>
          <button
            onClick={() => router.push("/products")}
            className="bg-[#6b4f44] text-white font-semibold py-3 px-8 rounded-full hover:bg-[#8c6d5d] transition-colors"
          >
            Browse Products
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: BRAND_COLORS.background }}>
      <Header />

      {/* Page Header */}
      <div className="pt-24 pb-8 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h1
            className={`${dancingScript.className} text-4xl md:text-5xl font-bold text-center`}
            style={{ color: BRAND_COLORS.text }}
          >
            Checkout
          </h1>
          <p className="text-center text-gray-600 mt-4">
            Complete your order by filling in the details below
          </p>
        </div>
      </div>

      {/* Checkout Form */}
      <form onSubmit={handleSubmit} className="py-8 px-6 md:px-12 pb-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left: Checkout Form */}
          <div className="lg:col-span-2 space-y-8">

            {/* Contact Information */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2
                className={`${dancingScript.className} text-2xl font-bold mb-6`}
                style={{ color: BRAND_COLORS.text }}
              >
                Contact Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6b4f44] ${
                      errors.fullName ? "border-red-500" : ""
                    }`}
                    style={{ borderColor: errors.fullName ? undefined : BRAND_COLORS.border + "40" }}
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="03XXXXXXXXX"
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6b4f44] ${
                      errors.phone ? "border-red-500" : ""
                    }`}
                    style={{ borderColor: errors.phone ? undefined : BRAND_COLORS.border + "40" }}
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-500 mt-1">{errors.phone}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6b4f44] ${
                      errors.email ? "border-red-500" : ""
                    }`}
                    style={{ borderColor: errors.email ? undefined : BRAND_COLORS.border + "40" }}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Delivery Address */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2
                className={`${dancingScript.className} text-2xl font-bold mb-6`}
                style={{ color: BRAND_COLORS.text }}
              >
                Delivery Address
              </h2>

              <div className="space-y-4">
                {/* Address */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Street Address <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="House #, Street, Area"
                    rows={3}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6b4f44] resize-none ${
                      errors.address ? "border-red-500" : ""
                    }`}
                    style={{ borderColor: errors.address ? undefined : BRAND_COLORS.border + "40" }}
                  />
                  {errors.address && (
                    <p className="text-xs text-red-500 mt-1">{errors.address}</p>
                  )}
                </div>

                {/* City */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    City <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6b4f44] bg-white ${
                      errors.city ? "border-red-500" : ""
                    }`}
                    style={{ borderColor: errors.city ? undefined : BRAND_COLORS.border + "40" }}
                  >
                    <option value="">Select your city</option>
                    {CITIES.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                  {errors.city && (
                    <p className="text-xs text-red-500 mt-1">{errors.city}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2
                className={`${dancingScript.className} text-2xl font-bold mb-6`}
                style={{ color: BRAND_COLORS.text }}
              >
                Payment Method
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PAYMENT_METHODS.map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => handlePaymentMethodChange(method.id)}
                    className={`p-4 rounded-lg border-2 flex items-center gap-3 transition-all ${
                      formData.paymentMethod === method.id
                        ? "border-[#6b4f44] bg-[#6b4f44] text-white"
                        : "border-gray-200 hover:border-[#6b4f44]"
                    }`}
                  >
                    <div className={formData.paymentMethod === method.id ? "text-white" : "text-[#6b4f44]"}>
                      {method.icon}
                    </div>
                    <span className="font-medium">{method.label}</span>
                    {formData.paymentMethod === method.id && (
                      <Check size={18} className="ml-auto" />
                    )}
                  </button>
                ))}
              </div>

              {/* Transaction ID Field for non-COD */}
              {formData.paymentMethod !== "COD" && (
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Transaction ID <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="transactionId"
                    value={formData.transactionId}
                    onChange={handleInputChange}
                    placeholder={`Enter your ${formData.paymentMethod} transaction ID`}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6b4f44] ${
                      errors.transactionId ? "border-red-500" : ""
                    }`}
                    style={{ borderColor: errors.transactionId ? undefined : BRAND_COLORS.border + "40" }}
                  />
                  {errors.transactionId && (
                    <p className="text-xs text-red-500 mt-1">{errors.transactionId}</p>
                  )}
                  <p className="text-xs text-gray-500 mt-2">
                    Please send payment to our account and enter the transaction ID above.
                    We'll confirm your order once payment is verified.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2
                className={`${dancingScript.className} text-2xl font-bold mb-6`}
                style={{ color: BRAND_COLORS.text }}
              >
                Order Summary
              </h2>

              {/* Cart Items */}
              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-16 h-20 rounded overflow-hidden shrink-0">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        Size: {item.selectedSize} × {item.quantity}
                      </p>
                      <p className="text-sm font-semibold" style={{ color: BRAND_COLORS.text }}>
                        Rs. {(item.product.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="border-t" style={{ borderColor: BRAND_COLORS.text + "20" }} />

              {/* Totals */}
              <div className="space-y-3 mt-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-medium">Rs. {orderTotals.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-medium">
                    {orderTotals.shipping === 0 ? (
                      <span className="text-green-600">FREE</span>
                    ) : (
                      `Rs. ${orderTotals.shipping.toLocaleString()}`
                    )}
                  </span>
                </div>

                {/* Divider */}
                <div className="border-t" style={{ borderColor: BRAND_COLORS.text + "20" }} />

                {/* Total */}
                <div className="flex justify-between text-lg font-bold">
                  <span style={{ color: BRAND_COLORS.text }}>Total</span>
                  <span style={{ color: BRAND_COLORS.text }}>
                    Rs. {orderTotals.total.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-6 bg-[#6b4f44] text-white font-semibold py-4 rounded-full hover:bg-[#8c6d5d] transition-colors disabled:opacity-70 disabled:cursor-not-allowed uppercase tracking-wide"
              >
                {isSubmitting ? "Processing..." : "Place Order"}
              </button>

              {/* Trust Badges */}
              <div className="mt-6 space-y-2 text-xs text-gray-500">
                <div className="flex items-center gap-2">
                  <CreditCard size={14} />
                  <span>Secure Payment</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck size={14} />
                  <span>Free shipping over Rs. 5,000</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={14} />
                  <span>Order confirmation via email</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>

      <Footer />
    </div>
  );
}
