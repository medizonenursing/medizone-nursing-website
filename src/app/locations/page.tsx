"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { allLocationServices } from "@/data/locations";
import { usePublicLocations } from "@/hooks/usePublicLocations";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  Star,
  CheckCircle,
  Users,
  Heart,
  Activity,
  Shield,
  Award,
} from "lucide-react";

const LocationsPage = () => {
  const [selectedState, setSelectedState] = useState("All");
  const locationsData = usePublicLocations();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Nursing Services Locations - Medizone Nursing Services",
    description:
      "Find Medizone Nursing Services in your city. We provide professional nursing care services across India including Lucknow, Delhi, Mumbai, Bengaluru, Chennai, Hyderabad, and more.",
    url: "https://medizonenursingservices.com/locations",
    mainEntity: {
      "@type": "MedicalBusiness",
      name: "Medizone Nursing Services",
      areaServed: locationsData.map((location) => ({
        "@type": "City",
        name: location.name,
      })),
    },
  };

  const locations = locationsData.map((location) => ({
    city: location.name,
    state: location.state,
    isMain: location.isMain,
    phone: location.phone,
    email: location.email,
    address: location.address || location.primaryBranch?.address || "",
    services: allLocationServices.slice(0, 4),
    rating: 4.7,
    reviews: 100,
    slug: location.slug,
  }));

  const states = [
    "All",
    ...Array.from(new Set(locationsData.map((l) => l.state))),
  ];

  const filteredLocations =
    selectedState === "All"
      ? locations
      : locations.filter((location) => location.state === selectedState);

  const serviceFeatures = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Certified Nurses",
      description: "Licensed and experienced nursing professionals",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "24/7 Care",
      description: "Round-the-clock nursing care at your home",
    },
    {
      icon: <img src="/icons/physical-therapy.png" alt="Physiotherapy" className="w-11 h-11 sm:w-13 sm:h-13 invert brightness-0" aria-hidden />,
      title: "Physiotherapy",
      description: "Professional physiotherapy services",
    },
    {
      icon: <img src="/icons/surgery-room.png" alt="Surgery Room" className="w-11 h-11 sm:w-13 sm:h-13 invert brightness-0" aria-hidden />,
      title: "Medical Equipment",
      description: "Rental and sales of medical equipment",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main className="min-h-screen bg-white" role="main">
        <Header />

        <PageHero
          icon={<MapPin className="w-4 h-4" />}
          badge="Our Locations"
          title="Home Healthcare"
          subtitle="Services"
          description="Find Medizone Nursing Services in your city. We provide professional nursing care services across India with certified nurses and 24/7 support."
          highlightedWords={[
            "professional",
            "nursing",
            "certified",
            "24/7",
            "support",
          ]}
        />

        {/* Location Filter */}
        <section className="py-10 bg-white">
          <div className="container px-4 mx-auto">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-black text-slate-900">
                Find Nursing Services in Your City
              </h2>
              <p className="text-xl font-medium text-slate-600">
                Select your state to find Home Healthcare Services
              </p>
            </div>
            <div className="mb-8">
              <div className="flex pb-4 space-x-4 overflow-x-auto scrollbar-hide">
                {states.map((state) => (
                  <button
                    key={state}
                    onClick={() => setSelectedState(state)}
                    className={`px-6 py-3 rounded-2xl font-bold transition-all flex-shrink-0 whitespace-nowrap ${
                      selectedState === state
                        ? "bg-[#ee7f1a] text-white shadow-lg"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {state}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredLocations.map((location, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-3xl shadow-xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-2 border border-slate-200/50 overflow-hidden ${
                    location.isMain ? "ring-2 ring-[#ee7f1a]" : ""
                  }`}
                >
                  {location.isMain ? (
                    <div className="bg-[#ee7f1a] text-white px-4 py-2 text-sm font-bold text-center">
                      Main Office
                    </div>
                  ) : (
                    <div className="bg-[#ee7f1a] text-white px-4 py-2 text-sm font-bold text-center">
                      Branch
                    </div>
                  )}

                  <div className="p-6">
                    <h3 className="mb-2 text-xl font-black text-slate-900">
                      {location.city}
                    </h3>
                    <p className="mb-4 font-medium text-slate-600">
                      {location.state}
                    </p>
                    <div className="flex items-center mb-4 space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-bold text-slate-900">{location.rating}</span>
                      <span className="text-xs text-slate-500">({location.reviews} reviews)</span>
                    </div>

                    <div className="mb-6 space-y-3">
                      <div className="flex items-center space-x-3">
                        <Phone className="w-4 h-4 text-[#ee7f1a]" />
                        <span className="text-sm font-medium text-slate-700">
                          {location.phone}
                        </span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Mail className="w-4 h-4 text-[#ee7f1a]" />
                        <span className="text-sm font-medium text-slate-700">
                          {location.email}
                        </span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <MapPin className="w-4 h-4 text-[#ee7f1a] mt-1 flex-shrink-0" />
                        <span className="text-sm font-medium text-slate-700">
                          {location.address}
                        </span>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="mb-3 font-bold text-slate-900">
                        Services Available:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {location.services.map((service, serviceIndex) => (
                          <span
                            key={serviceIndex}
                            className="px-3 py-1 text-xs font-medium rounded-full bg-slate-100 text-slate-700"
                          >
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>

                    <a
                      href={`/locations/${location.slug}`}
                      className="w-full bg-[#ee7f1a] text-white px-6 py-3 rounded-2xl font-bold hover:bg-[#d66a0f] transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Features */}
        <section className="py-24 bg-gradient-to-br from-slate-50 to-emerald-50/30">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                Why Choose Our Nursing Services
              </h2>
              <p className="text-xl font-medium text-slate-600">
                Professional care with quality assurance across all locations
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {serviceFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="p-8 text-center transition-all duration-300 transform bg-white border shadow-xl group rounded-3xl hover:shadow-3xl hover:-translate-y-4 border-slate-200/50"
                >
                  <div className="bg-[#ee7f1a] w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                    <div className="text-white">{feature.icon}</div>
                  </div>

                  <h3 className="mb-4 text-xl font-black text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="font-medium leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-12 overflow-hidden sm:py-16 lg:py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50">
          <div className="container relative z-10 px-4 mx-auto">
            <div className="mb-8 text-center sm:mb-12">
              <h2 className="mb-4 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl text-slate-900 sm:mb-6">
                Need Nursing Care?
              </h2>
              <p className="max-w-2xl mx-auto text-base font-medium leading-relaxed sm:text-lg lg:text-xl text-slate-600">
                Contact us today for professional nursing care in your city.
                Available 24/7 across India.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <a
                href="tel:+918739077780"
                className="group bg-[#ee7f1a] text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base lg:text-lg hover:bg-[#d66a0f] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 sm:space-x-3 shadow-lg hover:shadow-xl w-full sm:w-auto"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                <span>Call Now</span>
              </a>

              <Link
                href="/contact"
                className="group bg-[#525fe1] text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base lg:text-lg hover:bg-[#4248c9] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 sm:space-x-3 shadow-lg hover:shadow-xl w-full sm:w-auto"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4 transition-transform sm:w-5 sm:h-5 lg:w-6 lg:h-6 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-6 text-center sm:mt-8">
              <p className="text-xs sm:text-sm text-slate-500">
                <strong>Emergency?</strong> Call us directly at{" "}
                <span className="text-[#ee7f1a] font-bold">+91 8739077780</span>
              </p>
              <p className="mt-2 text-xs sm:text-sm text-slate-500">
                Services available in  PAN India. Cities like - Lucknow, Gorakhpur, Kanpur, Prayagraj, Noida, Delhi-NCR, Bangalore, Mumbai, etc.
              </p>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default LocationsPage;
