import React from "react";
import Link from "next/link";
import {
  Phone,
  Calendar,
  Package,
  ArrowRight,
  MapPin,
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

const PageSections: React.FC = () => {
  const locations = [
    {
      name: "Lucknow",
      icon: <Landmark className="w-6 h-6 sm:w-8 sm:h-8" />,
      color: "from-blue-500 to-cyan-500",
      href: "/locations/lucknow",
    },
    {
      name: "Gorakhpur",
      icon: <Mountain className="w-6 h-6 sm:w-8 sm:h-8" />,
      color: "from-green-500 to-emerald-500",
      href: "/locations/gorakhpur",
    },
    {
      name: "Kanpur",
      icon: <Factory className="w-6 h-6 sm:w-8 sm:h-8" />,
      color: "from-purple-500 to-violet-500",
      href: "/locations/kanpur",
    },
    {
      name: "Allahabad",
      icon: <Heart className="w-6 h-6 sm:w-8 sm:h-8" />,
      color: "from-pink-500 to-rose-500",
      href: "/locations/allahabad",
    },
    {
      name: "Noida",
      icon: <Building2 className="w-6 h-6 sm:w-8 sm:h-8" />,
      color: "from-orange-500 to-red-500",
      href: "/locations/noida",
    },
    {
      name: "Delhi",
      icon: <Landmark className="w-6 h-6 sm:w-8 sm:h-8" />,
      color: "from-indigo-500 to-blue-500",
      href: "/locations/delhi",
    },
    {
      name: "Greater Noida",
      icon: <Building className="w-6 h-6 sm:w-8 sm:h-8" />,
      color: "from-teal-500 to-cyan-500",
      href: "/locations/greater-noida",
    },
    {
      name: "Faridabad",
      icon: <Factory className="w-6 h-6 sm:w-8 sm:h-8" />,
      color: "from-yellow-500 to-orange-500",
      href: "/locations/faridabad",
    },
    {
      name: "Ghaziabad",
      icon: <Building2 className="w-6 h-6 sm:w-8 sm:h-8" />,
      color: "from-red-500 to-pink-500",
      href: "/locations/ghaziabad",
    },
    {
      name: "Gurgaon",
      icon: <Briefcase className="w-6 h-6 sm:w-8 sm:h-8" />,
      color: "from-blue-500 to-indigo-500",
      href: "/locations/gurgaon",
    },
    {
      name: "Dehradun",
      icon: <Mountain className="w-6 h-6 sm:w-8 sm:h-8" />,
      color: "from-green-500 to-teal-500",
      href: "/locations/dehradun",
    },
    {
      name: "Mohali",
      icon: <TreePine className="w-6 h-6 sm:w-8 sm:h-8" />,
      color: "from-purple-500 to-pink-500",
      href: "/locations/mohali",
    },
    {
      name: "Mumbai",
      icon: <Plane className="w-6 h-6 sm:w-8 sm:h-8" />,
      color: "from-orange-500 to-yellow-500",
      href: "/locations/mumbai",
    },
    {
      name: "Nagpur",
      icon: <Train className="w-6 h-6 sm:w-8 sm:h-8" />,
      color: "from-red-500 to-orange-500",
      href: "/locations/nagpur",
    },
    {
      name: "Chandigarh",
      icon: <GraduationCap className="w-6 h-6 sm:w-8 sm:h-8" />,
      color: "from-blue-500 to-purple-500",
      href: "/locations/chandigarh",
    },
  ];

  return (
    <div className="py-12 sm:py-16 lg:py-20">
      {/* Service Locations */}
      <div className="mb-16 sm:mb-20">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 mb-4 sm:mb-6 leading-tight">
            Our Service
            <span className="block text-[#525fe1]">Locations</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We provide our healthcare services across major cities in India.
            Select your city to view available services and get professional
            care at your doorstep.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6">
          {locations.map((location, index) => (
            <Link
              key={index}
              href={location.href}
              className="group bg-white border-2 border-slate-200 rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 hover:border-[#525fe1] hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center"
            >
              <div
                className={`w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 bg-gradient-to-br ${location.color} rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-2 sm:mb-3 lg:mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
              >
                {location.icon}
              </div>
              <h4 className="font-black text-slate-900 group-hover:text-[#ee7f1a] transition-colors text-xs sm:text-sm lg:text-base">
                {location.name}
              </h4>
            </Link>
          ))}
        </div>
        <div className="text-center mt-6 sm:mt-8">
          <Link href="/locations">
            <button className="group bg-[#525fe1] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg hover:bg-[#4248c9] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 sm:space-x-3 shadow-lg hover:shadow-xl mx-auto">
              <span>View All Locations</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16 lg:mb-20">
        <div className="bg-gradient-to-br from-[#525fe1] to-[#1ba3e5] rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-white shadow-xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 sm:hover:-translate-y-4">
          <div className="text-center">
            <Phone className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-4 sm:mb-6" />
            <h3 className="text-xl sm:text-2xl font-black mb-3 sm:mb-4">
              Emergency Contact
            </h3>
            <p className="text-white/90 mb-4 sm:mb-6 font-medium text-sm sm:text-base">
              Need immediate medical assistance? Our emergency team is available
              24/7.
            </p>
            <div className="space-y-3 sm:space-y-4">
              <a
                href="tel:+918739077780"
                className="w-full bg-white text-slate-900 px-4 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl font-bold hover:bg-slate-100 transition-all transform hover:scale-105 text-sm sm:text-base block text-center"
              >
                🚨 Emergency: +91 8739077780
              </a>
              <Link
                href="/contact"
                className="w-full border-2 border-white text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl font-bold hover:bg-white hover:text-slate-900 transition-all block text-center text-sm sm:text-base"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#ee7f1a] to-[#d66a0f] rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-white shadow-xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 sm:hover:-translate-y-4">
          <div className="text-center">
            <Calendar className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-4 sm:mb-6" />
            <h3 className="text-xl sm:text-2xl font-black mb-3 sm:mb-4">
              Book Consultation
            </h3>
            <p className="text-white/90 mb-4 sm:mb-6 font-medium text-sm sm:text-base">
              Schedule a free consultation with our healthcare experts to
              discuss your needs.
            </p>
            <div className="space-y-3 sm:space-y-4">
              <Link
                href="/contact"
                className="w-full bg-white text-slate-900 px-4 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl font-bold hover:bg-slate-100 transition-all transform hover:scale-105 block text-center text-sm sm:text-base"
              >
                Book Free Consultation
              </Link>
              <Link
                href="/services"
                className="w-full border-2 border-white text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl font-bold hover:bg-white hover:text-slate-900 transition-all block text-center text-sm sm:text-base"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#1ba3e5] to-[#525fe1] rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-white shadow-xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 sm:hover:-translate-y-4">
          <div className="text-center">
            <Package className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-4 sm:mb-6" />
            <h3 className="text-xl sm:text-2xl font-black mb-3 sm:mb-4">
              Medical Equipment
            </h3>
            <p className="text-white/90 mb-4 sm:mb-6 font-medium text-sm sm:text-base">
              Rent or purchase medical equipment for your home healthcare needs.
            </p>
            <div className="space-y-3 sm:space-y-4">
              <Link
                href="/equipment"
                className="w-full bg-white text-slate-900 px-4 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl font-bold hover:bg-slate-100 transition-all transform hover:scale-105 block text-center text-sm sm:text-base"
              >
                Browse Equipment
              </Link>
              <Link
                href="/contact"
                className="w-full border-2 border-white text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl font-bold hover:bg-white hover:text-slate-900 transition-all block text-center text-sm sm:text-base"
              >
                Get Quote
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Resources */}
      <div className="text-center">
        <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mb-6 sm:mb-8">
          Additional Resources
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <Link
            href="/about"
            className="bg-white border-2 border-slate-200 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:border-[#525fe1] hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 text-center group"
          >
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-[#525fe1] to-[#1ba3e5] rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
              <MapPin className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <h4 className="font-bold text-slate-900 mb-2 text-sm sm:text-base">
              About Us
            </h4>
            <p className="text-slate-600 text-xs sm:text-sm">
              Learn more about our mission and values
            </p>
          </Link>

          <Link
            href="/services"
            className="bg-white border-2 border-slate-200 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:border-[#ee7f1a] hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 text-center group"
          >
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-[#ee7f1a] to-orange-500 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
              <Package className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <h4 className="font-bold text-slate-900 mb-2 text-sm sm:text-base">
              Our Services
            </h4>
            <p className="text-slate-600 text-xs sm:text-sm">
              Explore our comprehensive healthcare services
            </p>
          </Link>

          <Link
            href="/contact"
            className="bg-white border-2 border-slate-200 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:border-[#1ba3e5] hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 text-center group"
          >
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-[#1ba3e5] to-[#525fe1] rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
              <Phone className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <h4 className="font-bold text-slate-900 mb-2 text-sm sm:text-base">
              Contact Us
            </h4>
            <p className="text-slate-600 text-xs sm:text-sm">
              Get in touch with our healthcare team
            </p>
          </Link>

          <Link
            href="/locations"
            className="bg-white border-2 border-slate-200 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:border-[#525fe1] hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 text-center group"
          >
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
              <MapPin className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <h4 className="font-bold text-slate-900 mb-2 text-sm sm:text-base">
              Locations
            </h4>
            <p className="text-slate-600 text-xs sm:text-sm">
              Find services in your city
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PageSections;
