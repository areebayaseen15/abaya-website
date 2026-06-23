"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Dancing_Script } from "next/font/google";
import Header from "../components/header";
import Footer from "../components/Footer";
import { FileText, CheckCircle, AlertCircle } from "lucide-react";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fcf8f3",
};

const TERMS_SECTIONS = [
  {
    title: "Acceptance of Terms",
    content: `By accessing and using the Nooré Abayas website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by these terms, please do not use this website or our services.`,
  },
  {
    title: "Use License",
    content: `Permission is granted to temporarily access the materials (information or software) on Nooré's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
    • Modify or copy the materials
    • Use the materials for any commercial purpose
    • Attempt to decompile or reverse engineer any software
    • Remove any copyright or proprietary notations
    • Transfer the materials to another person`,
  },
  {
    title: "Product Information",
    content: `We strive to provide accurate product descriptions, images, and pricing. However:
    • Actual colors may vary slightly due to monitor settings
    • Product measurements may vary by 1-2 inches
    • Prices are subject to change without notice
    • Product availability is not guaranteed
    • We reserve the right to discontinue any product at any time`,
  },
  {
    title: "Orders & Payment",
    content: `By placing an order, you agree to:
    • Provide accurate and complete information
    • Pay the total amount including applicable taxes and shipping
    • Accept delivery at the provided address
    • Be of legal age to enter into a binding contract

    We reserve the right to refuse or cancel any order for any reason, including but not limited to: product availability, pricing errors, or suspected fraud.`,
  },
  {
    title: "Shipping & Delivery",
    content: `Shipping times are estimates and not guaranteed. We are not responsible for delays caused by:
    • Courier service delays
    • Incorrect or incomplete address provided
    • Customs clearance for international orders
    • Force majeure events (natural disasters, strikes, etc.)

    Risk of loss passes to you upon delivery to the carrier.`,
  },
  {
    title: "Returns & Refunds",
    content: `Our return and refund policy is outlined in our Returns Policy. Key points include:
    • Returns accepted within 7 days of delivery
    • Items must be unworn, unwashed, and in original packaging
    • Refunds processed within 5-7 business days
    • Original shipping charges are non-refundable
    • Custom items and sale items may be final sale

    Please review our full Returns Policy for complete details.`,
  },
  {
    title: "Intellectual Property",
    content: `All content on this website is the property of Nooré Abayas and is protected by copyright and intellectual property laws:
    • Logo, brand name, and designs are trademarks of Nooré
    • Product images and descriptions are our property
    • Website design and code are proprietary
    • Unauthorized use of our intellectual property is prohibited`,
  },
  {
    title: "Limitation of Liability",
    content: `Nooré Abayas shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from:
    • Your use or inability to use our services
    • Any unauthorized access to our servers
    • Any errors or omissions in content
    • Defects in products (beyond our return policy)

    Our total liability shall not exceed the amount you paid for the product giving rise to the claim.`,
  },
  {
    title: "Indemnification",
    content: `You agree to indemnify, defend, and hold harmless Nooré Abayas and its owners, employees, and agents from any claims, liabilities, damages, losses, or expenses (including legal fees) arising from:
    • Your use of our website or services
    • Your violation of these Terms
    • Your violation of any third-party rights`,
  },
  {
    title: "Governing Law",
    content: `These Terms shall be governed by and construed in accordance with the laws of Pakistan. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in Lahore, Pakistan.`,
  },
  {
    title: "Changes to Terms",
    content: `We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting to the website. Your continued use of the website after changes constitutes acceptance of the new terms. Please review these terms periodically.`,
  },
  {
    title: "Contact Information",
    content: `For questions about these Terms & Conditions, please contact us:
    • Email: legal@noree.com
    • Phone: +92 300 1234567
    • Address: Lahore, Pakistan`,
  },
];

export default function TermsConditionsPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen" style={{ backgroundColor: BRAND_COLORS.background }}>
      <Header />

      {/* Page Header */}
      <div className="pt-24 pb-10 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#6b4f44] bg-opacity-10 flex items-center justify-center">
            <FileText size={32} style={{ color: BRAND_COLORS.text }} />
          </div>
          <h1
            className={`${dancingScript.className} text-4xl md:text-6xl font-bold`}
            style={{ color: BRAND_COLORS.text }}
          >
            Terms & Conditions
          </h1>
          <p className="text-gray-600 mt-4 text-lg">
            Last updated: January 1, 2025
          </p>
          <p className="text-gray-600 mt-2 text-sm">
            Please read these terms carefully before using our website or services.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-12 px-6 md:px-12 pb-20">
        <div className="max-w-4xl mx-auto space-y-6">

          {/* Introduction */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="flex items-start gap-4 mb-4">
              <AlertCircle size={28} className="text-[#6b4f44] shrink-0 mt-1" />
              <div>
                <h2 className="font-bold text-gray-800 text-xl mb-2">Important Notice</h2>
                <p className="text-gray-600 leading-relaxed">
                  These Terms & Conditions constitute a legally binding agreement between you and
                  Nooré Abayas. By accessing our website or making a purchase, you acknowledge that
                  you have read, understood, and agree to be bound by these terms.
                </p>
              </div>
            </div>
          </div>

          {/* Terms Sections */}
          {TERMS_SECTIONS.map((section, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-8">
              <div className="flex items-start gap-4 mb-4">
                <CheckCircle size={24} className="text-[#6b4f44] shrink-0 mt-1" />
                <h2 className="font-bold text-gray-800 text-xl">{section.title}</h2>
              </div>
              <div className="text-gray-600 leading-relaxed whitespace-pre-line pl-10">
                {section.content}
              </div>
            </div>
          ))}

          {/* Acceptance Box */}
          <div
            className="bg-[#6b4f44] text-white rounded-lg p-8 text-center"
          >
            <h2 className="font-bold text-xl mb-4">Your Acceptance</h2>
            <p className="mb-6">
              By using the Nooré Abayas website and services, you acknowledge that you have read
              and understood these Terms & Conditions and agree to be bound by them.
            </p>
            <button
              onClick={() => router.push("/products")}
              className="inline-block bg-white text-[#6b4f44] font-semibold py-3 px-8 rounded-full hover:bg-[#f5f5f5] transition-colors cursor-pointer border-none"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
