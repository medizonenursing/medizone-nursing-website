"use client";

import { useState, useEffect, lazy, Suspense } from "react";
import Header from "@/components/Header";
import Slider from "@/components/Slider";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import WhyChooseUs from "@/components/WhyChooseUs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WelcomeModal from "@/components/WelcomeModal";
import CallToAction from "@/components/CallToAction";
import PageSections from "@/components/PageSections";
import { useModal } from "@/context/ModalContext";
import {
  Star,
  Shield,
  Clock,
  Heart,
  CheckCircle,
  Calendar,
  Phone,
  ArrowRight,
  Users,
  Award,
} from "lucide-react";
import Review from "./review/page";
import MobileHospitalMarquee from "@/components/HospitalsLayout";
import TrustedReviewsSection from "@/components/TrustedReviewsSection";
import HospitalCards from "@/components/DesktopHopitals";

// Lazy load heavy components
const LazyCallToAction = lazy(() => import("@/components/CallToAction"));
const LazyContact = lazy(() => import("@/components/Contact"));

export default function Home() {
  const { isModalOpen, closeModal } = useModal();

  useEffect(() => {
    // Check if user has seen the modal before
    const hasSeenModal = localStorage.getItem("hasSeenWelcomeModal");

    if (!hasSeenModal) {
      // Show modal after a short delay
      const timer = setTimeout(() => {
        // The modal will be opened by the context
        // We'll handle this differently
      }, 2000); // Show after 2 seconds

      return () => clearTimeout(timer);
    }
  }, []);

  const handleCloseModal = () => {
    closeModal();
    // Mark that user has seen the modal
    localStorage.setItem("hasSeenWelcomeModal", "true");
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: "Medizone Nursing Services",
    description:
      "Leading home healthcare provider in Uttar Pradesh offering 24/7 nursing care, patient care at home, male/female nurses, and elderly care services.",
    url: "https://medizonenursingservices.com",
    logo: "https://medizonenursingservices.com/logo.png",
    image: "https://medizonenursingservices.com/logo.png",
    telephone: "+918739077780",
    email: "care@medizonenursing.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "C-04, Gayatri Nagar, Indira Nagar",
      addressLocality: "Lucknow",
      addressRegion: "Uttar Pradesh",
      postalCode: "226016",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "26.8467",
      longitude: "80.9462",
    },
    openingHours: "Mo-Su 00:00-23:59",
    priceRange: "₹₹",
    paymentAccepted: "Cash, Credit Card, Debit Card, UPI",
    currenciesAccepted: "INR",
    areaServed: [
      {
        "@type": "City",
        name: "Lucknow",
      },
      {
        "@type": "City",
        name: "Gorakhpur",
      },
      {
        "@type": "City",
        name: "Kanpur",
      },
      {
        "@type": "City",
        name: "Allahabad",
      },
      {
        "@type": "City",
        name: "Noida",
      },
    ],
    serviceType: [
      "Home Healthcare",
      "Nursing Care",
      "Patient Care",
      "Elderly Care",
      "Critical Care",
      "Post-Operative Care",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Healthcare Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Patient Care At Home",
            description:
              "Professional nursing care in the comfort of your home",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Male/Female Nurses",
            description: "Certified male and female nursing professionals",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Elder Care Services",
            description: "Comprehensive care for senior citizens",
          },
        },
      ],
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "1000",
      bestRating: "5",
      worstRating: "1",
    },
    review: [
      {
        "@type": "Review",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
          bestRating: "5",
        },
        author: {
          "@type": "Person",
          name: "Priya Sharma",
        },
        reviewBody:
          "Medizone's team took exceptional care of my mother after her surgery. Their professionalism and compassion made all the difference in her recovery.",
      },
    ],
    sameAs: [
      "https://www.facebook.com/people/Medizone-Nursing-Services/100089257580219/",
      "https://x.com/medizonenursing",
      "https://www.instagram.com/medizone_nursing_services",
      "https://www.linkedin.com/company/medizone-nursing-services/",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main className="min-h-screen bg-white" role="main">
        <Header />
        <Slider />
        <Hero />
        <About />
        <WhyChooseUs />
        <Services />

        <Suspense
          fallback={
            <div className=" bg-gradient-to-br from-orange-50 to-red-50">
              <div className="container px-4 mx-auto text-center">
                Loading...
              </div>
            </div>
          }
        >
          {/* Highly Rated Section */}

          <TrustedReviewsSection />
          {/* Leading Hospitals Section */}
          <section className="py-12 md:py-16 bg-gradient-to-br from-slate-50 to-blue-50">
            <div className="container px-4 mx-auto">
              <div className="mb-8 text-center md:mb-12">
                <h2 className="mb-4 text-2xl font-black leading-tight sm:text-3xl md:text-4xl text-slate-900">
                  PATIENTS COMING FROM LEADING HOSPITALS
                </h2>
                <p className="max-w-3xl px-4 mx-auto text-base font-medium sm:text-lg md:text-xl text-slate-600">
                  Trusted by patients from the most prestigious hospitals across
                  India
                </p>
              </div>

              <div className="relative overflow-hidden">
                {/* Desktop Scrolling View */}
                {/* <div className="hidden space-x-6 md:flex lg:space-x-8 animate-scroll">
                  {[
                    {
                      name: "King George Medical University",
                      logo: "/hospital/kgmu-logo.png",
                      location: "Lucknow",
                      type: "Government",
                    },
                    {
                      name: "Sanjay Gandhi Postgraduate Institute",
                      logo: "/hospital/sanjay-gandhi-postgraduate-institute.jpg",
                      location: "Lucknow",
                      type: "Government",
                    },
                    {
                      name: "Dr. Ram Manohar Lohia Institute",
                      logo: "/hospital/rml-logo.png",
                      location: "Lucknow",
                      type: "Government",
                    },
                    {
                      name: "Apollo Hospitals",
                      logo: "/hospital/apollo-hospitals.jpg",
                      location: "Lucknow",
                      type: "Private",
                    },
                    {
                      name: "Max Hospitals",
                      logo: "/hospital/max-hospitals.png",
                      location: "Lucknow",
                      type: "Private",
                    },
                    {
                      name: "Fortis Healthcare",
                      logo: "/hospital/fortis-healthcare.png",
                      location: "Lucknow",
                      type: "Private",
                    },
                    {
                      name: "Medanta",
                      logo: "/hospital/medanta.png",
                      location: "Lucknow",
                      type: "Private",
                    },
                    {
                      name: "Manipal Hospitals",
                      logo: "/hospital/manipal-hospitals.png",
                      location: "Lucknow",
                      type: "Private",
                    },
                    {
                      name: "Gorakhpur Medical College",
                      logo: "/hospital/gorakhpur-medical-college.png",
                      location: "Gorakhpur",
                      type: "Medical College",
                    },
                    {
                      name: "Ganesh Shankar Vidyarthi Memorial Medical College",
                      logo: "/hospital/gsvm-medical-college.png",
                      location: "Kanpur",
                      type: "Medical College",
                    },
                    {
                      name: "Motilal Nehru Medical College",
                      logo: "/hospital/motilal-nehru-medical-college.jpg",
                      location: "Allahabad",
                      type: "Medical College",
                    },
                    {
                      name: "Government Medical College",
                      logo: "/hospital/government-medical-college.png",
                      location: "Noida",
                      type: "Medical College",
                    },
                    {
                      name: "KGMU Trauma Center",
                      logo: "/hospital/kgmu-trauma-center.jpg",
                      location: "Lucknow",
                      type: "Specialty",
                    },
                    {
                      name: "SGPGI Cardiology",
                      logo: "/hospital/sgpgi-cardiology.jpg",
                      location: "Lucknow",
                      type: "Specialty",
                    },
                    {
                      name: "RML Hospital",
                      logo: "/hospital/rml-logo.png",
                      location: "Lucknow",
                      type: "Government",
                    },
                  ].map((hospital, index) => (
                    <div
                      key={index}
                      className="group flex-shrink-0 bg-white rounded-2xl p-4 lg:p-6 shadow-lg border border-slate-200/50 min-w-[240px] lg:min-w-[280px] hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                    >
                      <div className="text-center">
                        <div className="flex items-center justify-center w-16 h-16 mx-auto mb-3 transition-transform duration-300 bg-white border shadow-lg lg:w-20 lg:h-20 rounded-2xl lg:mb-4 group-hover:scale-110 border-slate-200/50">
                          <img
                            src={hospital.logo}
                            alt={hospital.name}
                            className="object-contain w-12 h-12 lg:w-16 lg:h-16"
                            onError={(e) => {
                              // Fallback to text if image doesn't exist
                              const target = e.target as HTMLImageElement;
                              target.style.display = "none";
                              const parent = target.parentElement;
                              if (parent) {
                                parent.innerHTML = `<span class="text-lg lg:text-2xl font-bold text-[#525fe1]">${hospital.name
                                  .split(" ")
                                  .map((word) => word[0])
                                  .join("")
                                  .substring(0, 4)}</span>`;
                              }
                            }}
                          />
                        </div>
                        <h3 className="mb-2 text-sm lg:text-lg font-bold text-slate-900 group-hover:text-[#525fe1] transition-colors leading-tight">
                          {hospital.name}
                        </h3>
                        <p className="mb-2 text-xs font-medium lg:text-sm text-slate-600">
                          {hospital.location}
                        </p>
                        <div className="inline-flex items-center px-2 lg:px-3 py-1 text-xs font-bold text-[#525fe1] bg-[#525fe1]/10 border border-[#525fe1]/20 rounded-full">
                          {hospital.type}
                        </div>
                      </div>
                    </div>
                  ))}
                </div> */}

                <HospitalCards />

                {/* Mobile Horizontal Scroller */}
                <MobileHospitalMarquee />
              </div>

              {/* <style jsx>{`
                @keyframes scroll {
                  0% {
                    transform: translateX(0);
                  }
                  100% {
                    transform: translateX(-50%);
                  }
                }
                .animate-scroll {
                  animation: scroll 20s linear infinite;
                }
              `}</style> */}
            </div>
          </section>
        </Suspense>

        <Suspense
          fallback={
            <div className="py-20 bg-gradient-to-r from-[#ee7f1a] via-[#525fe1] to-[#1ba3e5]">
              <div className="container px-4 mx-auto text-center text-white">
                Loading...
              </div>
            </div>
          }
        >
          <LazyCallToAction />
        </Suspense>

        <Suspense
          fallback={
            <div className="py-10 bg-white">
              <div className="container px-4 mx-auto text-center">
                Loading...
              </div>
            </div>
          }
        >
          <LazyContact />
        </Suspense>
        <Footer />
      </main>
      <WelcomeModal isOpen={isModalOpen} onClose={handleCloseModal} />
    </>
  );
}
