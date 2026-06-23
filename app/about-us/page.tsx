"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Dancing_Script, Playfair_Display } from "next/font/google";
import Header from "../components/header";
import Footer from "../components/Footer";
import { Heart, Star, Award, Users } from "lucide-react";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  weight: "700",
  subsets: ["latin"],
});

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fcf8f3",
};

const VALUES = [
  {
    icon: <Heart size={32} />,
    title: "Crafted with Love",
    description: "Every abaya is made with care, attention to detail, and a passion for modest fashion excellence.",
  },
  {
    icon: <Star size={32} />,
    title: "Premium Quality",
    description: "We source only the finest fabrics and materials to ensure comfort, durability, and elegance.",
  },
  {
    icon: <Award size={32} />,
    title: "Timeless Design",
    description: "Our designs blend traditional modest wear with contemporary styles for the modern woman.",
  },
  {
    icon: <Users size={32} />,
    title: "Customer First",
    description: "Your satisfaction is our priority. We're here to support you every step of the way.",
  },
];

const TEAM_MEMBERS = [
  {
    name: "Fatima Ahmed",
    role: "Founder & Creative Director",
    image: "/images/team/fatima.jpg",
  },
  {
    name: "Ayesha Khan",
    role: "Head of Design",
    image: "/images/team/ayesha.jpg",
  },
  {
    name: "Mariam Hassan",
    role: "Quality Assurance Lead",
    image: "/images/team/mariam.jpg",
  },
];

export default function AboutUsPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen" style={{ backgroundColor: BRAND_COLORS.background }}>
      <Header />

      {/* Hero Section */}
      <div className="pt-50 pb-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Image */}
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/images/about-hero.jpg"
                  alt="About Nooré"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative element */}
              <div
                className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full opacity-20"
                style={{ backgroundColor: BRAND_COLORS.text }}
              />
            </div>

            {/* Right: Content */}
            <div className="space-y-6">
              <h1
                className={`${dancingScript.className} text-4xl md:text-6xl font-bold`}
                style={{ color: BRAND_COLORS.text }}
              >
                About Nooré
              </h1>

              <p className="text-gray-600 text-lg leading-relaxed">
                Welcome to <span className="font-semibold" style={{ color: BRAND_COLORS.text }}>Nooré Abayas</span>,
                where elegance meets modesty. Founded with a vision to celebrate the beauty of modest fashion,
                Nooré has become a trusted name for women who seek sophistication without compromise.
              </p>

              <p className="text-gray-600 text-lg leading-relaxed">
                Our journey began with a simple belief: that modest clothing can be both stylish and comfortable.
                Today, we continue to honor that belief through every stitch, every design, and every piece we create.
              </p>

              <div className="pt-4">
                <button
                  onClick={() => router.push("/products")}
                  className="inline-block bg-[#6b4f44] text-white font-semibold py-3 px-8 rounded-full hover:bg-[#8c6d5d] transition-colors cursor-pointer border-none"
                >
                  Explore Collection
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Story Section */}
      <div
        className="py-16 px-6 md:px-12"
        style={{ backgroundColor: "#fffaf5" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className={`${dancingScript.className} text-3xl md:text-5xl font-bold mb-4`}
              style={{ color: BRAND_COLORS.text }}
            >
              Our Story
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              From a small passion project to a beloved brand, our journey has been driven by
              one goal: to empower women through beautiful modest fashion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                year: "2020",
                title: "The Beginning",
                description: "Nooré was born from a desire to create abayas that reflect both faith and fashion.",
              },
              {
                year: "2022",
                title: "Growing Together",
                description: "Our community expanded as more women discovered and loved our designs.",
              },
              {
                year: "2024",
                title: "Looking Ahead",
                description: "We continue to innovate, bringing you fresh collections while staying true to our roots.",
              },
            ].map((item, index) => (
              <div key={index} className="text-center space-y-4">
                <div
                  className="w-20 h-20 mx-auto rounded-full flex items-center justify-center text-white font-bold text-xl"
                  style={{ backgroundColor: BRAND_COLORS.text }}
                >
                  {item.year}
                </div>
                <h3 className={`${playfair.className} text-xl font-bold text-gray-800`}>
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className={`${dancingScript.className} text-3xl md:text-5xl font-bold mb-4`}
              style={{ color: BRAND_COLORS.text }}
            >
              Our Values
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              The principles that guide everything we do.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {VALUES.map((value, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md text-center space-y-4 hover:shadow-lg transition-shadow"
              >
                <div
                  className="w-16 h-16 mx-auto rounded-full flex items-center justify-center"
                  style={{ backgroundColor: BRAND_COLORS.text + "20", color: BRAND_COLORS.text }}
                >
                  {value.icon}
                </div>
                <h3 className="font-bold text-gray-800 text-lg">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div
        className="py-16 px-6 md:px-12"
        style={{ backgroundColor: "#fffaf5" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className={`${dancingScript.className} text-3xl md:text-5xl font-bold mb-4`}
              style={{ color: BRAND_COLORS.text }}
            >
              Meet Our Team
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              The talented individuals behind Nooré's vision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="w-48 h-48 mx-auto rounded-full overflow-hidden shadow-lg border-4 border-white">
                  <img
                    src={member.image || "/images/team-placeholder.jpg"}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">{member.name}</h3>
                  <p className="text-gray-600 text-sm">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className={`${dancingScript.className} text-3xl md:text-5xl font-bold mb-6`}
            style={{ color: BRAND_COLORS.text }}
          >
            Join the Nooré Family
          </h2>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            Discover modest fashion that celebrates your elegance and dignity.
            Explore our collection and find your perfect abaya today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => router.push("/products")}
              className="bg-[#6b4f44] text-white font-semibold py-3 px-8 rounded-full hover:bg-[#8c6d5d] transition-colors cursor-pointer border-none"
            >
              Shop Now
            </button>
            <button
              onClick={() => router.push("/contact")}
              className="bg-white text-[#6b4f44] font-semibold py-3 px-8 rounded-full border-2 border-[#6b4f44] hover:bg-[#6b4f44] hover:text-white transition-colors cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
