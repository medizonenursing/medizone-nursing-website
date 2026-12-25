"use client";

import React, { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useModal } from "@/context/ModalContext";

const Slider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const router = useRouter();
  const { openModal } = useModal();

  const slides = [
    {
      image:
        "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=1200",
      title: "Empowering Health and Well-Being",
      subtitle: "Best Home Care Services In Uttar Pradesh",
      description:
        "At Medizone Nursing Services, we take immense pride in serving our customers with dedication and understanding. Your needs are of utmost importance to us, and we strive to cater to them in the best possible way.",
      cta: "More About Us",
      video: true,
    },
    {
      image:
        "https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=1200",
      title: "Caring For The Health And Well Being Of Family",
      subtitle: "We Value Our Customers and Your Needs Are Our Priority",
      description:
        "Our dedicated team is here to ensure that you and your loved ones receive the specific care and attention you require, right at your doorstep.",
      cta: "More About Us",
      video: true,
    },
    {
      image:
        "https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=1200",
      title: "Professional Healthcare at Your Doorstep",
      subtitle: "24/7 Nursing Care Services",
      description:
        "Experience world-class nursing care with our certified professionals. We bring hospital-quality medical care to the comfort of your home.",
      cta: "Book Consultation",
      video: false,
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);

  // Touch support for mobile
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftShown = distance > minSwipeDistance;
    const isRightShown = distance < -minSwipeDistance;

    if (isLeftShown) {
      nextSlide();
    }
    if (isRightShown) {
      prevSlide();
    }
  };

  const handleCTAClick = (ctaText: string) => {
    if (ctaText === "More About Us") {
      router.push("/about");
    } else if (ctaText === "Book Consultation") {
      openModal();
    }
  };

  const handleVideoClick = () => {
    // For now, we'll open the modal. In the future, this could open a video modal or redirect to a video page
    window.open(
      "https://www.instagram.com/medizone_nursing_services?igshid=ZDdkNTZiNTM%3D",
      "_blank"
    );
  };

  return (
    <section className="relative h-[50vh] sm:h-[60vh] md:h-[75vh] lg:h-[90vh] xl:h-[100vh] min-h-[300px] sm:min-h-[400px] md:min-h-[500px] lg:min-h-[600px] overflow-hidden">
      {/* Slides */}
      <div
        className="relative h-full"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover"
                priority={index === 0}
                sizes="100vw"
                quality={85}
              />
              <div className="absolute inset-0 bg-black/40"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex items-center">
              <div className="container mx-auto px-4 sm:px-6">
                <div className="max-w-4xl text-white">
                  <div className="mb-4 sm:mb-6 md:mb-8">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-7xl font-black mb-2 sm:mb-3 md:mb-4 leading-tight">
                      {slide.title}
                    </h1>
                    <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold mb-3 sm:mb-4 md:mb-6 text-[#ee7f1a]">
                      {slide.subtitle}
                    </h2>
                    <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl mb-4 sm:mb-6 md:mb-8 max-w-2xl leading-relaxed">
                      {slide.description}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 md:gap-4">
                    <button
                      onClick={() => handleCTAClick(slide.cta)}
                      className="bg-[#ee7f1a] text-white px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 rounded-lg sm:rounded-xl md:rounded-2xl font-bold text-xs sm:text-sm md:text-base lg:text-lg hover:bg-[#d66a0f] transition-all transform hover:scale-105 flex items-center justify-center space-x-1 sm:space-x-2 md:space-x-3"
                    >
                      <span>{slide.cta}</span>
                    </button>
                    {slide.video && (
                      <button
                        onClick={handleVideoClick}
                        className="border-2 border-white text-white px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 rounded-lg sm:rounded-xl md:rounded-2xl font-bold text-xs sm:text-sm md:text-base lg:text-lg hover:bg-white hover:text-slate-900 transition-all flex items-center justify-center space-x-1 sm:space-x-2 md:space-x-3"
                      >
                        <Play className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5" />
                        <span>Watch Our Video!</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-1 sm:left-2 md:left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-1.5 sm:p-2 md:p-3 rounded-full hover:bg-white/30 transition-all z-20"
      >
        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-1 sm:right-2 md:right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-1.5 sm:p-2 md:p-3 rounded-full hover:bg-white/30 transition-all z-20"
      >
        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-2 sm:bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-1.5 sm:space-x-2 md:space-x-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 rounded-full transition-all ${
              index === currentSlide
                ? "bg-[#ee7f1a] scale-125"
                : "bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Slider;
