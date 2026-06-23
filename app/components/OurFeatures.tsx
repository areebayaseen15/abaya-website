"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Fondamento } from "next/font/google";

const fondamento = Fondamento({ weight: "400", subsets: ["latin"] });

interface FeatureItem {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  link: string;
  textPosition: "top" | "bottom";
}

const featureItems: FeatureItem[] = [
  {
    id: 1,
    title: "Reflects Beauty of Faith",
    description: "Luctus lectus magna fringilla urna. Senectus et netus et malesuada tincidunt iaculis.",
    imageUrl: "images/feature1.jpg",
    link: "/products",
    textPosition: "bottom",
  },
  {
    id: 2,
    title: "Religious Women's Identity and Dignity",
    description: "Egestas sed sed risus pretium quam vulputate, vestibulum nibh semper nibh sed, habitant tristique et netus et fames.",
    imageUrl: "images/feature2.jpg",
    link: "/products",
    textPosition: "top",
  },
];

const OurFeaturesSection: React.FC = () => {
  const router = useRouter();

  const handleNavigation = (link: string) => {
    router.push(link);
  };

  return (
    <section className="pt-8 sm:pt-10 pb-8 sm:pb-10 px-4 sm:px-6 md:px-12 bg-[#fffaf5]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {featureItems.map((item) => (
          <div
            key={item.id}
            className="relative h-[500px] sm:h-[600px] md:h-[700px] lg:h-[800px] overflow-hidden group"
          >
            {/* Background Image */}
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/30"></div>

            {/* Text */}
            <div
              className={`absolute inset-x-0 ${
                item.textPosition === "top" ? "top-12 sm:top-16" : "bottom-12 sm:bottom-16"
              } px-4 sm:px-6 md:px-12`}
            >
              <div className="max-w-md text-white">
                <h3
                  className={`${fondamento.className} text-2xl sm:text-3xl md:text-[37.7867px] leading-[1.3] sm:leading-[52.9014px] font-normal mb-3 sm:mb-4`}
                >
                  {item.title}
                </h3>
                <p className="text-white text-sm sm:text-base mb-4 sm:mb-6 line-clamp-3 sm:line-clamp-none">
                  {item.description}
                </p>
                <button
                  onClick={() => handleNavigation(item.link)}
                  className={`py-2.5 sm:py-3 px-4 sm:px-6 inline-block font-medium uppercase text-sm sm:text-base transition duration-300 cursor-pointer border-none ${
                    item.id === 1
                      ? "bg-[#fceee8] text-[#6b4f44] hover:bg-[#f7e5db]"
                      : "bg-[#6b4f44] text-white hover:bg-[#8c6d5d]"
                  }`}
                >
                  Shop Nooré
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurFeaturesSection;
