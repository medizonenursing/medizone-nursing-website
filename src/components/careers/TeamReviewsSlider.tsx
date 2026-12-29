"use client";

import { useRef, useEffect, useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    name: "Anshu Yadav",
    role: "Registered Nurse",
    image: "/emp/anshu.jpeg",
    text: "Working at Medizone Nursing Services has been incredibly rewarding. The support from management and the opportunity to grow professionally."
  },
  {
    name: "Vidhi Bharti",
    role: "Caregiver",
    image: "/emp/vidhi-bharti.jpeg",
    text: "The flexible schedule and competitive benefits make this a great place to work. I love the autonomy and the chance to help patients in their own homes."
  },
  {
    name: "Atik Ahmed",
    role: "Nursing Attendant",
    image: "/emp/ateeq-ahmad.jpeg",
    text: "The training programs and career growth opportunities here are excellent. Management truly cares about employee development and well-being."
  },
  {
    name: "Mohini",
    role: "Caregiver",
    image: "/emp/mohini.jpeg",
    text: "Medizone offers quality medical equipment and a supportive team. Proud to be part of a healthcare provider that truly values patient care."
  },
  {
    name: "Nisha Yadav",
    role: "Caregiver",
    image: "/emp/nisha-yadav.jpeg",
    text: "The flexible schedule and competitive benefits make this a great place to work. I love the autonomy and the chance to help patients in their own homes."
  },
  {
    name: "Reeta Devi",
    role: "Caregiver",
    image: "/emp/reeta-devi.jpeg",
    text: "Medizone provides top-quality medical equipment and a supportive team. Proud to be part of a healthcare provider that prioritizes patient care."
  },
];

export default function TeamReviewsSlider() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const getScrollAmount = () => {
    const scroller = scrollRef.current;
    const card = scroller?.querySelector<HTMLElement>("[data-review-card]");
    if (card && scroller) {
      const styles = window.getComputedStyle(scroller);
      const gap = parseFloat(styles.columnGap || styles.gap) || 24;
      return card.offsetWidth + gap;
    }
    return Math.min(320, scroller?.clientWidth ?? 280);
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (!isHovered) {
      interval = setInterval(() => {
        if (scrollRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
          if (scrollLeft + clientWidth >= scrollWidth - 10) {
            scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
          } else {
            scrollRef.current.scrollBy({ left: getScrollAmount(), behavior: "smooth" });
          }
        }
      }, 3000);
    }

    return () => clearInterval(interval);
  }, [isHovered]);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -getScrollAmount(), behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: getScrollAmount(), behavior: "smooth" });
  };

  return (
    <div
      className="relative w-full max-w-7xl mx-auto"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={() => setIsHovered(false)}
    >
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={scrollLeft}
          className="shrink-0 z-10 p-2 sm:p-3 bg-white text-slate-800 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.15)] border border-slate-100 hover:bg-slate-50 transition-transform hover:scale-110 focus:outline-none"
          aria-label="Previous review"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <div
          ref={scrollRef}
          className="flex overflow-x-auto gap-4 sm:gap-6 pb-4 pt-2 snap-x snap-mandatory hide-scrollbar min-w-0 flex-1"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {reviews.map((review, index) => (
            <div
              key={index}
              data-review-card
              className="snap-start shrink-0 w-[min(100%,20.5rem)] sm:w-[350px] lg:w-[400px] p-5 sm:p-8 bg-white border shadow-xl rounded-3xl border-slate-200/50 flex flex-col hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="flex items-center mb-5 sm:mb-6 min-w-0">
                <div className="w-14 h-14 sm:w-16 sm:h-16 mr-3 sm:mr-4 shrink-0 overflow-hidden rounded-full border-2 border-slate-100">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="object-cover w-full h-full"
                    loading="lazy"
                  />
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-slate-900 text-base sm:text-lg truncate">
                    {review.name}
                  </h4>
                  <p className="text-sm font-bold text-[#ee7f1a]">{review.role}</p>
                  <div className="flex mt-1.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>
                </div>
              </div>
              <p className="font-medium leading-relaxed text-slate-600 text-sm sm:text-base">
                &ldquo;{review.text}&rdquo;
              </p>
            </div>
          ))}
        </div>

        <button
          onClick={scrollRight}
          className="shrink-0 z-10 p-2 sm:p-3 bg-white text-slate-800 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.15)] border border-slate-100 hover:bg-slate-50 transition-transform hover:scale-110 focus:outline-none"
          aria-label="Next review"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </div>
  );
}
