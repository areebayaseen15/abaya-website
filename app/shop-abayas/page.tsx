"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Dancing_Script } from "next/font/google";
import Header from "../components/header";
import Footer from "../components/Footer";
import { Package } from "lucide-react";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fcf8f3",
};

export default function ShopAbayasPage() {
  const router = useRouter();

  React.useEffect(() => {
    // Redirect to products page with abayas filter
    router.push("/products?category=Abayas");
  }, [router]);

  return (
    <div className="min-h-screen" style={{ backgroundColor: BRAND_COLORS.background }}>
      <Header />

      <div className="pt-24 pb-16 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          {/* Loading Icon */}
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[#6b4f44] bg-opacity-10 flex items-center justify-center animate-pulse">
            <Package size={48} style={{ color: BRAND_COLORS.text }} />
          </div>

          {/* Heading */}
          <h1
            className={`${dancingScript.className} text-4xl md:text-5xl font-bold mb-4`}
            style={{ color: BRAND_COLORS.text }}
          >
            Shop Abayas
          </h1>

          <p className="text-gray-600 text-lg mb-8">
            Redirecting you to our Abayas collection...
          </p>

          {/* Manual Link */}
          <p className="text-sm text-gray-500">
            If you are not redirected automatically,{" "}
            <button
              onClick={() => router.push("/products?category=Abayas")}
              className="text-[#6b4f44] font-medium hover:underline"
            >
              click here
            </button>
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
