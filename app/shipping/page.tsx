"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Dancing_Script } from "next/font/google";
import Header from "../components/header";
import Footer from "../components/Footer";
import { Truck, Package, Clock, Globe, CheckCircle } from "lucide-react";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fcf8f3",
};

const SHIPPING_INFO = [
  {
    icon: <Truck size={32} />,
    title: "Nationwide Shipping",
    description: "We deliver to all major cities and towns across Pakistan with reliable courier partners.",
  },
  {
    icon: <Clock size={32} />,
    title: "Fast Delivery",
    description: "Standard delivery in 3-7 business days. Express delivery available for urgent orders.",
  },
  {
    icon: <Package size={32} />,
    title: "Secure Packaging",
    description: "Every order is carefully packaged to ensure it arrives in perfect condition.",
  },
  {
    icon: <Globe size={32} />,
    title: "International Shipping",
    description: "We ship to select countries including UAE, Saudi Arabia, UK, and USA.",
  },
];

const SHIPPING_RATES = [
  {
    region: "Major Cities (Lahore, Karachi, Islamabad, Rawalpindi)",
    standard: "3-4 business days",
    express: "1-2 business days",
    standardRate: "Rs. 200 (Free above Rs. 5,000)",
    expressRate: "Rs. 500",
  },
  {
    region: "Other Cities",
    standard: "5-7 business days",
    express: "2-3 business days",
    standardRate: "Rs. 250 (Free above Rs. 5,000)",
    expressRate: "Rs. 600",
  },
  {
    region: "Remote Areas",
    standard: "7-10 business days",
    express: "Not Available",
    standardRate: "Rs. 350 (Free above Rs. 5,000)",
    expressRate: "N/A",
  },
];

const INTERNATIONAL_RATES = [
  { country: "UAE & Saudi Arabia", rate: "$25 USD", time: "7-10 business days" },
  { country: "United Kingdom", rate: "£20 GBP", time: "10-14 business days" },
  { country: "USA & Canada", rate: "$30 USD", time: "10-14 business days" },
  { country: "Other Countries", rate: "Contact Us", time: "Varies" },
];

export default function ShippingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen" style={{ backgroundColor: BRAND_COLORS.background }}>
      <Header />

      {/* Page Header */}
      <div className="pt-24 pb-10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <h1
            className={`${dancingScript.className} text-4xl md:text-6xl font-bold`}
            style={{ color: BRAND_COLORS.text }}
          >
            Shipping Information
          </h1>
          <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
            We deliver elegance right to your doorstep. Learn about our shipping options, rates, and delivery times.
          </p>
        </div>
      </div>

      {/* Shipping Features */}
      <div className="py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SHIPPING_INFO.map((info, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md text-center space-y-4"
              >
                <div
                  className="w-16 h-16 mx-auto rounded-full flex items-center justify-center"
                  style={{ backgroundColor: BRAND_COLORS.text + "20", color: BRAND_COLORS.text }}
                >
                  {info.icon}
                </div>
                <h3 className="font-bold text-gray-800">{info.title}</h3>
                <p className="text-gray-600 text-sm">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Domestic Shipping Rates */}
      <div
        className="py-12 px-6 md:px-12"
        style={{ backgroundColor: "#fffaf5" }}
      >
        <div className="max-w-7xl mx-auto">
          <h2
            className={`${dancingScript.className} text-3xl md:text-5xl font-bold text-center mb-4`}
            style={{ color: BRAND_COLORS.text }}
          >
            Domestic Shipping Rates
          </h2>
          <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">
            Free shipping on all orders above Rs. 5,000 across Pakistan!
          </p>

          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-md overflow-hidden">
              <thead style={{ backgroundColor: BRAND_COLORS.text }}>
                <tr className="text-white">
                  <th className="py-4 px-6 text-left font-semibold">Region</th>
                  <th className="py-4 px-6 text-left font-semibold">Standard Delivery</th>
                  <th className="py-4 px-6 text-left font-semibold">Express Delivery</th>
                  <th className="py-4 px-6 text-left font-semibold">Standard Rate</th>
                  <th className="py-4 px-6 text-left font-semibold">Express Rate</th>
                </tr>
              </thead>
              <tbody>
                {SHIPPING_RATES.map((rate, index) => (
                  <tr
                    key={index}
                    className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
                  >
                    <td className="py-4 px-6 font-medium text-gray-800">{rate.region}</td>
                    <td className="py-4 px-6 text-gray-600">{rate.standard}</td>
                    <td className="py-4 px-6 text-gray-600">{rate.express}</td>
                    <td className="py-4 px-6 text-gray-600">{rate.standardRate}</td>
                    <td className="py-4 px-6 text-gray-600">{rate.expressRate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* International Shipping */}
      <div className="py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h2
            className={`${dancingScript.className} text-3xl md:text-5xl font-bold text-center mb-4`}
            style={{ color: BRAND_COLORS.text }}
          >
            International Shipping
          </h2>
          <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">
            We ship to select countries worldwide. Customs duties and taxes may apply.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {INTERNATIONAL_RATES.map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between"
              >
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">{item.country}</h3>
                  <p className="text-gray-600 text-sm mt-1">Delivery: {item.time}</p>
                </div>
                <div
                  className="text-white font-semibold py-2 px-4 rounded-full text-sm"
                  style={{ backgroundColor: BRAND_COLORS.text }}
                >
                  {item.rate}
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-gray-500 mt-8">
            For countries not listed, please contact us at{" "}
            <a href="mailto:support@noree.com" className="text-[#6b4f44] hover:underline">
              support@noree.com
            </a>
          </p>
        </div>
      </div>

      {/* Important Notes */}
      <div
        className="py-12 px-6 md:px-12"
        style={{ backgroundColor: "#fffaf5" }}
      >
        <div className="max-w-4xl mx-auto">
          <h2
            className={`${dancingScript.className} text-3xl md:text-4xl font-bold text-center mb-8`}
            style={{ color: BRAND_COLORS.text }}
          >
            Important Shipping Notes
          </h2>

          <div className="space-y-4">
            {[
              "All orders are processed within 24-48 hours (excluding weekends and holidays).",
              "Delivery times are estimates and may vary during peak seasons or due to unforeseen circumstances.",
              "A valid phone number is required for successful delivery.",
              "Please ensure someone is available to receive the package during delivery hours.",
              "For international orders, customers are responsible for any customs duties or import taxes.",
              "Tracking information will be provided via email and SMS once your order ships.",
            ].map((note, index) => (
              <div key={index} className="flex items-start gap-3 bg-white p-4 rounded-lg shadow-sm">
                <CheckCircle size={20} className="text-green-600 shrink-0 mt-0.5" />
                <p className="text-gray-700">{note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 px-6 md:px-12 text-center">
        <div className="max-w-2xl mx-auto">
          <h2
            className={`${dancingScript.className} text-3xl md:text-4xl font-bold mb-4`}
            style={{ color: BRAND_COLORS.text }}
          >
            Have Shipping Questions?
          </h2>
          <p className="text-gray-600 mb-8">
            Our customer support team is here to assist you with any shipping-related queries.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => router.push("/contact")}
              className="bg-[#6b4f44] text-white font-semibold py-3 px-8 rounded-full hover:bg-[#8c6d5d] transition-colors cursor-pointer border-none"
            >
              Contact Us
            </button>
            <button
              onClick={() => router.push("/faq")}
              className="bg-white text-[#6b4f44] font-semibold py-3 px-8 rounded-full border-2 border-[#6b4f44] hover:bg-[#6b4f44] hover:text-white transition-colors cursor-pointer"
            >
              View FAQ
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
