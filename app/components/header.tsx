"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ShoppingCart, User, Heart, Menu, X } from "lucide-react";
import { useCart } from "../context/CartContext";

const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "SHOP ABAYAS", href: "/shop-abayas" },
  { label: "NEW ARRIVALS", href: "/new-arrivals" },
  { label: "ABOUT US", href: "/about-us" },
  { label: "CONTACT", href: "/contact" },
];

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fcf8f3",
  border: "#6b4f44",
};

const LOGO_URL = "/images/logo-brand.png";

const Header: React.FC = () => {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { itemCount } = useCart();
  
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleNavigation = (href: string) => {
    if (href === "/") {
      router.push("/");
    } else {
      router.push(href);
    }
    setIsMenuOpen(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
    }
  };

  const handleCartClick = () => {
    router.push("/cart");
  };

  const handleWishlistClick = () => {
    console.log("Wishlist clicked - feature coming soon");
  };

  const handleAccountClick = () => {
    console.log("Account clicked - feature coming soon");
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 shadow-md transition-all duration-300"
      style={{ backgroundColor: BRAND_COLORS.background }}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between px-3 sm:px-4 md:pl-9 md:pr-7 py-2.5 sm:py-3 border-b"
        style={{ borderColor: BRAND_COLORS.border + "20" }}
      >
        {/* Hamburger (mobile only) */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 z-50"
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? (
            <X size={24} style={{ color: BRAND_COLORS.text }} />
          ) : (
            <Menu size={24} style={{ color: BRAND_COLORS.text }} />
          )}
        </button>

        {/* Logo */}
        <div className="shrink-0 cursor-pointer" onClick={() => handleNavigation("/")}>
          <img
            src={LOGO_URL}
            alt="Nooré Brand Logo"
            className="h-8 sm:h-10 md:h-12 lg:h-14 w-auto object-contain mx-auto"
          />
        </div>

        {/* Search (hidden on mobile) */}
        <form onSubmit={handleSearch} className="hidden lg:flex grow max-w-sm mx-4 items-center border rounded-full px-3 py-1.5"
          style={{ borderColor: BRAND_COLORS.border + "40" }}
        >
          <Search size={18} style={{ color: BRAND_COLORS.text }} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for Abayas, Collections..."
            className="w-full ml-2 bg-transparent focus:outline-none text-sm placeholder-gray-500"
            style={{ color: BRAND_COLORS.text }}
          />
        </form>

        {/* Icons */}
        <div className="flex items-center space-x-2 sm:space-x-3 md:space-x-4">
          <button
            onClick={handleWishlistClick}
            className="hidden sm:block hover:scale-110 transition-transform p-1.5 sm:p-2"
            aria-label="Wishlist"
          >
            <Heart size={20} style={{ color: BRAND_COLORS.text }} />
          </button>
          <button
            onClick={handleAccountClick}
            className="hover:scale-110 transition-transform p-1.5 sm:p-2"
            aria-label="Login / Account"
          >
            <User size={20} style={{ color: BRAND_COLORS.text }} />
          </button>
          <button
            onClick={handleCartClick}
            className="relative hover:scale-110 transition-transform p-1.5 sm:p-2"
            aria-label="Shopping Cart"
          >
            <ShoppingCart size={20} style={{ color: BRAND_COLORS.text }} />
            {itemCount > 0 && (
              <span
                className="absolute -top-0.5 sm:-top-1 -right-0.5 sm:-right-1 bg-[#6b4f44] text-white text-[10px] sm:text-xs font-bold rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center"
              >
                {itemCount}
              </span>
            )}
          </button>
          <button
            onClick={handleSearch}
            className="sm:hidden hover:scale-110 transition-transform p-1.5 sm:p-2"
            aria-label="Search"
          >
            <Search size={20} style={{ color: BRAND_COLORS.text }} />
          </button>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex justify-center py-2.5 sm:py-3">
        <ul className="flex flex-wrap justify-center space-x-4 xl:space-x-10">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <button
                onClick={() => handleNavigation(link.href)}
                className="relative text-xs sm:text-sm font-medium uppercase tracking-widest transition-all duration-300 group bg-transparent border-none cursor-pointer"
                style={{ color: BRAND_COLORS.text }}
              >
                {link.label}
                <span
                  className="absolute bottom-[-5px] left-1/2 w-0 h-0.5 transform -translate-x-1/2 transition-all duration-300 group-hover:w-full"
                  style={{ backgroundColor: BRAND_COLORS.text }}
                ></span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile Fullscreen Menu */}
      <div
        className={`md:hidden fixed inset-0 z-40 flex flex-col items-center justify-center transition-all duration-500 ease-in-out ${
          isMenuOpen
            ? "opacity-100 translate-y-0 visible"
            : "opacity-0 -translate-y-full invisible"
        }`}
        style={{
          backgroundColor: `${BRAND_COLORS.background}f2`,
          backdropFilter: "blur(5px)",
        }}
      >
        <ul className="flex flex-col items-center space-y-4 sm:space-y-6">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <button
                onClick={() => handleNavigation(link.href)}
                className="text-base sm:text-lg font-semibold uppercase tracking-wide transition-all hover:scale-110 bg-transparent border-none cursor-pointer"
                style={{ color: BRAND_COLORS.text }}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Header;
