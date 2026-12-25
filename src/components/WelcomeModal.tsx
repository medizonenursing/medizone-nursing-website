"use client";

import { useState, useEffect } from "react";
import { submitInquiry } from "@/lib/api";
import {
  X,
  Phone,
  Mail,
  MapPin,
  Send,
  User,
  MessageCircle,
  CheckCircle,
  Building2,
  Home,
  Heart,
  Stethoscope,
  Mountain,
  TreePine,
  Car,
  Train,
  Plane,
  Bus,
  Building,
  Factory,
  Castle,
  Landmark,
  GraduationCap,
  Briefcase,
  ShoppingBag,
} from "lucide-react";

interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WelcomeModal: React.FC<WelcomeModalProps> = ({ isOpen, onClose }) => {
  const [selectedCity, setSelectedCity] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    } else {
      setTimeout(() => setIsVisible(false), 300);
    }
  }, [isOpen]);

  const cities = [
    {
      name: "Lucknow",
      icon: <Landmark className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: "from-blue-500 to-cyan-500",
      desc: "City of Nawabs",
    },
    {
      name: "Gorakhpur",
      icon: <Mountain className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: "from-green-500 to-emerald-500",
      desc: "Gateway to Nepal",
    },
    {
      name: "Kanpur",
      icon: <Factory className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: "from-purple-500 to-violet-500",
      desc: "Leather City",
    },
    {
      name: "Allahabad",
      icon: <Heart className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: "from-pink-500 to-rose-500",
      desc: "Prayag",
    },
    {
      name: "Noida",
      icon: <Building2 className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: "from-orange-500 to-red-500",
      desc: "New Okhla",
    },
    {
      name: "Delhi",
      icon: <Landmark className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: "from-indigo-500 to-blue-500",
      desc: "Capital City",
    },
    {
      name: "Greater Noida",
      icon: <Building className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: "from-teal-500 to-cyan-500",
      desc: "Industrial Hub",
    },
    {
      name: "Faridabad",
      icon: <Factory className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: "from-yellow-500 to-orange-500",
      desc: "Industrial City",
    },
    {
      name: "Ghaziabad",
      icon: <Building2 className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: "from-red-500 to-pink-500",
      desc: "Gateway City",
    },
    {
      name: "Gurgaon",
      icon: <Briefcase className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: "from-blue-500 to-indigo-500",
      desc: "Cyber City",
    },
    {
      name: "Dehradun",
      icon: <Mountain className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: "from-green-500 to-teal-500",
      desc: "Valley City",
    },
    {
      name: "Mohali",
      icon: <TreePine className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: "from-purple-500 to-pink-500",
      desc: "Garden City",
    },
    {
      name: "Mumbai",
      icon: <Plane className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: "from-orange-500 to-yellow-500",
      desc: "City of Dreams",
    },
    {
      name: "Nagpur",
      icon: <Train className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: "from-red-500 to-orange-500",
      desc: "Orange City",
    },
    {
      name: "Chandigarh",
      icon: <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: "from-blue-500 to-purple-500",
      desc: "City Beautiful",
    },
  ];

  const services = [
    "Patient Care At Home",
    "Male/Female Nurses",
    "Male/Female Nursing Attendants",
    "Elder/Old & Senior Citizen Takecare",
    "Physiotherapy Service",
    "Ayahs for Baby/Elder Care",
    "Baby Care/New Born Baby Care",
    "Tracheostomy Care",
    "Injection On Call",
    "Medical Equipments on Rent/Sale",
  ];

  const handleCitySelect = (city: string) => {
    setSelectedCity(city);
    setShowForm(true);
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const { success } = await submitInquiry({
      name: formData.name.trim(),
      email: formData.email.trim(),
      phoneNumber: formData.phone.trim(),
      message: formData.message.trim() || undefined,
      source: "Homepage - Welcome Modal",
      serviceInterest: formData.service ? String(formData.service) : undefined,
    });

    setIsSubmitting(false);
    if (success) {
      setSubmitSuccess(true);
      setTimeout(() => {
        onClose();
        setSubmitSuccess(false);
        setFormData({
          name: "",
          phone: "",
          email: "",
          service: "",
          message: "",
        });
        setSelectedCity("");
        setShowForm(false);
      }, 3000);
    }
  };

  const handleBack = () => {
    setShowForm(false);
    setSelectedCity("");
  };

  if (!isOpen && !isVisible) return null;

  return (
    <div
      className={`fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 transition-opacity duration-300 ${
        isOpen ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className={`bg-white rounded-2xl sm:rounded-3xl w-full max-w-sm sm:max-w-2xl lg:max-w-4xl max-h-[90vh] sm:max-h-[85vh] overflow-hidden shadow-2xl transform transition-all duration-300 ${
          isOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
        }`}
      >
        {/* Header */}
        <div className="relative p-3 sm:p-4 lg:p-6 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-white">
          <button
            onClick={onClose}
            className="absolute top-2 right-2 sm:top-3 sm:right-3 w-8 h-8 sm:w-10 sm:h-10 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 z-10"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600" />
          </button>

          <div className="text-center pr-8 sm:pr-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 bg-gradient-to-br from-[#ee7f1a] to-orange-500 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-2 sm:mb-3 lg:mb-4 shadow-xl">
              <MapPin className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-white" />
            </div>
            <h2 className="text-lg sm:text-xl lg:text-3xl font-black text-slate-900 mb-1 sm:mb-2">
              {showForm ? `Services in ${selectedCity}` : "Select a City"}
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-slate-600 font-medium">
              {showForm
                ? "Get professional nursing care at your doorstep"
                : "Choose your city to see available services"}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="p-3 sm:p-4 lg:p-6 overflow-y-auto max-h-[calc(90vh-120px)] sm:max-h-[calc(85vh-140px)]">
          {!showForm ? (
            // City Selection Grid
            <div className="space-y-3 sm:space-y-4 lg:space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3 lg:gap-4">
                {cities.map((city, index) => (
                  <button
                    key={index}
                    onClick={() => handleCitySelect(city.name)}
                    className="group bg-white border-2 border-slate-200 rounded-xl sm:rounded-2xl p-2 sm:p-3 lg:p-4 hover:border-[#ee7f1a] hover:shadow-lg transition-all duration-200 transform hover:scale-105"
                  >
                    <div
                      className={`w-8 h-8 sm:w-10 sm:h-10 lg:w-10 lg:h-10 xl:w-12 xl:h-12 bg-gradient-to-br ${city.color} rounded-lg sm:rounded-xl flex items-center justify-center mx-auto mb-1 sm:mb-2 lg:mb-2 xl:mb-3 group-hover:scale-110 transition-transform`}
                    >
                      <div className="text-white">{city.icon}</div>
                    </div>
                    <p className="text-xs sm:text-sm lg:text-sm xl:text-base font-bold text-slate-900 text-center mb-1">
                      {city.name}
                    </p>
                    <p className="text-xs lg:text-xs xl:text-sm text-slate-500 text-center">
                      {city.desc}
                    </p>
                  </button>
                ))}
              </div>

              <div className="text-center pt-2 sm:pt-3 lg:pt-4">
                <p className="text-xs sm:text-sm text-slate-500">
                  Select your city to view available nursing services and get a
                  free consultation
                </p>
              </div>
            </div>
          ) : !submitSuccess ? (
            // Form
            <form
              onSubmit={handleSubmit}
              className="space-y-3 sm:space-y-4 lg:space-y-6 max-w-lg lg:max-w-2xl xl:max-w-3xl mx-auto"
            >
              <div className="flex items-center justify-center mb-3 sm:mb-4 lg:mb-6">
                <button
                  type="button"
                  onClick={handleBack}
                  className="flex items-center space-x-1 sm:space-x-2 text-[#ee7f1a] hover:text-[#d66a0f] transition-colors"
                >
                  <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="font-medium text-xs sm:text-sm lg:text-base">
                    ← Back to cities
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6">
                <div>
                  <label className="block text-xs sm:text-sm lg:text-base font-bold text-slate-700 mb-1 sm:mb-2 lg:mb-3">
                    Your Name *
                  </label>
                  <div className="relative group">
                    <User className="absolute left-2 sm:left-3 lg:left-4 top-1/2 transform -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-slate-400 group-focus-within:text-[#ee7f1a] transition-colors" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-8 sm:pl-10 lg:pl-12 pr-2 sm:pr-3 lg:pr-4 py-2 sm:py-3 lg:py-4 xl:py-5 border border-slate-300 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#ee7f1a] focus:border-transparent font-medium transition-all duration-200 text-xs sm:text-sm lg:text-base"
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm lg:text-base font-bold text-slate-700 mb-1 sm:mb-2 lg:mb-3">
                    Phone Number *
                  </label>
                  <div className="relative group">
                    <Phone className="absolute left-2 sm:left-3 lg:left-4 top-1/2 transform -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-slate-400 group-focus-within:text-[#ee7f1a] transition-colors" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-8 sm:pl-10 lg:pl-12 pr-2 sm:pr-3 lg:pr-4 py-2 sm:py-3 lg:py-4 xl:py-5 border border-slate-300 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#ee7f1a] focus:border-transparent font-medium transition-all duration-200 text-xs sm:text-sm lg:text-base"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm lg:text-base font-bold text-slate-700 mb-1 sm:mb-2 lg:mb-3">
                  Email (Optional)
                </label>
                <div className="relative group">
                  <Mail className="absolute left-2 sm:left-3 lg:left-4 top-1/2 transform -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-slate-400 group-focus-within:text-[#ee7f1a] transition-colors" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full pl-8 sm:pl-10 lg:pl-12 pr-2 sm:pr-3 lg:pr-4 py-2 sm:py-3 lg:py-4 xl:py-5 border border-slate-300 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#ee7f1a] focus:border-transparent font-medium transition-all duration-200 text-xs sm:text-sm lg:text-base"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm lg:text-base font-bold text-slate-700 mb-1 sm:mb-2 lg:mb-3">
                  Service Required *
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  required
                  className="w-full px-2 sm:px-3 lg:px-4 py-2 sm:py-3 lg:py-4 xl:py-5 border border-slate-300 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#ee7f1a] focus:border-transparent font-medium transition-all duration-200 text-xs sm:text-sm lg:text-base"
                >
                  <option value="">Select a service</option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs sm:text-sm lg:text-base font-bold text-slate-700 mb-1 sm:mb-2 lg:mb-3">
                  Message (Optional)
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-2 sm:px-3 lg:px-4 py-2 sm:py-3 lg:py-4 xl:py-5 border border-slate-300 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#ee7f1a] focus:border-transparent font-medium resize-none transition-all duration-200 text-xs sm:text-sm lg:text-base"
                  placeholder="Tell us about your healthcare needs..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-[#ee7f1a] to-orange-500 text-white py-2 sm:py-3 lg:py-4 xl:py-5 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base lg:text-lg hover:from-[#d66a0f] hover:to-orange-600 transition-all transform hover:scale-105 flex items-center justify-center space-x-1 sm:space-x-2 lg:space-x-3 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                    <span>Get Free Consultation</span>
                  </>
                )}
              </button>

              <div className="text-center space-y-2">
                <p className="text-xs text-slate-500">
                  By submitting this form, you agree to our privacy policy and
                  terms of service.
                </p>
                <div className="flex items-center justify-center space-x-2 sm:space-x-3 lg:space-x-4 text-xs text-slate-400">
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="w-3 h-3 text-emerald-500" />
                    <span>Free Consultation</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="w-3 h-3 text-emerald-500" />
                    <span>24/7 Support</span>
                  </div>
                </div>
              </div>
            </form>
          ) : (
            // Success State
            <div className="text-center py-4 sm:py-6 lg:py-8 max-w-lg mx-auto">
              <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 lg:mb-6">
                <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-white" />
                </div>
              </div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-900 mb-2 sm:mb-3">
                Thank You!
              </h3>
              <p className="text-sm sm:text-base lg:text-lg text-slate-600 font-medium mb-3 sm:mb-4">
                We've received your query and will contact you within 24 hours.
              </p>
              <div className="bg-slate-50 rounded-xl sm:rounded-2xl p-3 sm:p-4">
                <p className="text-xs sm:text-sm text-slate-600">
                  <strong>Emergency?</strong> Call us directly at{" "}
                  <span className="text-[#ee7f1a] font-bold">
                    +91 8739077780
                  </span>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WelcomeModal;
