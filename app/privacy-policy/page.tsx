"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Dancing_Script } from "next/font/google";
import Header from "../components/header";
import Footer from "../components/Footer";
import { Shield, Lock, Eye, Database, Cookie, Mail } from "lucide-react";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fcf8f3",
};

const PRIVACY_SECTIONS = [
  {
    icon: <Eye size={28} />,
    title: "Information We Collect",
    content: `We collect information that you provide directly to us, including:
    • Name, email address, phone number, and shipping address
    • Payment information (processed securely through third-party providers)
    • Order history and preferences
    • Communication preferences
    • Device and browsing information (cookies, IP address, browser type)`,
  },
  {
    icon: <Database size={28} />,
    title: "How We Use Your Information",
    content: `We use the information we collect to:
    • Process and fulfill your orders
    • Communicate with you about purchases, promotions, and updates
    • Improve our website and customer experience
    • Prevent fraud and enhance security
    • Comply with legal obligations`,
  },
  {
    icon: <Lock size={28} />,
    title: "Data Security",
    content: `We implement appropriate technical and organizational measures to protect your personal information:
    • SSL encryption for all data transmissions
    • Secure payment processing through trusted providers
    • Regular security audits and updates
    • Restricted access to personal information
    • Employee training on data protection`,
  },
  {
    icon: <Cookie size={28} />,
    title: "Cookies & Tracking",
    content: `We use cookies and similar tracking technologies to:
    • Remember your preferences and shopping cart items
    • Analyze website traffic and usage patterns
    • Personalize your browsing experience
    • Serve relevant advertisements

    You can control cookie settings through your browser preferences.`,
  },
  {
    icon: <Mail size={28} />,
    title: "Your Rights",
    content: `You have the right to:
    • Access your personal information
    • Correct inaccurate data
    • Request deletion of your data
    • Opt-out of marketing communications
    • Export your data in a portable format
    • Lodge a complaint with relevant authorities

    To exercise these rights, contact us at privacy@noree.com`,
  },
];

export default function PrivacyPolicyPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen" style={{ backgroundColor: BRAND_COLORS.background }}>
      <Header />

      {/* Page Header */}
      <div className="pt-24 pb-10 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#6b4f44] bg-opacity-10 flex items-center justify-center">
            <Shield size={32} style={{ color: BRAND_COLORS.text }} />
          </div>
          <h1
            className={`${dancingScript.className} text-4xl md:text-6xl font-bold`}
            style={{ color: BRAND_COLORS.text }}
          >
            Privacy Policy
          </h1>
          <p className="text-gray-600 mt-4 text-lg">
            Last updated: January 1, 2025
          </p>
          <p className="text-gray-600 mt-2 text-sm">
            Your privacy is important to us. This policy explains how we collect, use, and protect your personal information.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-12 px-6 md:px-12 pb-20">
        <div className="max-w-4xl mx-auto space-y-8">

          {/* Introduction */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="font-bold text-gray-800 text-xl mb-4">Introduction</h2>
            <p className="text-gray-600 leading-relaxed">
              Welcome to Nooré Abayas ("we," "our," or "us"). We are committed to protecting your privacy
              and ensuring the security of your personal information. This Privacy Policy explains how we
              collect, use, disclose, and safeguard your information when you visit our website or make
              purchases from us.
            </p>
            <p className="text-gray-600 leading-relaxed mt-4">
              By using our website and services, you agree to the collection and use of information in
              accordance with this policy. If you do not agree with our policies and practices, please
              do not use our website.
            </p>
          </div>

          {/* Privacy Sections */}
          {PRIVACY_SECTIONS.map((section, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-8">
              <div className="flex items-start gap-4 mb-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: BRAND_COLORS.text + "20", color: BRAND_COLORS.text }}
                >
                  {section.icon}
                </div>
                <h2 className="font-bold text-gray-800 text-xl">{section.title}</h2>
              </div>
              <div className="text-gray-600 leading-relaxed whitespace-pre-line pl-16">
                {section.content}
              </div>
            </div>
          ))}

          {/* Third-Party Services */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="font-bold text-gray-800 text-xl mb-4">Third-Party Services</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We may share your information with third-party service providers who assist us in operating
              our website and conducting our business, including:
            </p>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-[#6b4f44] font-bold">•</span>
                <span><strong>Payment Processors:</strong> Secure payment handling (Stripe, JazzCash, EasyPaisa)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#6b4f44] font-bold">•</span>
                <span><strong>Shipping Partners:</strong> Order delivery and tracking (TCS, Leopards, PostEx)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#6b4f44] font-bold">•</span>
                <span><strong>Analytics Services:</strong> Website usage analysis (Google Analytics)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#6b4f44] font-bold">•</span>
                <span><strong>Email Services:</strong> Marketing and transactional emails</span>
              </li>
            </ul>
          </div>

          {/* Data Retention */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="font-bold text-gray-800 text-xl mb-4">Data Retention</h2>
            <p className="text-gray-600 leading-relaxed">
              We retain your personal information for as long as necessary to fulfill the purposes outlined
              in this policy, unless a longer retention period is required by law. Typically, we retain
              order information for 7 years for tax and legal purposes. You may request deletion of your
              account and personal information at any time, subject to legal retention requirements.
            </p>
          </div>

          {/* Children's Privacy */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="font-bold text-gray-800 text-xl mb-4">Children's Privacy</h2>
            <p className="text-gray-600 leading-relaxed">
              Our website is not intended for children under 18 years of age. We do not knowingly collect
              personal information from children. If we become aware that we have collected personal
              information from a child without parental consent, we will take steps to delete that information.
            </p>
          </div>

          {/* Policy Changes */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="font-bold text-gray-800 text-xl mb-4">Changes to This Policy</h2>
            <p className="text-gray-600 leading-relaxed">
              We may update this Privacy Policy from time to time to reflect changes in our practices,
              technology, legal requirements, or other factors. We will notify you of any material changes
              by posting the new policy on this page and updating the "Last Updated" date. We encourage
              you to review this policy periodically.
            </p>
          </div>

          {/* Contact Section */}
          <div
            className="bg-[#fffaf5] rounded-lg p-8 text-center"
          >
            <h2 className="font-bold text-gray-800 text-xl mb-4">Contact Us</h2>
            <p className="text-gray-600 mb-6">
              If you have any questions about this Privacy Policy or our data practices, please contact us:
            </p>
            <div className="space-y-2 text-gray-700">
              <p>
                <strong>Email:</strong>{" "}
                <a href="mailto:privacy@noree.com" className="text-[#6b4f44] hover:underline">
                  privacy@noree.com
                </a>
              </p>
              <p>
                <strong>Phone:</strong>{" "}
                <a href="tel:+923001234567" className="text-[#6b4f44] hover:underline">
                  +92 300 1234567
                </a>
              </p>
              <p>
                <strong>Address:</strong> Lahore, Pakistan
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
