"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Dancing_Script } from "next/font/google";
import Header from "../components/header";
import Footer from "../components/Footer";
import { Ruler, Info } from "lucide-react";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fcf8f3",
};

const SIZE_CHART = {
  Abayas: [
    { size: "S", bust: "34-36", waist: "26-28", hips: "36-38", length: "60" },
    { size: "M", bust: "38-40", waist: "30-32", hips: "40-42", length: "61" },
    { size: "L", bust: "42-44", waist: "34-36", hips: "44-46", length: "62" },
    { size: "XL", bust: "46-48", waist: "38-40", hips: "48-50", length: "63" },
    { size: "XXL", bust: "50-52", waist: "42-44", hips: "52-54", length: "64" },
  ],
  "Modest Wear": [
    { size: "S", bust: "34-36", waist: "26-28", hips: "36-38", length: "54" },
    { size: "M", bust: "38-40", waist: "30-32", hips: "40-42", length: "55" },
    { size: "L", bust: "42-44", waist: "34-36", hips: "44-46", length: "56" },
    { size: "XL", bust: "46-48", waist: "38-40", hips: "48-50", length: "57" },
  ],
  Hijabs: [
    { size: "One Size", width: "28 inches", length: "70 inches", material: "Varies" },
  ],
};

const MEASUREMENT_GUIDE = [
  {
    step: 1,
    title: "Bust",
    description: "Measure around the fullest part of your bust, keeping the tape measure level and snug but not tight.",
  },
  {
    step: 2,
    title: "Waist",
    description: "Measure around your natural waistline (the narrowest part of your torso, usually near the belly button).",
  },
  {
    step: 3,
    title: "Hips",
    description: "Measure around the fullest part of your hips, keeping your feet together and the tape level.",
  },
  {
    step: 4,
    title: "Length",
    description: "For abayas, measure from the top of your shoulder down to your desired hem length.",
  },
];

export default function SizeGuidePage() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = React.useState<keyof typeof SIZE_CHART>("Abayas");

  return (
    <div className="min-h-screen" style={{ backgroundColor: BRAND_COLORS.background }}>
      <Header />

      {/* Page Header */}
      <div className="pt-24 pb-10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#6b4f44] bg-opacity-10 flex items-center justify-center">
            <Ruler size={32} style={{ color: BRAND_COLORS.text }} />
          </div>
          <h1
            className={`${dancingScript.className} text-4xl md:text-6xl font-bold`}
            style={{ color: BRAND_COLORS.text }}
          >
            Size Guide
          </h1>
          <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
            Find your perfect fit with our comprehensive size guide. Measure yourself accurately
            to ensure the best fit for your Nooré abayas and modest wear.
          </p>
        </div>
      </div>

      {/* Measurement Guide */}
      <div className="py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h2
            className={`${dancingScript.className} text-3xl md:text-4xl font-bold text-center mb-8`}
            style={{ color: BRAND_COLORS.text }}
          >
            How to Measure Yourself
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MEASUREMENT_GUIDE.map((item) => (
              <div
                key={item.step}
                className="bg-white p-6 rounded-lg shadow-md space-y-4"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
                  style={{ backgroundColor: BRAND_COLORS.text }}
                >
                  {item.step}
                </div>
                <h3 className="font-bold text-gray-800 text-lg">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Size Charts */}
      <div
        className="py-12 px-6 md:px-12"
        style={{ backgroundColor: "#fffaf5" }}
      >
        <div className="max-w-7xl mx-auto">
          <h2
            className={`${dancingScript.className} text-3xl md:text-5xl font-bold text-center mb-4`}
            style={{ color: BRAND_COLORS.text }}
          >
            Size Charts
          </h2>
          <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">
            All measurements are in inches. Please refer to the specific chart for each product category.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {(Object.keys(SIZE_CHART) as Array<keyof typeof SIZE_CHART>).map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all cursor-pointer border-none ${
                  selectedCategory === category
                    ? "bg-[#6b4f44] text-white"
                    : "bg-white text-gray-600 hover:bg-[#6b4f44] hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Size Chart Table */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead style={{ backgroundColor: BRAND_COLORS.text }}>
                  <tr className="text-white">
                    <th className="py-4 px-6 text-left font-semibold">Size</th>
                    {Object.keys(SIZE_CHART[selectedCategory][0])
                      .filter((key) => key !== "size")
                      .map((key) => (
                        <th key={key} className="py-4 px-6 text-left font-semibold capitalize">
                          {key}
                        </th>
                      ))}
                  </tr>
                </thead>
                <tbody>
                  {SIZE_CHART[selectedCategory].map((row, index) => (
                    <tr
                      key={index}
                      className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
                    >
                      <td className="py-4 px-6 font-bold text-gray-800">
                        {(row as { size: string }).size}
                      </td>
                      {Object.entries(row)
                        .filter(([key]) => key !== "size")
                        .map(([key, value]) => (
                          <td key={key} className="py-4 px-6 text-gray-600">
                            {value}
                          </td>
                        ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Tips Section */}
      <div className="py-12 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <h2
            className={`${dancingScript.className} text-3xl md:text-4xl font-bold text-center mb-8`}
            style={{ color: BRAND_COLORS.text }}
          >
            Fitting Tips
          </h2>

          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="flex items-start gap-4 mb-6">
              <Info size={24} className="text-[#6b4f44] shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 text-lg mb-3">General Guidelines</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-[#6b4f44] font-bold">•</span>
                    For a looser, more modest fit, consider sizing up.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#6b4f44] font-bold">•</span>
                    If you're between sizes, we recommend choosing the larger size.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#6b4f44] font-bold">•</span>
                    Measurements may vary slightly between different styles and fabrics.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#6b4f44] font-bold">•</span>
                    For custom sizing, contact us at{" "}
                    <a href="mailto:support@noree.com" className="text-[#6b4f44] hover:underline">
                      support@noree.com
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t pt-6" style={{ borderColor: BRAND_COLORS.text + "20" }}>
              <h3 className="font-bold text-gray-800 text-lg mb-3">Fabric Considerations</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4f44] font-bold">•</span>
                  <strong>Chiffon:</strong> Lightweight and flowy, true to size.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4f44] font-bold">•</span>
                  <strong>Crepe:</strong> Slightly stretchy, comfortable fit.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4f44] font-bold">•</span>
                  <strong>Silk:</strong> Luxurious drape, consider sizing up for layering.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4f44] font-bold">•</span>
                  <strong>Cotton:</strong> Breathable and structured, true to size.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div
        className="py-16 px-6 md:px-12 text-center"
        style={{ backgroundColor: "#fffaf5" }}
      >
        <div className="max-w-2xl mx-auto">
          <h2
            className={`${dancingScript.className} text-3xl md:text-4xl font-bold mb-4`}
            style={{ color: BRAND_COLORS.text }}
          >
            Need Help Choosing Your Size?
          </h2>
          <p className="text-gray-600 mb-8">
            Our customer support team can help you find the perfect fit.
            Share your measurements and we'll recommend the best size for you.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => router.push("/contact")}
              className="bg-[#6b4f44] text-white font-semibold py-3 px-8 rounded-full hover:bg-[#8c6d5d] transition-colors cursor-pointer border-none"
            >
              Contact Us
            </button>
            <button
              onClick={() => router.push("/products")}
              className="bg-white text-[#6b4f44] font-semibold py-3 px-8 rounded-full border-2 border-[#6b4f44] hover:bg-[#6b4f44] hover:text-white transition-colors cursor-pointer"
            >
              Shop Now
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
