"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Dancing_Script } from "next/font/google";
import Header from "../components/header";
import Footer from "../components/Footer";
import { RotateCcw, RefreshCw, ShieldCheck, Clock } from "lucide-react";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fcf8f3",
};

const RETURN_POLICY_POINTS = [
  {
    icon: <RotateCcw size={32} />,
    title: "7-Day Return Window",
    description: "Return any item within 7 days of delivery for a full refund or exchange.",
  },
  {
    icon: <ShieldCheck size={32} />,
    title: "Quality Guarantee",
    description: "If you receive a defective item, we'll replace it free of charge.",
  },
  {
    icon: <RefreshCw size={32} />,
    title: "Easy Exchanges",
    description: "Free size exchanges within 7 days. Subject to availability.",
  },
  {
    icon: <Clock size={32} />,
    title: "Quick Refunds",
    description: "Refunds processed within 5-7 business days after inspection.",
  },
];

export default function ReturnsPage() {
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
            Returns & Exchanges
          </h1>
          <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
            We want you to love your purchase. If you're not completely satisfied, we're here to help.
          </p>
        </div>
      </div>

      {/* Policy Highlights */}
      <div className="py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {RETURN_POLICY_POINTS.map((point, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md text-center space-y-4"
              >
                <div
                  className="w-16 h-16 mx-auto rounded-full flex items-center justify-center"
                  style={{ backgroundColor: BRAND_COLORS.text + "20", color: BRAND_COLORS.text }}
                >
                  {point.icon}
                </div>
                <h3 className="font-bold text-gray-800">{point.title}</h3>
                <p className="text-gray-600 text-sm">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Return Policy Details */}
      <div
        className="py-12 px-6 md:px-12"
        style={{ backgroundColor: "#fffaf5" }}
      >
        <div className="max-w-4xl mx-auto">
          <h2
            className={`${dancingScript.className} text-3xl md:text-5xl font-bold mb-8 text-center`}
            style={{ color: BRAND_COLORS.text }}
          >
            Return Policy Details
          </h2>

          <div className="bg-white rounded-lg shadow-md p-8 space-y-6">
            <div>
              <h3 className="font-bold text-gray-800 text-lg mb-3">Eligibility for Returns</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4f44] font-bold">•</span>
                  Items must be returned within 7 days of delivery date.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4f44] font-bold">•</span>
                  Products must be unworn, unwashed, and in original condition.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4f44] font-bold">•</span>
                  All original tags and packaging must be intact.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4f44] font-bold">•</span>
                  Proof of purchase (order number or receipt) is required.
                </li>
              </ul>
            </div>

            <div className="border-t pt-6" style={{ borderColor: BRAND_COLORS.text + "20" }}>
              <h3 className="font-bold text-gray-800 text-lg mb-3">Non-Returnable Items</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4f44] font-bold">•</span>
                  Items purchased during final sale or clearance events.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4f44] font-bold">•</span>
                  Customized or made-to-order items.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4f44] font-bold">•</span>
                  Intimate wear and undergarments (for hygiene reasons).
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4f44] font-bold">•</span>
                  Gift boxes once opened (unless defective).
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4f44] font-bold">•</span>
                  Items that have been worn, washed, or altered.
                </li>
              </ul>
            </div>

            <div className="border-t pt-6" style={{ borderColor: BRAND_COLORS.text + "20" }}>
              <h3 className="font-bold text-gray-800 text-lg mb-3">How to Initiate a Return</h3>
              <ol className="space-y-3 text-gray-600 list-decimal list-inside">
                <li>Contact our customer support team at{" "}
                  <a href="mailto:support@noree.com" className="text-[#6b4f44] hover:underline">
                    support@noree.com
                  </a>{" "}
                  or call +92 300 1234567 within 7 days of delivery.
                </li>
                <li>Provide your order number and reason for return.</li>
                <li>Our team will verify your request and arrange a pickup within 2-3 business days.</li>
                <li>Once we receive and inspect the item, we'll notify you of the approval.</li>
                <li>Approved refunds will be processed within 5-7 business days.</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Exchange Policy */}
      <div className="py-12 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <h2
            className={`${dancingScript.className} text-3xl md:text-5xl font-bold mb-8 text-center`}
            style={{ color: BRAND_COLORS.text }}
          >
            Exchange Policy
          </h2>

          <div className="bg-white rounded-lg shadow-md p-8 space-y-6">
            <div>
              <h3 className="font-bold text-gray-800 text-lg mb-3">Size Exchanges</h3>
              <p className="text-gray-600 mb-4">
                Need a different size? We offer FREE size exchanges within 7 days of delivery!
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4f44] font-bold">•</span>
                  Contact us within 7 days of delivery to request an exchange.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4f44] font-bold">•</span>
                  Exchanges are subject to availability of the requested size.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4f44] font-bold">•</span>
                  If the size is not available, we can offer a refund or store credit.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4f44] font-bold">•</span>
                  We cover shipping costs for the replacement item.
                </li>
              </ul>
            </div>

            <div className="border-t pt-6" style={{ borderColor: BRAND_COLORS.text + "20" }}>
              <h3 className="font-bold text-gray-800 text-lg mb-3">Exchange Process</h3>
              <ol className="space-y-3 text-gray-600 list-decimal list-inside">
                <li>Request an exchange by contacting our support team.</li>
                <li>Specify the size you'd like to exchange for.</li>
                <li>We'll check availability and confirm your exchange.</li>
                <li>Return the original item using our prepaid shipping label.</li>
                <li>Once received, we'll ship your new size within 2-3 business days.</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Refund Information */}
      <div
        className="py-12 px-6 md:px-12"
        style={{ backgroundColor: "#fffaf5" }}
      >
        <div className="max-w-4xl mx-auto">
          <h2
            className={`${dancingScript.className} text-3xl md:text-5xl font-bold mb-8 text-center`}
            style={{ color: BRAND_COLORS.text }}
          >
            Refund Information
          </h2>

          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-gray-800 text-lg mb-3">Refund Methods</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-[#6b4f44] font-bold">•</span>
                    <strong>Original Payment Method:</strong> Refund credited back to your card/account.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#6b4f44] font-bold">•</span>
                    <strong>Store Credit:</strong> Receive a digital voucher for future purchases.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#6b4f44] font-bold">•</span>
                    <strong>Bank Transfer:</strong> For COD orders, provide bank details for transfer.
                  </li>
                </ul>
              </div>

              <div className="border-t pt-6" style={{ borderColor: BRAND_COLORS.text + "20" }}>
                <h3 className="font-bold text-gray-800 text-lg mb-3">Refund Timeline</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-[#6b4f44] font-bold">•</span>
                    <strong>Inspection:</strong> 2-3 business days after we receive your return.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#6b4f44] font-bold">•</span>
                    <strong>Processing:</strong> 5-7 business days after approval.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#6b4f44] font-bold">•</span>
                    <strong>Bank Credit:</strong> Additional 3-5 business days (varies by bank).
                  </li>
                </ul>
              </div>

              <div className="border-t pt-6" style={{ borderColor: BRAND_COLORS.text + "20" }}>
                <h3 className="font-bold text-gray-800 text-lg mb-3">Shipping Costs</h3>
                <p className="text-gray-600">
                  Original shipping charges are non-refundable unless the return is due to our error
                  (wrong item, defective product, etc.). Return shipping is covered by Nooré for
                  approved returns.
                </p>
              </div>
            </div>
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
            Need Help with a Return?
          </h2>
          <p className="text-gray-600 mb-8">
            Our customer support team is here to make your return or exchange process smooth and hassle-free.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => router.push("/contact")}
              className="bg-[#6b4f44] text-white font-semibold py-3 px-8 rounded-full hover:bg-[#8c6d5d] transition-colors cursor-pointer border-none"
            >
              Contact Us
            </button>
            <button
              onClick={() => router.push("/track-order")}
              className="bg-white text-[#6b4f44] font-semibold py-3 px-8 rounded-full border-2 border-[#6b4f44] hover:bg-[#6b4f44] hover:text-white transition-colors cursor-pointer"
            >
              Track Your Order
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
