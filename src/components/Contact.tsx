"use client";

import React from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  Calendar,
  Headphones,
  Star,
  Shield,
  Heart,
  CheckCircle,
  Award,
  Users,
  Globe,
} from "lucide-react";
import ContactForm from "./Contactus";

interface ContactProps {
  cityName?: string;
  phone?: string;
  secondaryPhone?: string;
  email?: string;
  address?: string;
  source?: string;
}

const Contact: React.FC<ContactProps> = ({
  cityName,
  phone = "+91 8739077780",
  secondaryPhone,
  email = "info@medizonenursingservices.com",
  address = "C-04, Indira Nagar, Lucknow-226016",
  source = "Home Page",
}) => {
  const [showAllAreas, setShowAllAreas] = React.useState(false);
  const locationLabel = cityName ? ` in ${cityName}` : "";
  const phoneParts = phone
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
  const primaryPhone = phoneParts[0] || phone;
  const secondaryPhoneValue =
    secondaryPhone || phoneParts[1] || "+91 9580594899";
  const contactMethods = [
    {
      icon: <Phone className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: "Emergency Hotline",
      primary: primaryPhone + " , " + secondaryPhoneValue,
      description: "24/7 Emergency Response",
      color: "from-red-500 to-orange-500",
      bgColor: "from-red-50 to-orange-50",
      available: "Always Available",
    },
    {
      icon: <Mail className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: "Email Support",
      primary: email,
      description: "Response within 2 hours",
      color: "from-emerald-500 to-teal-500",
      bgColor: "from-emerald-50 to-teal-50",
      available: "Mon-Sun 24/7",
    },
    {
      icon: <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: "Head Office",
      primary: address,
      description: "Visit us Mon-Fri 9AM-6PM",
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-50 to-cyan-50",
      available: "Office Hours",
    },
  ];

  const serviceAreas = [
    "Lucknow",
    "Gorakhpur",
    "Kanpur",
    "Prayagraj (Allahabad)",
    "Varanasi (Banaras)",
    "Noida",
    "Delhi",
    "Greater Noida",
    "Delhi-NCR",
    "Faridabad",
    "Ghaziabad",
    "Gurgaon",
    "Agra",
    "Bengaluru/Bangalore",
    "Mumbai",
    "Kolkata",
    "Pune",
    "Chennai",
    "Hyderabad",
    "Jaipur-Rajasthan",
    "Chandigarh",
    "Indore",
    "Ludhiana-Punjab",
    "Bihar",
    "Nagpur",
    "Surat-Gujarat",
    "Ahmedabad-Gujarat",
    "Meerut",
    "Patna-Bihar",
    "Nashik-Maharashtra",
    "Raipur-Chhattisgarh",
    "Jodhpur-Rajasthan",
    "Kota-Rajasthan",
    "Gwalior-Madhya Pradesh",
    "Ranchi-Jharkhand",
    "Amritsar-Punjab",
    "Jamshedpur-Jharkhand",
    "Jabalpur-Madhya Pradesh",
    "Rajkot-Gujarat",
    "Vijayawada-Andhra Pradesh",
    "Dhanbad-Jharkhand",
    "Bhopal-Madhya Pradesh",
  ];

  const quickStats = [
    {
      number: "30 Minutes",
      label: "Average Response Time",
      icon: <Clock className="w-4 h-4 sm:w-5 sm:h-5" />,
    },
    {
      number: "98%",
      label: "Customer Satisfaction",
      icon: <Star className="w-4 h-4 sm:w-5 sm:h-5" />,
    },
    {
      number: "40+",
      label: "Cities Served",
      icon: <Globe className="w-4 h-4 sm:w-5 sm:h-5" />,
    },
    {
      number: "24/7",
      label: "Emergency Support",
      icon: <Shield className="w-4 h-4 sm:w-5 sm:h-5" />,
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-12 overflow-hidden sm:py-16 lg:py-24 bg-gradient-to-br from-slate-50 via-emerald-50/30 to-teal-50/30"
    >
      <div className="container relative z-10 px-4 mx-auto">
        <div className="mb-12 text-center sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center space-x-2 sm:space-x-3 text-[#334155] px-3 sm:px-4 lg:px-6 py-2 sm:py-3 rounded-full text-xs sm:text-sm font-bold mb-4 sm:mb-6 lg:mb-8 border border-[#ee7f1a]/40 shadow-lg backdrop-blur-md bg-white/70">
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Get in Touch</span>
            <Star className="w-3 h-3 text-yellow-500 fill-current sm:w-4 sm:h-4" />
          </div>
          <h2 className="mb-4 text-3xl font-black leading-tight sm:text-4xl lg:text-6xl text-slate-900 sm:mb-6 lg:mb-8">
            Let's Start Your
            <span className="block bg-[#ee7f1a] bg-clip-text text-transparent">
              Healthcare Journey{locationLabel}
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-base font-medium leading-relaxed sm:text-lg lg:text-xl text-slate-600 sm:max-w-3xl lg:max-w-4xl">
            Ready to experience premium healthcare at home{locationLabel}?
            Contact us today for a consultation or to learn more about our
            comprehensive medical services.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-8 sm:grid-cols-2 md:grid-cols-4 sm:gap-4 lg:gap-6 sm:mb-12 lg:mb-16">
          {quickStats.map((stat, index) => (
            <div
              key={index}
              className="p-4 text-center transition-all bg-white shadow-lg rounded-2xl sm:p-6 hover:shadow-xl group"
            >
              <div className="bg-gradient-to-br from-[#1ba3e5] to-[#525fe1] w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mx-auto mb-2 sm:mb-3 group-hover:scale-110 transition-transform">
                <div className="text-white">{stat.icon}</div>
              </div>
              <div className="mb-1 text-xl font-black sm:text-2xl text-slate-900">
                {stat.number}
              </div>
              <div className="text-xs font-medium sm:text-sm text-slate-600">
                {stat.label}
              </div>
            </div>
          ))}
        </div>


        <div className="p-4 overflow-x-auto bg-white border shadow-xl rounded-3xl sm:p-6 lg:p-12 border-slate-200/50 sm:mb-16 lg:mb-20">
          <div className="mb-4 text-center sm:mb-6 lg:mb-8">
            <h3 className="mb-2 text-xl font-black sm:text-2xl lg:text-3xl text-slate-900 sm:mb-4">
              Why Families Trust Medizone Nursing Services
            </h3>
            <p className="text-sm font-medium sm:text-base lg:text-lg text-slate-600">
              Join 15,000+ satisfied families across India
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 sm:gap-6 lg:gap-8">
            <div className="text-center group">
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 transition-transform shadow-lg bg-gradient-to-br from-emerald-500 to-teal-500 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-2xl sm:mb-4 group-hover:scale-110">
                <Shield className="w-6 h-6 text-white sm:w-7 sm:h-7 lg:w-8 lg:h-8" />
              </div>
              <h4 className="mb-1 text-sm font-black text-slate-900 sm:mb-2 sm:text-base lg:text-lg">
                Fully Licensed
              </h4>
              <p className="text-xs font-medium sm:text-sm text-slate-600">
                All nurses, caretakers & doctors are certified, trained and
                insured
              </p>
              <div className="inline-block px-2 py-1 mt-1 text-xs font-bold rounded-full sm:mt-2 bg-emerald-100 text-emerald-700">
                ISO Certified
              </div>
            </div>
            <div className="text-center group">
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 transition-transform shadow-lg bg-gradient-to-br from-blue-500 to-cyan-500 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-2xl sm:mb-4 group-hover:scale-110">
                <Star className="w-6 h-6 text-white sm:w-7 sm:h-7 lg:w-8 lg:h-8" />
              </div>
              <h4 className="mb-1 text-sm font-black text-slate-900 sm:mb-2 sm:text-base lg:text-lg">
                5-Star Rated
              </h4>
              <p className="text-xs font-medium sm:text-sm text-slate-600">
                98% Patient Satisfaction Rate
              </p>
              <div className="inline-block px-2 py-1 mt-1 text-xs font-bold text-blue-700 bg-blue-100 rounded-full sm:mt-2">
                10,000+ Reviews
              </div>
            </div>
            <div className="text-center group">
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 transition-transform shadow-lg bg-gradient-to-br from-purple-500 to-violet-500 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-2xl sm:mb-4 group-hover:scale-110">
                <Heart className="w-6 h-6 text-white sm:w-7 sm:h-7 lg:w-8 lg:h-8" />
              </div>
              <h4 className="mb-1 text-sm font-black text-slate-900 sm:mb-2 sm:text-base lg:text-lg">
                Compassionate
              </h4>
              <p className="text-xs font-medium sm:text-sm text-slate-600">
                Caring for 25,000+ families
              </p>
              <div className="inline-block px-2 py-1 mt-1 text-xs font-bold text-purple-700 bg-purple-100 rounded-full sm:mt-2">
                Family First
              </div>
            </div>
            <div className="text-center group">
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 transition-transform shadow-lg bg-gradient-to-br from-orange-500 to-red-500 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-2xl sm:mb-4 group-hover:scale-110">
                <CheckCircle className="w-6 h-6 text-white sm:w-7 sm:h-7 lg:w-8 lg:h-8" />
              </div>
              <h4 className="mb-1 text-sm font-black text-slate-900 sm:mb-2 sm:text-base lg:text-lg">
                Reliable
              </h4>
              <p className="text-xs font-medium sm:text-sm text-slate-600">
                7+ years of excellence
              </p>
              <div className="inline-block px-2 py-1 mt-1 text-xs font-bold text-orange-700 bg-orange-100 rounded-full sm:mt-2">
                Trusted Leader
              </div>
            </div>
          </div>
        </div>




        <div className="grid grid-cols-1 gap-6 mb-12 lg:grid-cols-3 sm:gap-8 lg:gap-12 sm:mb-16 lg:mb-20">
          <div className="space-y-6 lg:col-span-1 sm:space-y-8">
            <div className="p-4 bg-white border shadow-xl rounded-3xl sm:p-6 lg:p-8 border-slate-200/50">
              <h3 className="mb-4 text-lg font-black sm:text-xl lg:text-2xl text-slate-900 sm:mb-6 lg:mb-8">
                Contact Information
              </h3>

              <div className="space-y-4 sm:space-y-6">
                {contactMethods.map((method, index) => (
                  <div key={index} className="group">
                    <div
                      className={`bg-gradient-to-br ${method.bgColor} p-4 sm:p-6 rounded-2xl border border-slate-200/50 hover:shadow-lg transition-all duration-300`}
                    >
                      <div className="flex items-start space-x-3 sm:space-x-4">
                        <div
                          className={`bg-gradient-to-br ${method.color} w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg`}
                        >
                          <div className="text-white">{method.icon}</div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="text-sm font-black text-slate-900 sm:text-base">
                              {method.title}
                            </h4>
                            <span className="px-2 py-1 text-xs font-bold rounded-full bg-emerald-100 text-emerald-700">
                              {method.available}
                            </span>
                          </div>
                          <p className="text-slate-700 font-bold hover:text-[#ee7f1a] transition-colors cursor-pointer text-sm sm:text-base">
                            {method.primary}
                          </p>
                          <p className="mt-2 text-xs font-medium sm:text-sm text-slate-500">
                            {method.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 border shadow-lg bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl sm:p-6 lg:p-8 border-emerald-200/50">
              <div className="flex items-center mb-4 space-x-2 sm:space-x-3 sm:mb-6">
                <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-[#ee7f1a]" />
                <h3 className="text-lg font-black sm:text-xl text-slate-900">
                  Service Areas
                </h3>
              </div>
              <div className="flex flex-wrap gap-1 sm:gap-2">
                {(showAllAreas ? serviceAreas : serviceAreas.slice(0, 12)).map(
                  (city, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 text-xs font-semibold transition-all bg-white border rounded-full cursor-pointer sm:px-3 sm:py-2 sm:text-sm text-slate-700 border-slate-200 hover:bg-emerald-100 hover:border-emerald-300"
                    >
                      {city}
                    </span>
                  )
                )}
              </div>
              {serviceAreas.length > 12 && (
                <button
                  onClick={() => setShowAllAreas(!showAllAreas)}
                  className="mt-3 sm:mt-4 text-[#ee7f1a] font-semibold hover:text-[#d66a0f] transition-colors text-sm"
                >
                  {showAllAreas
                    ? "Show Less"
                    : `See More (+${serviceAreas.length - 12} cities)`}
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-2">
            {/* <div className="p-4 bg-white border shadow-xl rounded-3xl sm:p-6 lg:p-8 border-slate-200/50">
              <div className="flex flex-col mb-4 space-y-2 sm:flex-row sm:items-center sm:space-x-3 sm:mb-6 lg:mb-8 sm:space-y-0">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-[#ee7f1a]" />
                  <h3 className="text-lg font-black sm:text-xl lg:text-2xl text-slate-900">
                    Send us a Message
                  </h3>
                </div>
                <div className="flex-1 text-right">
                  <span className="px-2 py-1 text-xs font-bold rounded-full bg-emerald-100 text-emerald-700 sm:px-3 sm:text-sm">
                    Free Consultation
                  </span>
                </div>
              </div>

              <form className="space-y-4 sm:space-y-6 lg:space-y-8">
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="block mb-2 text-sm font-bold text-slate-700 sm:mb-3">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-3 text-sm font-medium transition-all border-2 sm:px-4 lg:px-6 sm:py-4 border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-slate-50 hover:bg-white sm:text-base"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-bold text-slate-700 sm:mb-3">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      className="w-full px-3 py-3 text-sm font-medium transition-all border-2 sm:px-4 lg:px-6 sm:py-4 border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-slate-50 hover:bg-white sm:text-base"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-sm font-bold text-slate-700 sm:mb-3">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    className="w-full px-3 py-3 text-sm font-medium transition-all border-2 sm:px-4 lg:px-6 sm:py-4 border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-slate-50 hover:bg-white sm:text-base"
                    placeholder="Enter your email address"
                  />
                </div>

                <div>
                  <label className="block mb-2 text-sm font-bold text-slate-700 sm:mb-3">
                    Service Needed
                  </label>
                  <select className="w-full px-3 py-3 text-sm font-medium transition-all border-2 sm:px-4 lg:px-6 sm:py-4 border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-slate-50 hover:bg-white sm:text-base">
                    <option value="">Select a service</option>
                    <option value="critical-care">Critical Care Nursing</option>
                    <option value="home-healthcare">Home Healthcare</option>
                    <option value="post-operative">Post-Operative Care</option>
                    <option value="elderly-care">Elderly Care</option>
                    <option value="pediatric-care">Pediatric Care</option>
                    <option value="emergency">Emergency Services</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-2 text-sm font-bold text-slate-700 sm:mb-3">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-3 py-3 text-sm font-medium transition-all border-2 resize-none sm:px-4 lg:px-6 sm:py-4 border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-slate-50 hover:bg-white sm:text-base"
                    placeholder="Tell us about your requirements and how we can help you..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#525fe1] text-white py-3 sm:py-4 lg:py-5 px-4 sm:px-6 lg:px-8 rounded-2xl font-bold text-sm sm:text-base lg:text-lg transition-all transform hover:scale-105 flex items-center justify-center space-x-2 sm:space-x-3"
                >
                  <Send className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                  <span>Send Message</span>
                </button>
              </form>
            </div> */}

            <ContactForm source={source} defaultCity={cityName || ""} />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
