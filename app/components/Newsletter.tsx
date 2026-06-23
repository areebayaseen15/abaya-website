"use client";
import React, { useState } from "react";
import { Dancing_Script } from "next/font/google";
import { Mail, Send, CheckCircle } from "lucide-react";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fcf8f3",
  border: "#6b4f44",
};

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter your email address");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    // Simulate subscription
    setIsSubmitted(true);
    setEmail("");

    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section
      className="pt-16 pb-16 px-6 md:px-12"
      style={{ backgroundColor: BRAND_COLORS.background }}
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Section Header */}
        <div className="mb-8">
          <h2
            className={`${dancingScript.className} text-4xl md:text-5xl font-bold`}
            style={{ color: BRAND_COLORS.text }}
          >
            Join Our Newsletter
          </h2>
          <p className="text-gray-600 mt-3 max-w-xl mx-auto">
            Subscribe to receive updates on new arrivals, special offers, and exclusive discounts.
            Plus, get 10% off your first order!
          </p>
        </div>

        {/* Newsletter Form */}
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-2xl mx-auto">
          <div className="relative w-full sm:flex-1">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              <Mail size={20} />
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              placeholder="Enter your email address"
              disabled={isSubmitted}
              className={`w-full pl-12 pr-4 py-4 rounded-full border focus:outline-none focus:ring-2 focus:ring-[#6b4f44] transition-all ${
                error ? "border-red-500" : ""
              }`}
              style={{ borderColor: error ? undefined : BRAND_COLORS.border + "40" }}
            />
            {error && (
              <p className="text-red-500 text-xs mt-2 text-left ml-4">{error}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitted}
            className="w-full sm:w-auto bg-[#6b4f44] text-white font-semibold py-4 px-8 rounded-full hover:bg-[#8c6d5d] transition-colors duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed border-none cursor-pointer"
          >
            {isSubmitted ? (
              <>
                <CheckCircle size={18} />
                <span>Subscribed!</span>
              </>
            ) : (
              <>
                <Send size={18} />
                <span>Subscribe</span>
              </>
            )}
          </button>
        </form>

        {/* Success Message */}
        {isSubmitted && (
          <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg inline-block">
            <p className="text-green-800 text-sm flex items-center gap-2">
              <CheckCircle size={16} />
              Thank you for subscribing! Check your inbox for your 10% discount code: <span className="font-bold">WELCOME10</span>
            </p>
          </div>
        )}

        {/* Privacy Note */}
        <p className="text-xs text-gray-500 mt-6">
          By subscribing, you agree to our Privacy Policy. We respect your inbox and never spam.
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
