"use client";
import React from "react";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Youtube,
  Heart,
  ArrowUp,
  Star,
  Shield,
  Clock,
  Award,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePublicLocations } from "@/hooks/usePublicLocations";

const Footer: React.FC = () => {
  const cmsLocations = usePublicLocations();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const services = [
    "Critical Care Nursing",
    "Home Healthcare",
    "Post-Operative Care",
    "Elderly Care",
    "Dementia Care",
    "Alzheimer's Care",
    "Parkinson's Care",
    "Pediatric Care",
    "Emergency Response",
    "Chronic Disease Management",
    "Rehabilitation Services",
  ];

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
    { name: "Locations", href: "/locations" },
    { name: "Emergency Care", href: "/contact" },
  ];

  const legalLinks = [
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms & Conditions", href: "/terms-conditions" },
    { name: "Patient Rights", href: "/patient-rights" },
  ];

  const locations = cmsLocations.map((loc) => ({
    name: loc.displayName || loc.name,
    href: `/locations/${loc.slug}`,
  }));

  const certifications = ["ISO 9001:2015 Certified", "NABH Accredited"];

  return (
    <footer className="relative overflow-hidden text-white bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Background Pattern */}

      <div className="relative z-10">
        <div className="container px-4 py-8 mx-auto sm:py-12">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <Image
                    src="/footerlogo.png"
                    width={120}
                    height={80}
                    alt="Medizone Nursing Services — home healthcare services Uttar Pradesh"
                    className="sm:w-36 sm:h-auto"
                  />
                </div>
              </div>
              <p className="text-xs leading-relaxed text-gray-300 sm:text-sm">
                At Medizone Nursing Service, we prioritise the health and
                well-being of our patients and their healthcare team, ensuring
                exceptional care and support.
              </p>

              <div className="space-y-2">
                <div className="flex items-center space-x-3 text-gray-300">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#525fe1]/20 rounded-lg flex items-center justify-center">
                    <Shield className="w-3 h-3 text-[#525fe1]" />
                  </div>
                  <span className="text-xs font-medium">
                    Licensed & Insured
                  </span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#ee7f1a]/20 rounded-lg flex items-center justify-center">
                    <Star className="w-3 h-3 text-[#ee7f1a]" />
                  </div>
                  <span className="text-xs font-medium">
                    98% Patient Satisfaction
                  </span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#1ba3e5]/20 rounded-lg flex items-center justify-center">
                    <Clock className="w-3 h-3 text-[#1ba3e5]" />
                  </div>
                  <span className="text-xs font-medium">
                    24/7 Emergency Services
                  </span>
                </div>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="pb-2 mb-3 text-base font-bold text-white border-b border-gray-700 sm:text-lg sm:mb-4">
                Our Services
              </h4>
              <ul className="space-y-1">
                {services.map((service, index) => (
                  <li key={index}>
                    <a
                      href="/services"
                      className="text-gray-300 hover:text-[#ee7f1a] transition-colors text-xs sm:text-sm font-medium hover:translate-x-1 transform inline-block"
                    >
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="pb-2 mb-3 text-base font-bold text-white border-b border-gray-700 sm:text-lg sm:mb-4">
                Quick Links
              </h4>
              <ul className="space-y-1">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-[#ee7f1a] transition-colors text-xs sm:text-sm font-medium hover:translate-x-1 transform inline-block"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="pb-2 mb-3 text-base font-bold text-white border-b border-gray-700 sm:text-lg sm:mb-4">
                Legal
              </h4>
              <ul className="space-y-1">
                {legalLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-[#ee7f1a] transition-colors text-xs sm:text-sm font-medium hover:translate-x-1 transform inline-block"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="pb-2 mb-3 text-base font-bold text-white border-b border-gray-700 sm:text-lg sm:mb-4">
                Contact Info
              </h4>
              <div className="space-y-3">
                <div className="group">
                  <div className="p-2 transition-all border rounded-lg bg-white/5 hover:bg-white/10 border-white/10">
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center justify-center w-6 h-6 transition-transform rounded-lg bg-gradient-to-br from-red-500 to-orange-500 group-hover:scale-110">
                        <Phone className="w-3 h-3 text-white" />
                      </div>
                      <div>
                        <div className="text-xs font-medium text-gray-400">
                          Emergency Hotline
                        </div>
                        <div className="font-bold text-[#ee7f1a] text-xs">
                          +91 8739077780,+91 9580594899
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="group">
                  <Link
                    href="/contact"
                    className="block p-2 transition-all border rounded-lg bg-white/5 hover:bg-white/10 border-white/10"
                  >
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center justify-center w-6 h-6 transition-transform rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 group-hover:scale-110">
                        <Mail className="w-3 h-3 text-white" />
                      </div>
                      <div>
                        <div className="text-xs font-medium text-gray-400">
                          Email and enquiries
                        </div>
                        <div className="font-bold text-[#ee7f1a] text-xs underline-offset-2 group-hover:underline">
                          info@medizonenursingservices.com
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>

                <div className="group">
                  <div className="p-2 transition-all border rounded-lg bg-white/5 hover:bg-white/10 border-white/10">
                    <div className="flex items-start space-x-2">
                      <div className="flex items-center justify-center w-6 h-6 transition-transform rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 group-hover:scale-110">
                        <MapPin className="w-3 h-3 text-white" />
                      </div>
                      <div>
                        <div className="mb-1 text-xs font-medium text-gray-400">
                          Head office
                        </div>
                        <div className="text-xs text-gray-300 leading-relaxed">
                          C-04, Narayan Nagar, Indira Nagar, Lucknow, Uttar
                          Pradesh 226016, India
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-3">
                <div className="flex justify-between">
                  <h5 className="text-xs font-bold text-white ">
                    Our Locations
                  </h5>
                  <Link href="/locations">
                    <span className="text-xs font-bold text-white cursor-pointer  hover:underline">
                      See All
                    </span>
                  </Link>
                </div>
                <div className="flex flex-wrap gap-1">
                  {locations.map((location, index) => (
                    <a
                      key={index}
                      href={location.href}
                      className="text-gray-300 hover:text-[#ee7f1a] transition-colors text-xs font-medium hover:translate-x-1 transform inline-block bg-white/5 px-2 py-1 rounded hover:bg-white/10"
                    >
                      {location.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Media & Contact Buttons */}
        <div className="border-t border-white/10 bg-black/30">
          <div className="container px-4 py-4 mx-auto sm:py-6">
            <div className="flex flex-col items-center justify-between sm:flex-row">
              {/* Social Media Icons */}
              <div className="flex items-center mb-4 space-x-2 sm:space-x-3 sm:mb-0">
                <h5 className="mr-2 text-xs font-bold text-white sm:text-sm sm:mr-3">
                  Follow Us:
                </h5>
                <a
                  href="https://facebook.com/medizonenursing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center transition-all transform bg-blue-600 rounded-lg w-7 h-7 sm:w-8 sm:h-8 hover:bg-blue-700 hover:scale-110"
                >
                  <Facebook className="w-3 h-3 text-white sm:w-4 sm:h-4" />
                </a>
                <a
                  href="https://instagram.com/medizonenursing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center transition-all transform rounded-lg w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 hover:scale-110"
                >
                  <Instagram className="w-3 h-3 text-white sm:w-4 sm:h-4" />
                </a>
                <a
                  href="https://www.whatsapp.com/channel/0029VatK4Ae8V0ttTzigp42b"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center transition-all transform bg-green-500 rounded-lg w-7 h-7 sm:w-8 sm:h-8 hover:bg-green-600 hover:scale-110"
                  aria-label="WhatsApp"
                >
                  <svg
                    className="w-3 h-3 text-white sm:w-4 sm:h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/@MedizoneNursingServices"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center transition-all transform bg-red-600 rounded-lg w-7 h-7 sm:w-8 sm:h-8 hover:bg-red-700 hover:scale-110"
                  aria-label="Medizone Nursing Services on YouTube"
                >
                  <Youtube className="w-3 h-3 text-white sm:w-4 sm:h-4" />
                </a>
              </div>

              {/* Call & WhatsApp Buttons */}
              <div className="flex items-center space-x-2 sm:space-x-3">
                <a
                  href="tel:+918739077780"
                  className="flex items-center px-3 py-2 space-x-1 text-white transition-all transform bg-green-600 rounded-lg sm:space-x-2 hover:bg-green-700 sm:px-4 hover:scale-105"
                >
                  <Phone className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="text-xs font-bold sm:text-sm">Call Now</span>
                </a>
                <a
                  href="https://wa.me/918739077780"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center px-3 py-2 space-x-1 text-white transition-all transform bg-green-500 rounded-lg sm:space-x-2 hover:bg-green-600 sm:px-4 hover:scale-105"
                >
                  <svg
                    className="w-3 h-3 sm:w-4 sm:h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                  </svg>
                  <span className="text-xs font-bold sm:text-sm">WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 bg-black/50">
          <div className="container px-4 py-3 mx-auto sm:py-4">
            <div className="flex flex-col items-center justify-between sm:flex-row">
              <div className="flex items-center mb-3 space-x-2 text-gray-400 sm:space-x-3 sm:mb-0">
                <Heart className="w-3 h-3 text-red-400 sm:w-4 sm:h-4" />
                <p className="text-xs font-medium sm:text-sm">
                  &copy; 2026 Medizone Nursing Services. All Rights Reserved. |
                  <span className="text-[#ee7f1a] font-bold ml-1">
                    Best Home Care Service
                  </span>
                </p>
              </div>
              <div className="flex items-center space-x-3 sm:space-x-4">
                {/* <div className="text-xs text-gray-500">
                  Developed by{" "}
                  <a
                    href="https://neptastic.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#ee7f1a] font-bold hover:text-white transition-colors"
                  >
                    Neptastic Creative Hub
                  </a>
                </div> */}
                <button
                  onClick={scrollToTop}
                  className="bg-[#1ba3e5] text-white w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center transition-all transform hover:scale-110 shadow-lg hover:shadow-[#1ba3e5]/50"
                >
                  <ArrowUp className="w-3 h-3 sm:w-4 sm:h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
