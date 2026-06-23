"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Dancing_Script } from "next/font/google";
import Header from "../components/header";
import Footer from "../components/Footer";
import { HelpCircle, ChevronDown } from "lucide-react";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fcf8f3",
};

const FAQS = [
  {
    category: "General",
    questions: [
      {
        question: "What is Nooré?",
        answer: "Nooré is a premium abaya brand dedicated to providing elegant, modest fashion that combines traditional values with contemporary design. We offer a wide range of abayas, modest wear, hijabs, and gift boxes.",
      },
      {
        question: "Where are you located?",
        answer: "Our headquarters are in Lahore, Pakistan. We ship nationwide and offer international shipping to select countries.",
      },
      {
        question: "Do you have a physical store?",
        answer: "Currently, we operate online. However, we're working on opening flagship stores in major cities soon.",
      },
    ],
  },
  {
    category: "Orders & Payment",
    questions: [
      {
        question: "How do I place an order?",
        answer: "Simply browse our collection, select your desired products, choose size and quantity, and add them to your cart. Proceed to checkout, fill in your details, and confirm your order.",
      },
      {
        question: "What payment methods do you accept?",
        answer: "We accept Cash on Delivery (COD), EasyPaisa, JazzCash, and Bank Transfer. All payment methods are secure and reliable.",
      },
      {
        question: "Can I modify or cancel my order?",
        answer: "You can modify or cancel your order within 24 hours of placing it. After that, the order enters processing and cannot be changed. Contact us at support@noree.com for assistance.",
      },
      {
        question: "Will I receive an order confirmation?",
        answer: "Yes! You'll receive an order confirmation email and SMS immediately after placing your order, and another when your order ships.",
      },
    ],
  },
  {
    category: "Shipping & Delivery",
    questions: [
      {
        question: "What are your shipping charges?",
        answer: "We offer FREE shipping on orders above Rs. 5,000. For orders below Rs. 5,000, a flat shipping fee of Rs. 200 applies.",
      },
      {
        question: "How long does delivery take?",
        answer: "Standard delivery takes 3-5 business days for major cities and 5-7 business days for remote areas. Express delivery (1-2 business days) is available for an additional charge.",
      },
      {
        question: "Do you ship internationally?",
        answer: "Yes, we ship to select countries including UAE, Saudi Arabia, UK, and USA. International shipping charges and delivery times vary by location.",
      },
      {
        question: "How can I track my order?",
        answer: "Once your order ships, you'll receive a tracking number via email and SMS. You can also track your order from the 'Track Order' page on our website.",
      },
    ],
  },
  {
    category: "Returns & Exchanges",
    questions: [
      {
        question: "What is your return policy?",
        answer: "We accept returns within 7 days of delivery. Items must be unworn, unwashed, and in original packaging with all tags intact.",
      },
      {
        question: "How do I initiate a return?",
        answer: "Contact us at support@noree.com or call +92 300 1234567 with your order number and reason for return. We'll arrange a pickup and process your refund or exchange.",
      },
      {
        question: "Can I exchange for a different size?",
        answer: "Yes! We offer free size exchanges within 7 days of delivery, subject to availability. If the size you want is not available, we can process a refund or store credit.",
      },
      {
        question: "How long does a refund take?",
        answer: "Refunds are processed within 5-7 business days after we receive and inspect the returned item. The amount will be credited to your original payment method or as store credit.",
      },
    ],
  },
  {
    category: "Products & Sizing",
    questions: [
      {
        question: "How do I know which size to order?",
        answer: "Refer to our Size Guide page for detailed measurements. If you're between sizes, we recommend sizing up for a more comfortable fit.",
      },
      {
        question: "Do you offer custom tailoring?",
        answer: "Yes! We offer custom tailoring for an additional fee. Contact us at support@noree.com with your measurements and requirements.",
      },
      {
        question: "Are the colors exactly as shown in pictures?",
        answer: "We strive to represent colors accurately. However, slight variations may occur due to lighting and screen settings. If you have concerns, contact us for more details.",
      },
      {
        question: "How do I care for my abaya?",
        answer: "Care instructions vary by fabric. Generally, we recommend gentle hand wash or dry clean for embroidered pieces. Always check the care label on your specific item.",
      },
    ],
  },
];

export default function FAQPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen" style={{ backgroundColor: BRAND_COLORS.background }}>
      <Header />

      {/* Page Header */}
      <div className="pt-24 pb-10 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#6b4f44] bg-opacity-10 flex items-center justify-center">
            <HelpCircle size={32} style={{ color: BRAND_COLORS.text }} />
          </div>
          <h1
            className={`${dancingScript.className} text-4xl md:text-6xl font-bold`}
            style={{ color: BRAND_COLORS.text }}
          >
            Frequently Asked Questions
          </h1>
          <p className="text-gray-600 mt-4 text-lg">
            Find answers to common questions about our products, services, and policies.
          </p>
        </div>
      </div>

      {/* FAQ Sections */}
      <div className="py-12 px-6 md:px-12 pb-20">
        <div className="max-w-4xl mx-auto space-y-12">
          {FAQS.map((section, sectionIndex) => (
            <div key={sectionIndex}>
              <h2
                className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b-2"
                style={{ borderColor: BRAND_COLORS.text + "40" }}
              >
                {section.category}
              </h2>
              <div className="space-y-4">
                {section.questions.map((faq, faqIndex) => (
                  <details
                    key={faqIndex}
                    className="bg-white rounded-lg shadow-md group"
                  >
                    <summary className="p-6 cursor-pointer font-semibold text-gray-800 flex items-center justify-between">
                      {faq.question}
                      <ChevronDown
                        size={20}
                        className="text-[#6b4f44] transform group-open:rotate-180 transition-transform"
                      />
                    </summary>
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact CTA */}
      <div
        className="py-16 px-6 md:px-12 text-center"
        style={{ backgroundColor: "#fffaf5" }}
      >
        <div className="max-w-2xl mx-auto">
          <h2
            className={`${dancingScript.className} text-3xl md:text-4xl font-bold mb-4`}
            style={{ color: BRAND_COLORS.text }}
          >
            Still Have Questions?
          </h2>
          <p className="text-gray-600 mb-8">
            Our customer support team is here to help. Reach out to us anytime!
          </p>
          <button
            onClick={() => router.push("/contact")}
            className="inline-block bg-[#6b4f44] text-white font-semibold py-3 px-8 rounded-full hover:bg-[#8c6d5d] transition-colors cursor-pointer border-none"
          >
            Contact Us
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
