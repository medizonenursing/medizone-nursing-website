"use client";
import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { apiUrl } from "@/lib/api";

export interface ReviewItem {
  id?: number;
  name: string;
  review: string;
  rating?: number;
  location?: string;
  photo?: string;
}

const FALLBACK_REVIEWS: ReviewItem[] = [
  {
    name: "Priya Sharma",
    location: "Lucknow",
    review:
      "Excellent service! The nurses were very professional and caring. They took great care of my mother during her recovery. Highly recommended!",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    location: "Kanpur",
    review:
      "Prompt and reliable service. The caregivers were attentive and supportive throughout the treatment.",
    rating: 5,
  },
  {
    name: "Sneha Singh",
    location: "Mumbai",
    review:
      "Highly recommend this service! The team was compassionate and provided excellent care.",
    rating: 5,
  },
];

export default function ReviewsCarousel() {
  const [allReviews, setAllReviews] = useState<ReviewItem[]>(FALLBACK_REVIEWS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(4);
  const [loading, setLoading] = useState(true);

  // Fetch testimonials from API
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(apiUrl("api/public/testimonials"), {
          cache: "no-store",
        });
        const data = await res.json();
        if (
          !cancelled &&
          data?.success &&
          Array.isArray(data?.data?.testimonials)
        ) {
          const list = data.data.testimonials as {
            id: number;
            name: string;
            review: string;
            rating: number;
            photo?: string;
            location?: string;
          }[];
          if (list.length > 0) {
            setAllReviews(
              list.map((t) => ({
                id: t.id,
                name: t.name,
                review: t.review,
                rating: t.rating ?? 5,
                location: t.location ?? "",
                photo: t.photo ?? "",
              })),
            );
          }
        }
      } catch {
        // keep fallback
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Update cards per view on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setCardsPerView(4);
      else if (window.innerWidth >= 640) setCardsPerView(2);
      else setCardsPerView(1);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto slide every 5s
  useEffect(() => {
    if (allReviews.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1 >= allReviews.length ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [allReviews.length]);

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1 >= allReviews.length ? 0 : prev + 1));
  };

  const prevReview = () => {
    setCurrentIndex((prev) =>
      prev - 1 < 0 ? allReviews.length - 1 : prev - 1,
    );
  };

  // Calculate translate percentage based on cards per view
  const translatePercentage = allReviews.length
    ? (100 / cardsPerView) * currentIndex
    : 0;

  if (loading && allReviews.length <= FALLBACK_REVIEWS.length) {
    return (
      <section className="relative py-12">
        <div className="container px-4 mx-auto">
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-10 w-10 border-2 border-white border-t-transparent" />
          </div>
        </div>
      </section>
    );
  }

  if (allReviews.length === 0) {
    return null;
  }

  return (
    <section className="relative py-12 ">
      <div className="container px-4 mx-auto">
        {/* Prev Button */}
        <button
          onClick={prevReview}
          className="absolute z-10 flex items-center justify-center w-10 h-10 transition-all transform -translate-y-1/2 rounded-full shadow-md left-0 top-1/2 bg-gradient-to-br from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <div className="relative overflow-hidden">
          {/* Cards track */}
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${translatePercentage}%)` }}
          >
            {allReviews.map((review, index) => (
              <div
                key={review.id ?? index}
                className={`flex-shrink-0 w-full px-4 sm:w-1/2 lg:w-1/4`}
              >
                <div className="p-6 transition-all duration-300 border rounded-2xl backdrop-blur-sm border-white/10 hover:bg-white/10 hover:scale-[1.02] shadow-lg">
                  {/* Header */}
                  <div className="flex items-center mb-4">
                    <div
                      className="relative mr-4 flex h-12 w-12 flex-shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-blue-500 to-blue-600"
                      role="img"
                      aria-label={review.name ? undefined : "Reviewer avatar"}
                    >
                      <span
                        className="absolute inset-0 flex items-center justify-center text-lg font-bold text-white"
                        aria-hidden={!!review.photo}
                      >
                        {review.name?.trim().charAt(0)?.toUpperCase() || "?"}
                      </span>
                      {review.photo && (
                        <img
                          src={
                            review.photo.startsWith("http")
                              ? review.photo
                              : apiUrl(review.photo.replace(/^\//, ""))
                          }
                          alt=""
                          width={48}
                          height={48}
                          loading="lazy"
                          className="relative z-10 h-full w-full object-cover"
                          onError={(e) => {
                            const el = e.currentTarget;
                            el.style.display = "none";
                          }}
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-base font-semibold text-white truncate">
                        {review.name}
                      </h4>
                      {review.location && (
                        <p className="text-sm text-slate-300 truncate">
                          {review.location}
                        </p>
                      )}
                    </div>
                    <div className="flex ml-auto flex-shrink-0">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < (review.rating ?? 5)
                              ? "text-yellow-400 fill-current"
                              : "text-slate-500"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Review text */}
                  <p className="text-slate-300 line-clamp-3">{review.review}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Next Button */}
        <button
          onClick={nextReview}
          className="absolute z-10 flex items-center justify-center w-10 h-10 transition-all transform -translate-y-1/2 rounded-full shadow-md top-1/2 bg-gradient-to-br from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800  right-0"
        >
          <ChevronRight className="w-5 h-5 text-white" />
        </button>
        {/* Dots */}
        <div className="absolute z-50 flex space-x-2 transform -translate-x-1/2 bottom-4 left-1/2">
          {[...Array(Math.min(7, allReviews.length))].map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index % allReviews.length)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentIndex
                  ? "bg-[#ee7f1a] scale-125"
                  : "bg-slate-400 hover:bg-slate-500"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
