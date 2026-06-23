"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Dancing_Script, Playfair_Display } from "next/font/google";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  weight: "700",
  subsets: ["latin"],
});

interface CollectionItem {
  id: number;
  title: string;
  imageUrl: string;
  link: string;
}

const collectionItems: CollectionItem[] = [
  { id: 1, title: "Abayas", imageUrl: "images/abayacollection.jpg", link: "/products?category=Abayas" },
  { id: 2, title: "Modest Wear", imageUrl: "images/modestwaer.jpg", link: "/products?category=Modest+Wear" },
  { id: 3, title: "Hijabs", imageUrl: "images/hijabs.jpg", link: "/products?category=Hijabs" },
  { id: 4, title: "Gift Boxes", imageUrl: "images/giftbox.jpg", link: "/products?category=Gift+Boxes" },
];

const OurCollectionSection: React.FC = () => {
  const router = useRouter();

  const handleNavigation = (link: string) => {
    router.push(link);
  };

  return (
    <section className="pt-12 sm:pt-16 pb-8 sm:pb-10 px-4 sm:px-6 md:px-10 lg:px-12 bg-[#fffaf5]">
      {/* Heading left-aligned */}
      <div className="max-w-7xl mx-auto mb-6 sm:mb-8 md:mb-12">
        <h2
          className={`${dancingScript.className} text-3xl sm:text-4xl md:text-5xl text-[#6b4f44] font-bold text-left`}
        >
          Our Collection
        </h2>
      </div>

      {/* Collection Grid - 2 columns on mobile */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 max-w-7xl mx-auto">
        {collectionItems.map((item) => (
          <div key={item.id} className="relative group overflow-hidden shadow-lg">
            {/* Image */}
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-48 sm:h-64 md:h-80 lg:h-96 object-cover transform group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />

            {/* Overlay with category name */}
            <div className="absolute inset-0 bg-black/25 flex flex-col items-center justify-center opacity-0 translate-y-4 sm:translate-y-10 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
              <h3 className={`${playfair.className} text-white text-base sm:text-lg md:text-xl lg:text-2xl font-bold mb-2 sm:mb-4 text-center px-2`}>
                {item.title}
              </h3>

              {/* Full-width button */}
              <button
                onClick={() => handleNavigation(item.link)}
                className="absolute left-0 bottom-0 w-full bg-[#6b4f44] text-white py-2 sm:py-3 text-center text-xs sm:text-sm md:text-base font-medium uppercase hover:bg-[#c9c7c5] hover:text-[#333] opacity-90 transition duration-300 cursor-pointer border-none"
              >
                View Collection
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurCollectionSection;
