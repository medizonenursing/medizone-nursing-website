"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone, Mail, MapPin, ChevronDown, Clock } from "lucide-react";
import Image from "next/image";
import { useModal } from "@/context/ModalContext";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const { openModal } = useModal();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isServicesOpen &&
        !(event.target as Element).closest(".services-dropdown")
      ) {
        setIsServicesOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isServicesOpen]);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMenuOpen &&
        !(event.target as Element).closest("#mobile-menu") &&
        !(event.target as Element).closest(
          "button[aria-label='Toggle mobile menu']"
        )
      ) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  // Close mobile menu when pressing escape key
  useEffect(() => {
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
        setIsMobileServicesOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener("keydown", handleEscapeKey);
    }

    return () => document.removeEventListener("keydown", handleEscapeKey);
  }, [isMenuOpen]);

  return (
    <>
      {/* Contact info bar */}
      <div
        className="sticky top-0 z-50 py-2 overflow-x-hidden text-white bg-black border-b border-slate-700"
        role="banner"
      >
        <div className="container px-4 mx-auto">
          <div className="flex items-center justify-between w-full space-x-2 text-xs sm:flex-row sm:text-sm animate-marquee sm:animate-none whitespace-nowrap">
            <div className="flex items-center justify-center flex-1 w-full space-x-3 sm:justify-start sm:space-x-6">
              <div className="flex items-center space-x-1 sm:space-x-2 hover:text-[#ee7f1a] transition-colors cursor-pointer justify-center w-full sm:w-auto">
                <Phone className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden="true" />
                <span className="text-xs font-medium sm:text-sm">
                  <a
                    href="tel:+918739077780"
                    aria-label="Emergency contact number"
                  >
                    Emergency: +918739077780
                  </a>
                </span>
              </div>
              <div className=" flex items-center space-x-2 hover:text-[#1ba3e5] transition-colors cursor-pointer ">
                <Mail className="w-4 h-4" aria-hidden="true" />
                <a
                  href="mailto:info@medizonenursingservices.com"
                  aria-label="Email us"
                  className="text-xs sm:text-sm"
                >
                  info@medizonenursingservices.com
                </a>
              </div>
            </div>
            <div className="flex items-center space-x-4 md:flex ">
              <div className="flex items-center space-x-4 text-[#1ba3e5] px-10  whitespace-nowrap">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <span className="text-xs font-medium sm:text-sm">
                  24/7 Available
                </span>
              </div>

              <div className="flex items-center ml-4 space-x-2 truncate md:ml-0 ">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span className="text-xs sm:text-sm">
                  Serving 40+ Cities Across India
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <header
        className={`sticky top-8 z-40 transition-all duration-500 bg-[#5360e2]/10 backdrop-blur-md border-b border-[#5360e2]/20 shadow-lg${isScrolled
          ? " bg-white/80 backdrop-blur-xl shadow-2xl border-b border-[#5360e2]/30"
          : " bg-white/60 backdrop-blur-md"
          }`}
        role="banner"
      >
        <nav
          className="container px-4 py-3 mx-auto sm:py-4"
          role="navigation"
          aria-label="Main navigation"
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center px-2 space-x-2 sm:space-x-4 sm:px-8">
              <Link href="/">
                <Image
                  src="/logo.png"
                  width={60}
                  height={40}
                  alt="Medizone Nursing Services Logo"
                  priority
                  className="sm:w-20 sm:h-auto"
                />
              </Link>
            </div>

            {/* Desktop menu */}
            <div
              className="items-center hidden space-x-6 lg:flex xl:space-x-8"
              role="menubar"
            >
              <Link
                href="/"
                className="relative group text-slate-700 hover:text-[#ee7f1a] transition-all duration-300 font-semibold text-sm xl:text-base"
                role="menuitem"
                aria-label="Go to home page"
              >
                Home
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#ee7f1a] via-[#525fe1] to-[#1ba3e5] transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link
                href="/about"
                className="relative group text-slate-700 hover:text-[#ee7f1a] transition-all duration-300 font-semibold text-sm xl:text-base"
                role="menuitem"
                aria-label="Go to about page"
              >
                About
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#ee7f1a] via-[#525fe1] to-[#1ba3e5] transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link
                href="/locations"
                className="relative group text-slate-700 hover:text-[#ee7f1a] transition-all duration-300 font-semibold text-sm xl:text-base"
                role="menuitem"
                aria-label="Go to locations page"
              >
                Locations
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#ee7f1a] via-[#525fe1] to-[#1ba3e5] transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <div className="relative group services-dropdown">
                <button
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  className="flex items-center space-x-1 text-slate-700 hover:text-[#ee7f1a] transition-all duration-300 font-semibold text-sm xl:text-base"
                  role="menuitem"
                  aria-label="Services dropdown menu"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${isServicesOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#ee7f1a] via-[#525fe1] to-[#1ba3e5] transition-all duration-300 group-hover:w-full"></span>

                {/* Services Dropdown */}
                {isServicesOpen && (
                  <div className="absolute left-0 z-50 w-48 py-2 mt-2 bg-white border rounded-lg shadow-xl top-full border-slate-200">
                    <a
                      href="/services"
                      className="block px-4 py-2 text-slate-700 hover:text-[#ee7f1a] hover:bg-slate-50 transition-colors text-sm"
                    >
                      All Services
                    </a>
                    <a
                      href="/services/on-call-services"
                      className="block px-4 py-2 text-slate-700 hover:text-[#ee7f1a] hover:bg-slate-50 transition-colors text-sm"
                    >
                      On Call Services
                    </a>
                    <a
                      href="/equipment"
                      className="block px-4 py-2 text-slate-700 hover:text-[#ee7f1a] hover:bg-slate-50 transition-colors text-sm"
                    >
                      Equipment
                    </a>
                    <a
                      href="/lab-tests"
                      className="block px-4 py-2 text-slate-700 hover:text-[#ee7f1a] hover:bg-slate-50 transition-colors text-sm"
                    >
                      Lab Tests
                    </a>
                    <a
                      href="/services/AirAmbulance"
                      className="block px-4 py-2 text-slate-700 hover:text-[#ee7f1a] hover:bg-slate-50 transition-colors text-sm"
                    >
                      Ambulance
                    </a>
                    <a
                      href="/services/corporatehealthcheckup"
                      className="block px-4 py-2 text-slate-700 hover:text-[#ee7f1a] hover:bg-slate-50 transition-colors text-sm"
                    >
                      Corporate Health Checkup
                    </a>
                  </div>
                )}
              </div>

              <Link
                href="/gallery"
                className="relative group text-slate-700 hover:text-[#ee7f1a] transition-all duration-300 font-semibold text-sm xl:text-base"
                role="menuitem"
                aria-label="Go to gallery page"
              >
                Gallery
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#ee7f1a] via-[#525fe1] to-[#1ba3e5] transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link
                href="/blogs"
                className="relative group text-slate-700 hover:text-[#ee7f1a] transition-all duration-300 font-semibold text-sm xl:text-base"
                role="menuitem"
                aria-label="Go to blogs page"
              >
                Blogs
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#ee7f1a] via-[#525fe1] to-[#1ba3e5] transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link
                href="/careers"
                className="relative group text-slate-700 hover:text-[#ee7f1a] transition-all duration-300 font-semibold text-sm xl:text-base"
                role="menuitem"
                aria-label="Go to careers page"
              >
                Careers
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#ee7f1a] via-[#525fe1] to-[#1ba3e5] transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link
                href="/partner-with-us"
                className="relative group text-slate-700 hover:text-[#ee7f1a] transition-all duration-300 font-semibold text-sm xl:text-base"
                role="menuitem"
                aria-label="Go to partner with us page"
              >
                Partner with us
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#ee7f1a] via-[#525fe1] to-[#1ba3e5] transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link
                href="/contact"
                className="relative group text-slate-700 hover:text-[#ee7f1a] transition-all duration-300 font-semibold text-sm xl:text-base"
                role="menuitem"
                aria-label="Go to contact page"
              >
                Contact
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#ee7f1a] via-[#525fe1] to-[#1ba3e5] transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <button
                onClick={openModal}
                className="bg-[#525fe1] text-white px-4 sm:px-6 lg:px-8 py-2 sm:py-3 rounded-full hover:bg-[#ee7f1a] transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl font-semibold text-xs sm:text-sm lg:text-base"
                aria-label="Book consultation"
              >
                Book Consultation
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              className="p-2 transition-colors lg:hidden sm:p-3 rounded-xl hover:bg-slate-100"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle mobile menu"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Mobile menu */}
          {isMenuOpen && (
            <div
              id="mobile-menu"
              className="py-4 mt-4 border-t border-b shadow-xl lg:hidden bg-white/95 backdrop-blur-xl border-slate-200 rounded-xl"
              role="menu"
              aria-label="Mobile navigation menu"
            >
              <div className="flex flex-col px-4 space-y-2">
                <Link
                  href="/"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-slate-700 hover:text-[#ee7f1a] transition-colors font-semibold py-2.5 px-3 rounded-lg hover:bg-slate-50 text-sm sm:text-base"
                  role="menuitem"
                >
                  Home
                </Link>

                <Link
                  href="/about"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-slate-700 hover:text-[#ee7f1a] transition-colors font-semibold py-2.5 px-3 rounded-lg hover:bg-slate-50 text-sm sm:text-base"
                  role="menuitem"
                >
                  About
                </Link>

                <Link
                  href="/locations"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-slate-700 hover:text-[#ee7f1a] transition-colors font-semibold py-2.5 px-3 rounded-lg hover:bg-slate-50 text-sm sm:text-base"
                  role="menuitem"
                >
                  Locations
                </Link>

                {/* Services Section in Mobile */}
                <div className="space-y-1">
                  <button
                    onClick={() =>
                      setIsMobileServicesOpen(!isMobileServicesOpen)
                    }
                    className="flex items-center justify-between w-full px-3 py-2.5 text-slate-700 hover:text-[#ee7f1a] transition-colors font-semibold rounded-lg hover:bg-slate-50 text-sm sm:text-base"
                    role="menuitem"
                    aria-label="Toggle services submenu"
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${isMobileServicesOpen ? "rotate-180" : ""
                        }`}
                    />
                  </button>

                  {isMobileServicesOpen && (
                    <div className="ml-4 space-y-1">
                      <a
                        href="/services"
                        onClick={() => setIsMenuOpen(false)}
                        className="text-slate-700 hover:text-[#ee7f1a] transition-colors font-medium py-2 px-3 rounded-lg hover:bg-slate-50 block text-sm sm:text-base"
                        role="menuitem"
                      >
                        All Services
                      </a>
                      <a
                        href="/services/on-call-services"
                        onClick={() => setIsMenuOpen(false)}
                        className="text-slate-700 hover:text-[#ee7f1a] transition-colors font-medium py-2 px-3 rounded-lg hover:bg-slate-50 block text-sm sm:text-base"
                        role="menuitem"
                      >
                        On Call Services
                      </a>
                      <a
                        href="/equipment"
                        onClick={() => setIsMenuOpen(false)}
                        className="text-slate-700 hover:text-[#ee7f1a] transition-colors font-medium py-2 px-3 rounded-lg hover:bg-slate-50 block text-sm sm:text-base"
                        role="menuitem"
                      >
                        Equipment
                      </a>
                      <a
                        href="/lab-tests"
                        onClick={() => setIsMenuOpen(false)}
                        className="text-slate-700 hover:text-[#ee7f1a] transition-colors font-medium py-2 px-3 rounded-lg hover:bg-slate-50 block text-sm sm:text-base"
                        role="menuitem"
                      >
                        Lab Tests
                      </a>
                      <a
                        href="/services/AirAmbulance"
                        onClick={() => setIsMenuOpen(false)}
                        className="text-slate-700 hover:text-[#ee7f1a] transition-colors font-medium py-2 px-3 rounded-lg hover:bg-slate-50 block text-sm sm:text-base"
                        role="menuitem"
                      >
                        Ambulance
                      </a>
                      <a
                        href="/services/corporatehealthcheckup"
                        onClick={() => setIsMenuOpen(false)}
                        className="text-slate-700 hover:text-[#ee7f1a] transition-colors font-medium py-2 px-3 rounded-lg hover:bg-slate-50 block text-sm sm:text-base"
                        role="menuitem"
                      >
                        Corporate Health Checkup
                      </a>
                    </div>
                  )}
                </div>

                <Link
                  href="/gallery"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-slate-700 hover:text-[#ee7f1a] transition-colors font-semibold py-2.5 px-3 rounded-lg hover:bg-slate-50 text-sm sm:text-base"
                  role="menuitem"
                >
                  Gallery
                </Link>

                <Link
                  href="/blogs"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-slate-700 hover:text-[#ee7f1a] transition-colors font-semibold py-2.5 px-3 rounded-lg hover:bg-slate-50 text-sm sm:text-base"
                  role="menuitem"
                >
                  Blogs
                </Link>

                <Link
                  href="/careers"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-slate-700 hover:text-[#ee7f1a] transition-colors font-semibold py-2.5 px-3 rounded-lg hover:bg-slate-50 text-sm sm:text-base"
                  role="menuitem"
                >
                  Careers
                </Link>

                <Link
                  href="/partner-with-us"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-slate-700 hover:text-[#ee7f1a] transition-colors font-semibold py-2.5 px-3 rounded-lg hover:bg-slate-50 text-sm sm:text-base"
                  role="menuitem"
                >
                  Partner with us
                </Link>

                <Link
                  href="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-slate-700 hover:text-[#ee7f1a] transition-colors font-semibold py-2.5 px-3 rounded-lg hover:bg-slate-50 text-sm sm:text-base"
                  role="menuitem"
                >
                  Contact
                </Link>

                <button
                  onClick={() => {
                    openModal();
                    setIsMenuOpen(false);
                  }}
                  className="bg-[#525fe1] text-white px-4 sm:px-6 py-3 rounded-full hover:bg-[#ee7f1a] transition-all font-semibold mt-3 w-full text-center block text-sm sm:text-base"
                  aria-label="Book consultation from mobile menu"
                >
                  Book Consultation
                </button>
              </div>
            </div>
          )}
        </nav>
      </header>
    </>
  );
};

export default Header;
