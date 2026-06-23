"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Dancing_Script } from "next/font/google";
import Header from "../components/header";
import Footer from "../components/Footer";
import { Check, Package, Mail, Truck } from "lucide-react";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fcf8f3",
};

// Generate a dummy order ID
const generateOrderId = () => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `NOR-${timestamp}-${random}`;
};

const ORDER_ID = generateOrderId();
const ORDER_DATE = new Date().toLocaleDateString("en-PK", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export default function OrderSuccessPage() {
  const router = useRouter();

  const handleContinueShopping = () => {
    router.push("/products");
  };

  const handleTrackOrder = () => {
    router.push("/track-order");
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: BRAND_COLORS.background }}>
      <Header />

      {/* Success Content */}
      <div className="pt-24 pb-16 px-6 md:px-12">
        <div className="max-w-2xl mx-auto">

          {/* Success Card */}
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-10 text-center">

            {/* Success Icon */}
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
              <Check size={48} className="text-green-600" />
            </div>

            {/* Heading */}
            <h1
              className={`${dancingScript.className} text-4xl md:text-5xl font-bold mb-4`}
              style={{ color: BRAND_COLORS.text }}
            >
              Order Confirmed!
            </h1>

            <p className="text-gray-600 text-lg mb-8">
              Thank you for your purchase. Your order has been successfully placed.
            </p>

            {/* Order Details Card */}
            <div
              className="bg-[#fcf8f3] rounded-lg p-6 mb-8 text-left"
              style={{ backgroundColor: BRAND_COLORS.background }}
            >
              <div className="space-y-4">
                {/* Order ID */}
                <div className="flex justify-between items-center pb-4 border-b" style={{ borderColor: BRAND_COLORS.text + "20" }}>
                  <span className="text-gray-600">Order ID:</span>
                  <span className="font-bold text-lg" style={{ color: BRAND_COLORS.text }}>
                    {ORDER_ID}
                  </span>
                </div>

                {/* Order Date */}
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Order Date:</span>
                  <span className="font-medium">{ORDER_DATE}</span>
                </div>

                {/* Payment Method */}
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Payment:</span>
                  <span className="font-medium">Cash on Delivery</span>
                </div>

                {/* Order Status */}
                <div className="flex justify-between items-center pt-4 border-t" style={{ borderColor: BRAND_COLORS.text + "20" }}>
                  <span className="text-gray-600">Status:</span>
                  <span className="text-green-600 font-semibold flex items-center gap-2">
                    <Package size={16} />
                    Confirmed
                  </span>
                </div>
              </div>
            </div>

            {/* Next Steps */}
            <div className="text-left mb-8">
              <h3 className="font-semibold text-gray-800 mb-4 text-center">What happens next?</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#6b4f44] text-white flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold">1</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Order Confirmation Email</p>
                    <p className="text-sm text-gray-500">You'll receive a confirmation email shortly</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#6b4f44] text-white flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold">2</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Order Processing</p>
                    <p className="text-sm text-gray-500">We'll prepare your order within 1-2 business days</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#6b4f44] text-white flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold">3</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Shipment</p>
                    <p className="text-sm text-gray-500">Your order will be shipped and you'll receive tracking details</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#6b4f44] text-white flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold">4</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Delivery</p>
                    <p className="text-sm text-gray-500">Expected delivery within 3-5 business days</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleContinueShopping}
                className="bg-[#6b4f44] text-white font-semibold py-3 px-8 rounded-full hover:bg-[#8c6d5d] transition-colors cursor-pointer border-none"
              >
                Continue Shopping
              </button>
              <button
                onClick={handleTrackOrder}
                className="bg-white text-[#6b4f44] font-semibold py-3 px-8 rounded-full border-2 border-[#6b4f44] hover:bg-[#6b4f44] hover:text-white transition-colors cursor-pointer"
              >
                Track Order
              </button>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-8 text-center space-y-4">
            <p className="text-sm text-gray-600">
              A confirmation email has been sent to your registered email address.
            </p>
            <p className="text-xs text-gray-500">
              Need help? Contact us at{" "}
              <a href="mailto:info@noree.com" className="text-[#6b4f44] hover:underline">
                info@noree.com
              </a>
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
