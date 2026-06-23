"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Dancing_Script } from "next/font/google";
import Header from "../components/header";
import Footer from "../components/Footer";
import { Package, Search, CheckCircle, Clock, Truck } from "lucide-react";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fcf8f3",
};

type OrderStatus = "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled";

interface OrderTracking {
  orderId: string;
  status: OrderStatus;
  orderDate: string;
  estimatedDelivery: string;
  items: { name: string; quantity: number; size: string }[];
  trackingHistory: { date: string; status: string; location: string }[];
}

// Mock tracking data
const MOCK_TRACKING_DATA: Record<string, OrderTracking> = {
  "NOR-ABC123": {
    orderId: "NOR-ABC123",
    status: "shipped",
    orderDate: "2025-02-20",
    estimatedDelivery: "2025-02-27",
    items: [
      { name: "Classic Black Abaya", quantity: 1, size: "M" },
      { name: "Luxury Chiffon Hijab", quantity: 2, size: "One Size" },
    ],
    trackingHistory: [
      { date: "2025-02-20 10:30 AM", status: "Order Placed", location: "Online" },
      { date: "2025-02-20 02:00 PM", status: "Order Confirmed", location: "Lahore" },
      { date: "2025-02-21 09:00 AM", status: "Processing", location: "Lahore Warehouse" },
      { date: "2025-02-22 11:00 AM", status: "Quality Check Passed", location: "Lahore Warehouse" },
      { date: "2025-02-23 08:00 AM", status: "Shipped", location: "Lahore Distribution Center" },
      { date: "2025-02-24 06:00 PM", status: "In Transit", location: "Karachi Hub" },
    ],
  },
};

const STATUS_ICONS: Record<OrderStatus, React.ReactNode> = {
  pending: <Clock size={24} />,
  confirmed: <CheckCircle size={24} />,
  processing: <Package size={24} />,
  shipped: <Truck size={24} />,
  delivered: <CheckCircle size={24} />,
  cancelled: <Package size={24} />,
};

const STATUS_COLORS: Record<OrderStatus, string> = {
  pending: "#f59e0b",
  confirmed: "#3b82f6",
  processing: "#8b5cf6",
  shipped: "#6b4f44",
  delivered: "#10b981",
  cancelled: "#ef4444",
};

const STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export default function TrackOrderPage() {
  const router = useRouter();
  const [orderId, setOrderId] = useState("");
  const [trackingData, setTrackingData] = useState<OrderTracking | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleTrackOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      const data = MOCK_TRACKING_DATA[orderId.toUpperCase()];
      if (data) {
        setTrackingData(data);
      } else {
        setError("Order not found. Please check your order ID and try again.");
        setTrackingData(null);
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleDemoFill = () => {
    setOrderId("NOR-ABC123");
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: BRAND_COLORS.background }}>
      <Header />

      {/* Page Header */}
      <div className="pt-24 pb-10 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#6b4f44] bg-opacity-10 flex items-center justify-center">
            <Package size={32} style={{ color: BRAND_COLORS.text }} />
          </div>
          <h1
            className={`${dancingScript.className} text-4xl md:text-6xl font-bold`}
            style={{ color: BRAND_COLORS.text }}
          >
            Track Your Order
          </h1>
          <p className="text-gray-600 mt-4 text-lg">
            Enter your order ID to track the status of your delivery in real-time.
          </p>
        </div>
      </div>

      {/* Tracking Form */}
      <div className="py-8 px-6 md:px-12">
        <div className="max-w-xl mx-auto">
          <form onSubmit={handleTrackOrder} className="bg-white rounded-lg shadow-md p-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Order ID
            </label>
            <div className="flex gap-3 mb-4">
              <input
                type="text"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value.toUpperCase())}
                placeholder="Enter Order ID (e.g., NOR-ABC123)"
                className="flex-1 px-4 py-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-[#6b4f44] uppercase"
                style={{ borderColor: BRAND_COLORS.text + "40" }}
              />
              <button
                type="submit"
                disabled={isLoading || !orderId.trim()}
                className="bg-[#6b4f44] text-white font-semibold py-3 px-6 rounded-full hover:bg-[#8c6d5d] transition-colors disabled:opacity-70 flex items-center gap-2 border-none cursor-pointer"
              >
                {isLoading ? (
                  "Tracking..."
                ) : (
                  <>
                    <Search size={18} />
                    Track
                  </>
                )}
              </button>
            </div>
            <button
              type="button"
              onClick={handleDemoFill}
              className="text-sm text-[#6b4f44] hover:underline bg-transparent border-none cursor-pointer p-0"
            >
              Try demo order ID: NOR-ABC123
            </button>

            {error && (
              <p className="text-red-500 text-sm mt-4">{error}</p>
            )}
          </form>
        </div>
      </div>

      {/* Tracking Results */}
      {trackingData && (
        <div className="py-8 px-6 md:px-12 pb-20">
          <div className="max-w-4xl mx-auto space-y-8">

            {/* Order Summary */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-bold text-gray-800 text-xl">Order {trackingData.orderId}</h2>
                  <p className="text-gray-500 text-sm">Placed on {new Date(trackingData.orderDate).toLocaleDateString()}</p>
                </div>
                <div
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-white font-medium"
                  style={{ backgroundColor: STATUS_COLORS[trackingData.status] }}
                >
                  {STATUS_ICONS[trackingData.status]}
                  {STATUS_LABELS[trackingData.status]}
                </div>
              </div>

              {/* Order Items */}
              <div className="border-t pt-4" style={{ borderColor: BRAND_COLORS.text + "20" }}>
                <h3 className="font-semibold text-gray-700 mb-3">Order Items</h3>
                <div className="space-y-3">
                  {trackingData.items.map((item, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="w-16 h-20 bg-gray-100 rounded overflow-hidden">
                        <img
                          src="/images/product-placeholder.jpg"
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-800">{item.name}</p>
                        <p className="text-sm text-gray-500">Size: {item.size} × {item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Estimated Delivery */}
              <div className="border-t mt-4 pt-4 flex items-center gap-3" style={{ borderColor: BRAND_COLORS.text + "20" }}>
                <Truck size={20} className="text-[#6b4f44]" />
                <div>
                  <p className="text-sm text-gray-600">Estimated Delivery</p>
                  <p className="font-semibold text-gray-800">
                    {new Date(trackingData.estimatedDelivery).toLocaleDateString("en-PK", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </div>

            {/* Tracking Timeline */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="font-bold text-gray-800 text-xl mb-6">Tracking History</h3>
              <div className="relative">
                {/* Timeline Line */}
                <div
                  className="absolute left-6 top-0 bottom-0 w-0.5"
                  style={{ backgroundColor: BRAND_COLORS.text + "30" }}
                />

                {/* Timeline Items */}
                <div className="space-y-6">
                  {trackingData.trackingHistory.map((event, index) => (
                    <div key={index} className="relative flex gap-4">
                      {/* Dot */}
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 z-10"
                        style={{ backgroundColor: BRAND_COLORS.text }}
                      >
                        <CheckCircle size={20} className="text-white" />
                      </div>

                      {/* Content */}
                      <div className="flex-1 pt-2">
                        <p className="font-semibold text-gray-800">{event.status}</p>
                        <p className="text-sm text-gray-500">{event.location}</p>
                        <p className="text-xs text-gray-400 mt-1">
                          {new Date(event.date).toLocaleString("en-PK", {
                            dateStyle: "medium",
                            timeStyle: "short",
                          })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Help Section */}
            <div
              className="bg-[#fffaf5] rounded-lg p-6 text-center"
            >
              <h3 className="font-bold text-gray-800 mb-2">Need Help?</h3>
              <p className="text-gray-600 text-sm mb-4">
                If you have any questions about your order, please contact our customer support.
              </p>
              <button
                onClick={() => router.push("/contact")}
                className="inline-block bg-[#6b4f44] text-white font-semibold py-2 px-6 rounded-full hover:bg-[#8c6d5d] transition-colors text-sm cursor-pointer border-none"
              >
                Contact Support
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Info Section */}
      {!trackingData && !error && (
        <div className="py-12 px-6 md:px-12">
          <div className="max-w-4xl mx-auto">
            <h2
              className={`${dancingScript.className} text-3xl md:text-4xl font-bold text-center mb-8`}
              style={{ color: BRAND_COLORS.text }}
            >
              Order Status Guide
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  status: "Pending",
                  color: "#f59e0b",
                  description: "Your order has been placed and is awaiting confirmation.",
                },
                {
                  status: "Confirmed",
                  color: "#3b82f6",
                  description: "Your order has been confirmed and is being prepared.",
                },
                {
                  status: "Processing",
                  color: "#8b5cf6",
                  description: "Your order is being packed and prepared for shipment.",
                },
                {
                  status: "Shipped",
                  color: "#6b4f44",
                  description: "Your order is on its way to you.",
                },
                {
                  status: "Delivered",
                  color: "#10b981",
                  description: "Your order has been successfully delivered.",
                },
                {
                  status: "Cancelled",
                  color: "#ef4444",
                  description: "Your order has been cancelled.",
                },
              ].map((item) => (
                <div
                  key={item.status}
                  className="bg-white p-6 rounded-lg shadow-md flex items-start gap-4"
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: item.color }}
                  >
                    <CheckCircle size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{item.status}</h3>
                    <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
