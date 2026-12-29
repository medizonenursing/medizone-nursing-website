"use client";

import React, { useState, useEffect } from "react";
import { Bookmark, Calendar, X } from "lucide-react";
import BookConsultationButton from "@/components/BookConsultationButton";

const FloatingBookmark: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    // Show the bookmark button after scrolling down a bit
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsVisible(scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Expanded State */}
      {isExpanded && (
        <div className="mb-4 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 w-64 animate-in slide-in-from-bottom-2 duration-300">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-slate-900 text-sm">Quick Actions</h3>
            <button
              onClick={() => setIsExpanded(false)}
              className="text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2">
            <BookConsultationButton
              onClick={() => setIsExpanded(false)}
              className="flex items-center space-x-3 w-full bg-[#525fe1] text-white px-4 py-3 rounded-xl font-semibold text-sm hover:bg-[#4248c9] transition-all transform hover:scale-105 shadow-lg"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Consultation</span>
            </BookConsultationButton>

            <a
              href="tel:+918739077780"
              className="flex items-center space-x-3 w-full bg-[#ee7f1a] text-white px-4 py-3 rounded-xl font-semibold text-sm hover:bg-[#d66a0f] transition-all transform hover:scale-105 shadow-lg"
            >
              <Bookmark className="w-4 h-4" />
              <span>Call Now</span>
            </a>

            <a
              href="https://wa.me/918739077780"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 w-full bg-green-500 text-white px-4 py-3 rounded-xl font-semibold text-sm hover:bg-green-600 transition-all transform hover:scale-105 shadow-lg"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
              </svg>
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-200">
            <p className="text-xs text-slate-500 text-center">
              <strong>Emergency?</strong> Call{" "}
              <span className="text-[#ee7f1a] font-bold">+91 8739077780</span>
            </p>
          </div>
        </div>
      )}

      {/* Main Bookmark Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="bg-gradient-to-r from-[#525fe1] to-[#1ba3e5] text-white w-14 h-14 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center group"
        aria-label="Quick actions menu"
      >
        <Bookmark className="w-6 h-6 group-hover:rotate-12 transition-transform" />
      </button>
    </div>
  );
};

export default FloatingBookmark;
