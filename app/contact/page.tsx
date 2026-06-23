"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Dancing_Script } from "next/font/google";
import Header from "../components/header";
import Footer from "../components/Footer";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fcf8f3",
  border: "#6b4f44",
};

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

const CONTACT_INFO = [
  {
    icon: <Mail size={24} />,
    title: "Email Us",
    details: ["info@noree.com", "support@noree.com"],
    href: "mailto:info@noree.com",
  },
  {
    icon: <Phone size={24} />,
    title: "Call Us",
    details: ["+92 300 1234567", "+92 42 12345678"],
    href: "tel:+923001234567",
  },
  {
    icon: <MapPin size={24} />,
    title: "Visit Us",
    details: ["123 Fashion Street", "Gulberg III, Lahore", "Pakistan"],
    href: "#",
  },
  {
    icon: <Clock size={24} />,
    title: "Business Hours",
    details: ["Mon - Sat: 10:00 AM - 8:00 PM", "Sunday: Closed"],
    href: "#",
  },
];

const FAQS = [
  {
    question: "What are your shipping options?",
    answer: "We offer standard shipping (3-5 business days) and express shipping (1-2 business days) across Pakistan. International shipping is available to select countries.",
  },
  {
    question: "What is your return policy?",
    answer: "We accept returns within 7 days of delivery. Items must be unworn, unwashed, and in original packaging with tags attached.",
  },
  {
    question: "How do I track my order?",
    answer: "Once your order ships, you'll receive a tracking number via email and SMS. You can also track your order from the 'Track Order' page on our website.",
  },
  {
    question: "Do you offer custom sizes?",
    answer: "Yes! We offer custom tailoring for an additional fee. Contact us at support@noree.com with your measurements.",
  },
];

export default function ContactPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^03\d{9}$/.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Please enter a valid Pakistani phone number";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log("Contact form submitted:", formData);
    setIsSubmitted(true);
    setIsSubmitting(false);
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });

    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleNavigation = (href: string) => {
    if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
      return;
    }
    router.push(href);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: BRAND_COLORS.background }}>
      <Header />

      {/* Page Header */}
      <div className="pt-50 pb-10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <h1
            className={`${dancingScript.className} text-4xl md:text-6xl font-bold`}
            style={{ color: BRAND_COLORS.text }}
          >
            Contact Us
          </h1>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
            Have a question or need assistance? We're here to help.
            Reach out to us and we'll respond as soon as possible.
          </p>
        </div>
      </div>

      {/* Contact Info Cards */}
      <div className="py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CONTACT_INFO.map((info, index) => (
              <a
                key={index}
                href={info.href}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center space-y-4"
              >
                <div
                  className="w-14 h-14 mx-auto rounded-full flex items-center justify-center"
                  style={{ backgroundColor: BRAND_COLORS.text + "20", color: BRAND_COLORS.text }}
                >
                  {info.icon}
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{info.title}</h3>
                  {info.details.map((detail, i) => (
                    <p key={i} className="text-gray-600 text-sm mt-1">
                      {detail}
                    </p>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Form & Map Section */}
      <div className="py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Contact Form */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2
                className={`${dancingScript.className} text-3xl font-bold mb-6`}
                style={{ color: BRAND_COLORS.text }}
              >
                Send Us a Message
              </h2>

              {isSubmitted && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
                  <CheckCircle size={20} className="text-green-600" />
                  <p className="text-green-800 text-sm">
                    Thank you! Your message has been sent successfully. We'll get back to you soon.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6b4f44] ${
                      errors.name ? "border-red-500" : ""
                    }`}
                    style={{ borderColor: errors.name ? undefined : BRAND_COLORS.border + "40" }}
                  />
                  {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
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
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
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
                  {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6b4f44] bg-white ${
                      errors.subject ? "border-red-500" : ""
                    }`}
                    style={{ borderColor: errors.subject ? undefined : BRAND_COLORS.border + "40" }}
                  >
                    <option value="">Select a subject</option>
                    <option value="order">Order Inquiry</option>
                    <option value="product">Product Question</option>
                    <option value="shipping">Shipping & Delivery</option>
                    <option value="return">Returns & Exchanges</option>
                    <option value="custom">Custom Order</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject}</p>}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="How can we help you?"
                    rows={5}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6b4f44] resize-none ${
                      errors.message ? "border-red-500" : ""
                    }`}
                    style={{ borderColor: errors.message ? undefined : BRAND_COLORS.border + "40" }}
                  />
                  {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#6b4f44] text-white font-semibold py-4 rounded-full hover:bg-[#8c6d5d] transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 border-none cursor-pointer"
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Map & Additional Info */}
            <div className="space-y-8">
              {/* Map Placeholder */}
              <div className="bg-white rounded-lg shadow-md overflow-hidden h-80">
                <div
                  className="w-full h-full flex items-center justify-center"
                  style={{ backgroundColor: BRAND_COLORS.text + "10" }}
                >
                  <div className="text-center space-y-2">
                    <MapPin size={48} style={{ color: BRAND_COLORS.text }} className="mx-auto" />
                    <p className="text-gray-600">Interactive Map</p>
                    <p className="text-sm text-gray-500">Lahore, Pakistan</p>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="font-bold text-gray-800 mb-4">Quick Links</h3>
                <ul className="space-y-2">
                  {[
                    { label: "FAQs", href: "/faq" },
                    { label: "Shipping Information", href: "/shipping" },
                    { label: "Returns & Exchanges", href: "/returns" },
                    { label: "Size Guide", href: "/size-guide" },
                    { label: "Track Your Order", href: "/track-order" },
                  ].map((link, index) => (
                    <li key={index}>
                      <button
                        onClick={() => handleNavigation(link.href)}
                        className="text-[#6b4f44] hover:underline text-sm bg-transparent border-none cursor-pointer p-0"
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Social Media */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="font-bold text-gray-800 mb-4">Follow Us</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Stay connected with us on social media for the latest updates,
                  new arrivals, and exclusive offers.
                </p>
                <div className="flex gap-3">
                  {["Facebook", "Instagram", "Twitter", "Pinterest"].map((social) => (
                    <a
                      key={social}
                      href="#"
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-medium hover:opacity-80 transition-opacity"
                      style={{ backgroundColor: BRAND_COLORS.text }}
                    >
                      {social.charAt(0)}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div
        className="py-16 px-6 md:px-12"
        style={{ backgroundColor: "#fffaf5" }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className={`${dancingScript.className} text-3xl md:text-5xl font-bold mb-4`}
              style={{ color: BRAND_COLORS.text }}
            >
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600">
              Quick answers to common questions about our products and services.
            </p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => (
              <details
                key={index}
                className="bg-white rounded-lg shadow-md group"
              >
                <summary className="p-6 cursor-pointer font-semibold text-gray-800 flex items-center justify-between">
                  {faq.question}
                  <span className="ml-4 text-[#6b4f44] transform group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <div className="px-6 pb-6 text-gray-600">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
