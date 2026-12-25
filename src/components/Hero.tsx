"use client";

import React from "react";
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
import { useModal } from "@/context/ModalContext";

const Hero: React.FC = () => {
  const { openModal } = useModal();

  return (
    <section className="relative py-12 overflow-hidden sm:py-16 lg:py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute w-32 h-32 bg-blue-400 rounded-full top-20 left-10"></div>
        <div className="absolute w-24 h-24 bg-orange-400 rounded-full top-40 right-20"></div>
        <div className="absolute w-20 h-20 bg-green-400 rounded-full bottom-20 left-1/4"></div>
      </div>

      <div className="container relative z-10 px-4 mx-auto ">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <div className="space-y-6 sm:space-y-8">
            {/* Badge */}
           <div className="inline-flex items-center justify-center w-full px-3 py-2 space-x-2 text-xs font-semibold text-gray-700 bg-white border border-gray-200 rounded-full shadow-sm w- sm:px-4 sm:text-sm sm:w-auto">
  <Star className="w-3 h-3 text-yellow-500 fill-current sm:w-4 sm:h-4" />
  <span className="text-center">#1 Trusted Healthcare Provider</span>
</div>


            {/* Main Heading */}
            <div className="space-y-3 sm:space-y-4">
              <h1 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl md:text-5xl lg:text-6xl">
                Professional
                <span className="block text-[#525fe1]">Healthcare</span>
                <span className="block text-xl font-medium text-gray-600 sm:text-2xl lg:text-3xl">
                  At Your Doorstep
                </span>
              </h1>

              <p className="max-w-lg text-base leading-relaxed text-gray-600 sm:text-lg">
                Experience world-class nursing care with our certified
                professionals. We bring hospital-quality medical care to the
                comfort of your home.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 py-4 sm:gap-6 sm:py-6">
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-[#525fe1] mb-1">
                  15,000+
                </div>
                <div className="text-xs text-gray-600 sm:text-sm">
                  Happy Patients
                </div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-[#ee7f1a] mb-1">
                  24/7
                </div>
                <div className="text-xs text-gray-600 sm:text-sm">
                  Available
                </div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-[#1ba3e5] mb-1">
                  40+
                </div>
                <div className="text-xs text-gray-600 sm:text-sm">Cities</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <button
                onClick={openModal}
                className="group bg-[#525fe1] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg hover:bg-[#4248c9] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 sm:space-x-3 shadow-lg hover:shadow-xl"
              >
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Book Free Consultation</span>
                <ArrowRight className="w-4 h-4 transition-transform sm:w-5 sm:h-5 group-hover:translate-x-1" />
              </button>
              <a
                href="tel:+918739077780"
                className="group border-2 border-[#ee7f1a] text-[#ee7f1a] px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg hover:bg-[#ee7f1a] hover:text-white transition-all duration-300 flex items-center justify-center space-x-2 sm:space-x-3 shadow-md hover:shadow-lg"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          {/* Right Content */}
          <div className="relative">
            {/* Main Image Container */}
            <div className="relative">
              {/* Main Image */}
              <div className="relative overflow-hidden shadow-2xl rounded-2xl">
                <img
                  src="https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Professional healthcare at home"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Floating Cards - Better Positioned */}
              <div className="absolute p-2 bg-white border border-gray-100 shadow-lg top-2 sm:top-4 left-2 sm:left-4 rounded-xl sm:p-3">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-[#1ba3e5] to-[#525fe1] rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900 sm:text-sm">
                      Certified
                    </div>
                    <div className="text-xs text-gray-600">Professionals</div>
                  </div>
                </div>
              </div>

              <div className="absolute p-2 bg-white border border-gray-100 shadow-lg bottom-2 sm:bottom-4 right-2 sm:right-4 rounded-xl sm:p-3">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-[#ee7f1a] to-[#ff9500] rounded-full flex items-center justify-center">
                    <Shield className="w-4 h-4 text-white sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900 sm:text-sm">
                      Insured
                    </div>
                    <div className="text-xs text-gray-600">Coverage</div>
                  </div>
                </div>
              </div>

              {/* Feature Icons - Smaller and Better Positioned */}
              <div className="absolute space-y-2 transform -translate-y-1/2 top-1/2 left-1 sm:left-2 sm:space-y-3">
                <div className="flex items-center justify-center w-8 h-8 border border-gray-200 rounded-full shadow-md sm:w-10 sm:h-10 bg-white/95 backdrop-blur-sm">
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-[#ee7f1a]" />
                </div>
                <div className="flex items-center justify-center w-8 h-8 border border-gray-200 rounded-full shadow-md sm:w-10 sm:h-10 bg-white/95 backdrop-blur-sm">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#525fe1]" />
                </div>
              </div>

              <div className="absolute space-y-2 transform -translate-y-1/2 top-1/2 right-2 sm:right-4 sm:space-y-3">
                <div className="flex items-center justify-center w-6 h-6 border border-gray-100 rounded-full shadow-sm sm:w-8 sm:h-8 bg-white/90 backdrop-blur-sm">
                  <Users className="w-3 h-3 sm:w-4 sm:h-4 text-[#1ba3e5]" />
                </div>
                <div className="flex items-center justify-center w-6 h-6 border border-gray-100 rounded-full shadow-sm sm:w-8 sm:h-8 bg-white/90 backdrop-blur-sm">
                  <Award className="w-3 h-3 sm:w-4 sm:h-4 text-[#ee7f1a]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
    </section>
  );
};

export default Hero;
