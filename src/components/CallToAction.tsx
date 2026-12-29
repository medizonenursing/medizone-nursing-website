"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  ArrowRight,
  Landmark,
  Mountain,
  Factory,
  Heart,
  Building2,
  Building,
  Briefcase,
  TreePine,
  Plane,
  Train,
  GraduationCap,
} from "lucide-react";
import { usePublicLocations } from "@/hooks/usePublicLocations";

const CallToAction: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState("");
  const cmsLocations = usePublicLocations();

  // Icon mapping for dynamic icons
  const iconMap = {
    Landmark: Landmark,
    Mountain: Mountain,
    Factory: Factory,
    Heart: Heart,
    Building2: Building2,
    Building: Building,
    Briefcase: Briefcase,
    TreePine: TreePine,
    Plane: Plane,
    Train: Train,
    GraduationCap: GraduationCap,
  };

  // Convert locations data to cities format for the component
  const cities = cmsLocations.map((location) => {
    const IconComponent =
      iconMap[(location as { icon?: string }).icon as keyof typeof iconMap] || Landmark;

    return {
      name: location.displayName || location.name,
      icon: <IconComponent className="w-6 h-6 sm:w-8 sm:h-8" />,
      color: "from-blue-500 to-cyan-500",
      desc: location.state,
      href: `/locations/${location.slug}`,
    };
  });

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-10 w-32 h-32 bg-blue-400 rounded-full"></div>
        <div className="absolute bottom-40 left-20 w-24 h-24 bg-orange-400 rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-20 h-20 bg-green-400 rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center space-x-2 bg-white px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-gray-700 border border-gray-200 shadow-sm mb-4 sm:mb-6">
            <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-[#525fe1]" />
            <span>Service Locations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
            Our Service
            <span className="block text-[#525fe1]">Locations</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We provide our healthcare services across major cities in India.
            Select your city to view available services and get professional
            care at your doorstep.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 lg:gap-6 max-w-6xl mx-auto">
          {cities.map((city, index) => (
            <Link
              key={index}
              href={city.href}
              className="group bg-white border-2 border-gray-200 rounded-2xl p-3 sm:p-4 lg:p-6 hover:border-[#525fe1] hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center"
            >
              <div
                className={`w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br ${city.color} rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
              >
                <div className="text-white">{city.icon}</div>
              </div>
              <h3 className="font-bold text-gray-900 mb-1 sm:mb-2 text-xs sm:text-sm lg:text-base">
                {city.name}
              </h3>
              <p className="text-xs text-gray-600">{city.desc}</p>
            </Link>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-12">
          <p className="text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6">
            Select your city to view available nursing services and get a free
            consultation
          </p>
          <Link href="/locations">
            <button className="group bg-[#525fe1] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg hover:bg-[#4248c9] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 sm:space-x-3 shadow-lg hover:shadow-xl mx-auto">
              <span>View All Locations</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
