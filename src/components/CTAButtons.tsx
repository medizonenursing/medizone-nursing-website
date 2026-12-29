"use client";

import React from "react";
import Link from "next/link";
import { Phone, Calendar, ArrowRight } from "lucide-react";
import BookConsultationButton from "@/components/BookConsultationButton";

interface CTAButtonsProps {
  title?: string;
  description?: string;
  showCallButton?: boolean;
  showBookButton?: boolean;
  showContactButton?: boolean;
  callNumber?: string;
  contactLink?: string;
  className?: string;
}

const CTAButtons: React.FC<CTAButtonsProps> = ({
  title = "Ready to Get Started?",
  description = "Contact us today to discuss your healthcare needs and get professional care at your doorstep.",
  showCallButton = true,
  showBookButton = true,
  showContactButton = false,
  callNumber = "+91 8739077780",
  contactLink = "/contact",
  className = "",
}) => {
  return (
    <div
      className={`bg-gradient-to-br from-slate-50 via-white to-blue-50 rounded-3xl p-6 sm:p-8 lg:p-12 shadow-xl border border-slate-200/50 ${className}`}
    >
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 mb-3 sm:mb-4 leading-tight">
          {title}
        </h2>
        <p className="text-sm sm:text-base lg:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium">
          {description}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 lg:gap-6 justify-center items-center">
        {showCallButton && (
          <a
            href={`tel:${callNumber}`}
            className="group bg-[#ee7f1a] text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base lg:text-lg hover:bg-[#d66a0f] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 sm:space-x-3 shadow-lg hover:shadow-xl w-full sm:w-auto"
          >
            <Phone className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
            <span>Call Now</span>
          </a>
        )}

        {showBookButton && (
          <BookConsultationButton className="group bg-[#525fe1] text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base lg:text-lg hover:bg-[#4248c9] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 sm:space-x-3 shadow-lg hover:shadow-xl w-full sm:w-auto">
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
            <span>Book Consultation</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 group-hover:translate-x-1 transition-transform" />
          </BookConsultationButton>
        )}

        {showContactButton && (
          <Link
            href={contactLink}
            className="group border-2 border-[#525fe1] text-[#525fe1] px-6 sm:px-8 lg:px-10 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base lg:text-lg hover:bg-[#525fe1] hover:text-white transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 sm:space-x-3 shadow-lg hover:shadow-xl w-full sm:w-auto"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 group-hover:translate-x-1 transition-transform" />
          </Link>
        )}
      </div>

      <div className="text-center mt-4 sm:mt-6">
        <p className="text-xs sm:text-sm text-slate-500">
          <strong>Emergency?</strong> Call us directly at{" "}
          <span className="text-[#ee7f1a] font-bold">{callNumber}</span>
        </p>
      </div>
    </div>
  );
};

export default CTAButtons;
