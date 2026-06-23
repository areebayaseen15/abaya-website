"use client";
import React, { useState, useEffect, useCallback } from "react";
import { Dancing_Script } from "next/font/google";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  comment: string;
  image?: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Fatima Ahmed",
    location: "Lahore",
    rating: 5,
    comment:
      "The quality of Nooré abayas is exceptional! The fabric is so comfortable and the designs are absolutely stunning. I've received so many compliments.",
    image: "/images/testimonial1.jpg",
  },
  {
    id: 2,
    name: "Ayesha Khan",
    location: "Karachi",
    rating: 5,
    comment:
      "Finally found a brand that understands modest fashion without compromising on style. The attention to detail is remarkable. Highly recommend!",
    image: "/images/testimonial2.jpg",
  },
  {
    id: 3,
    name: "Mariam Hassan",
    location: "Islamabad",
    rating: 5,
    comment:
      "My go-to brand for special occasions. The embroidery work is exquisite and the fit is perfect. Customer service is also very responsive.",
    image: "/images/testimonial3.jpg",
  },
  {
    id: 4,
    name: "Zainab Ali",
    location: "Multan",
    rating: 4,
    comment:
      "Beautiful collection! The colors are exactly as shown in pictures. Delivery was quick and packaging was elegant. Will definitely order again.",
    image: "/images/testimonial4.jpg",
  },
];

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fffaf5",
};

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(1);

  // Update items per view based on screen size
  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth >= 1024) {
        setItemsPerView(4);
      } else if (window.innerWidth >= 768) {
        setItemsPerView(2);
      } else {
        setItemsPerView(1);
      }
    };

    updateItemsPerView();
    window.addEventListener("resize", updateItemsPerView);
    return () => window.removeEventListener("resize", updateItemsPerView);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => {
      const maxIndex = Math.max(0, TESTIMONIALS.length - itemsPerView);
      return prev >= maxIndex ? 0 : prev + 1;
    });
  }, [itemsPerView]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => {
      const maxIndex = Math.max(0, TESTIMONIALS.length - itemsPerView);
      return prev <= 0 ? maxIndex : prev - 1;
    });
  }, [itemsPerView]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Auto-advance slider
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const maxIndex = Math.max(0, TESTIMONIALS.length - itemsPerView);
  const visibleTestimonials = TESTIMONIALS.slice(currentIndex, currentIndex + itemsPerView);

  // Fill empty slots for consistent layout
  const displayedTestimonials = [...visibleTestimonials];
  while (displayedTestimonials.length < itemsPerView && TESTIMONIALS.length >= itemsPerView) {
    const nextIndex = (currentIndex + displayedTestimonials.length) % TESTIMONIALS.length;
    displayedTestimonials.push(TESTIMONIALS[nextIndex]);
  }

  return (
    <section
      className="pt-12 pb-12 px-4 sm:px-6 md:px-12"
      style={{ backgroundColor: BRAND_COLORS.background }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-8 text-center">
          <h2
            className={`${dancingScript.className} text-3xl sm:text-4xl md:text-5xl font-bold`}
            style={{ color: BRAND_COLORS.text }}
          >
            What Our Customers Say
          </h2>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto text-sm sm:text-base">
            Don't just take our word for it. Here's what our valued customers have to say about Nooré.
          </p>
        </div>

        {/* Slider Container */}
        <div className="relative">
          {/* Testimonials Grid */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
              }}
            >
              {TESTIMONIALS.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="flex-shrink-0 w-full sm:w-1/2 lg:w-1/4 px-2"
                >
                  <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 h-full">
                    {/* Rating */}
                    <div className="flex mb-3 sm:mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className={
                            i < testimonial.rating
                              ? "fill-[#6b4f44] text-[#6b4f44]"
                              : "text-gray-300"
                          }
                        />
                      ))}
                    </div>

                    {/* Comment */}
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 italic line-clamp-4">
                      "{testimonial.comment}"
                    </p>

                    {/* Customer Info */}
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div
                        className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm sm:text-base flex-shrink-0"
                        style={{ backgroundColor: BRAND_COLORS.text }}
                      >
                        {testimonial.name.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-gray-800 text-xs sm:text-sm truncate">
                          {testimonial.name}
                        </p>
                        <p className="text-xs text-gray-500">{testimonial.location}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows - Show only on desktop */}
          {TESTIMONIALS.length > itemsPerView && (
            <>
              <button
                onClick={prevSlide}
                className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-10 h-10 bg-white rounded-full shadow-md items-center justify-center hover:bg-[#6b4f44] hover:text-white transition-colors z-10"
                style={{ color: BRAND_COLORS.text }}
                aria-label="Previous testimonials"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextSlide}
                className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-10 h-10 bg-white rounded-full shadow-md items-center justify-center hover:bg-[#6b4f44] hover:text-white transition-colors z-10"
                style={{ color: BRAND_COLORS.text }}
                aria-label="Next testimonials"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}

          {/* Navigation Dots */}
          {TESTIMONIALS.length > itemsPerView && (
            <div className="flex justify-center gap-2 mt-6">
              {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`slider-dot w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all ${
                    index === currentIndex
                      ? "bg-[#6b4f44] active"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}

          {/* Mobile Navigation Arrows */}
          {TESTIMONIALS.length > 1 && itemsPerView === 1 && (
            <div className="flex justify-center gap-4 mt-6 lg:hidden">
              <button
                onClick={prevSlide}
                className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-[#6b4f44] hover:text-white transition-colors"
                style={{ color: BRAND_COLORS.text }}
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextSlide}
                className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-[#6b4f44] hover:text-white transition-colors"
                style={{ color: BRAND_COLORS.text }}
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
