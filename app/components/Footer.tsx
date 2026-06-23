"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Dancing_Script } from "next/font/google";
import { Facebook, Instagram, Twitter, Heart } from "lucide-react";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fcf8f3",
  border: "#6b4f44",
};

const Footer: React.FC = () => {
  const router = useRouter();

  const handleNavigation = (href: string) => {
    router.push(href);
  };

  return (
    <footer
      className="w-full pt-16 pb-8 px-6 md:px-12"
      style={{ backgroundColor: BRAND_COLORS.background }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b" style={{ borderColor: BRAND_COLORS.border + "30" }}>

          {/* Brand Info */}
          <div className="space-y-4">
            <h2
              className={`${dancingScript.className} text-3xl md:text-4xl font-bold`}
              style={{ color: BRAND_COLORS.text }}
            >
              Nooré
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Nooré Abayas represents timeless elegance and modern grace.
              Crafted with luxurious fabrics and detailed embroidery,
              we bring you modest fashion that reflects beauty and dignity.
            </p>

            {/* Social Media */}
            <div className="flex space-x-4 pt-2">
              <a
                href="#"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                style={{ backgroundColor: BRAND_COLORS.text + "20", color: BRAND_COLORS.text }}
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                style={{ backgroundColor: BRAND_COLORS.text + "20", color: BRAND_COLORS.text }}
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                style={{ backgroundColor: BRAND_COLORS.text + "20", color: BRAND_COLORS.text }}
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                style={{ backgroundColor: BRAND_COLORS.text + "20", color: BRAND_COLORS.text }}
                aria-label="Wishlist"
              >
                <Heart size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="text-lg font-semibold uppercase tracking-widest mb-6"
              style={{ color: BRAND_COLORS.text }}
            >
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "Products", href: "/products" },
                { label: "About", href: "/about-us" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavigation(link.href)}
                    className="text-gray-600 hover:text-[#6b4f44] transition-colors duration-300 text-sm bg-transparent border-none cursor-pointer p-0"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3
              className="text-lg font-semibold uppercase tracking-widest mb-6"
              style={{ color: BRAND_COLORS.text }}
            >
              Customer Support
            </h3>
            <ul className="space-y-3">
              {[
                { label: "FAQ", href: "/faq" },
                { label: "Shipping Info", href: "/shipping" },
                { label: "Returns & Exchanges", href: "/returns" },
                { label: "Size Guide", href: "/size-guide" },
                { label: "Track Order", href: "/track-order" },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => handleNavigation(item.href)}
                    className="text-gray-600 hover:text-[#6b4f44] transition-colors duration-300 text-sm bg-transparent border-none cursor-pointer p-0"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3
              className="text-lg font-semibold uppercase tracking-widest mb-6"
              style={{ color: BRAND_COLORS.text }}
            >
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>
                <span className="font-semibold" style={{ color: BRAND_COLORS.text }}>Email:</span>
                <br />
                <a href="mailto:info@noree.com" className="hover:text-[#6b4f44] transition-colors">
                  info@noree.com
                </a>
              </li>
              <li>
                <span className="font-semibold" style={{ color: BRAND_COLORS.text }}>Phone:</span>
                <br />
                <a href="tel:+923001234567" className="hover:text-[#6b4f44] transition-colors">
                  +92 300 1234567
                </a>
              </li>
              <li>
                <span className="font-semibold" style={{ color: BRAND_COLORS.text }}>Address:</span>
                <br />
                Lahore, Pakistan
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Nooré Abayas. All rights reserved.
          </p>

          <div className="flex space-x-6 text-sm text-gray-500">
            <button
              onClick={() => handleNavigation("/privacy-policy")}
              className="hover:text-[#6b4f44] transition-colors bg-transparent border-none cursor-pointer p-0"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => handleNavigation("/terms-conditions")}
              className="hover:text-[#6b4f44] transition-colors bg-transparent border-none cursor-pointer p-0"
            >
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
