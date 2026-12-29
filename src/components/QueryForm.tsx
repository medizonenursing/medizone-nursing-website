"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  User,
  MessageCircle,
  Send,
  Calendar,
  Clock,
} from "lucide-react";
import { submitInquiry } from "@/lib/api";

interface QueryFormProps {
  cityName: string;
  phoneNumber: string;
  email: string;
  address: string;
}

const QueryForm: React.FC<QueryFormProps> = ({
  cityName,
  phoneNumber,
  email,
  address,
}) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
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

    setSubmitError(null);
    const { success, message } = await submitInquiry({
      name: `${formData.firstName.trim()} ${formData.lastName.trim()}`.trim(),
      email: formData.email.trim(),
      phoneNumber: formData.phone.trim(),
      city: cityName.trim() || undefined,
      message: formData.message.trim() || undefined,
      source: `Website - ${cityName}`,
      serviceInterest: formData.service ? String(formData.service) : undefined,
    });

    setIsSubmitting(false);
    if (success) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          service: "",
          message: "",
        });
      }, 3000);
    } else {
      setSubmitError(message || "Failed to submit. Please try again or call us.");
    }
  };

  const services = [
    "Patient Care At Home",
    "Male/Female Nurses",
    "Male/Female Nursing Attendants",
    "Elder/Old & Senior Citizen Takecare",
    "Dementia Care at Home",
    "Alzheimer's Care at Home",
    "Parkinson's Disease Care at Home",
    "Physiotherapy Service",
    "Ayahs for Baby/Elder Care",
    "Baby Care/New Born Baby Care",
    "Tracheostomy Care",
    "Injection On Call",
    "Medical Equipments on Rent/Sale",
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 to-emerald-50/30">
      <div className="container px-4 mx-auto">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                Get Nursing Care in {cityName}
              </h2>
              <p className="text-xl font-medium leading-relaxed text-slate-600">
                Contact us today for professional nursing care services in{" "}
                {cityName}. Our certified nurses are available 24/7 to provide
                the care you need.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="bg-[#ee7f1a] w-12 h-12 rounded-2xl flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Call Us</h3>
                  <p className="font-medium text-slate-600">{phoneNumber}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-[#ee7f1a] w-12 h-12 rounded-2xl flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Email Us</h3>
                  <p className="font-medium text-slate-600">{email}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-[#ee7f1a] w-12 h-12 rounded-2xl flex items-center justify-center mt-1">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Visit Us</h3>
                  <p className="font-medium text-slate-600">{address}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-[#ee7f1a] w-12 h-12 rounded-2xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">24/7 Available</h3>
                  <p className="font-medium text-slate-600">
                    Emergency support round the clock
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white border shadow-xl rounded-3xl border-slate-200/50">
              <h3 className="mb-4 text-xl font-black text-slate-900">
                Why Choose Our Nursing Services in {cityName}?
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-[#ee7f1a] rounded-full"></div>
                  <span className="font-medium text-slate-700">
                    Certified and licensed nurses
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-[#ee7f1a] rounded-full"></div>
                  <span className="font-medium text-slate-700">
                    24/7 availability for emergencies
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-[#ee7f1a] rounded-full"></div>
                  <span className="font-medium text-slate-700">
                    Personalized care plans
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-[#ee7f1a] rounded-full"></div>
                  <span className="font-medium text-slate-700">
                    Affordable pricing
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-[#ee7f1a] rounded-full"></div>
                  <span className="font-medium text-slate-700">
                    Free consultation
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Query Form */}
          <div className="p-8 bg-white border shadow-xl rounded-3xl border-slate-200/50">
            <div className="mb-8 text-center">
              <h3 className="mb-4 text-3xl font-black text-slate-900">
                Send Us a Query
              </h3>
              <p className="font-medium text-slate-600">
                Fill out the form below and we'll get back to you within 24
                hours
              </p>
            </div>

            {isSubmitted ? (
              <div className="py-8 text-center">
                <div className="p-6 mb-6 text-green-800 bg-green-100 rounded-3xl">
                  <h4 className="mb-2 text-xl font-bold">Thank You!</h4>
                  <p className="text-green-700">
                    Your query has been submitted successfully. We'll contact
                    you within 24 hours.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label className="block mb-2 text-sm font-bold text-slate-700">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#ee7f1a] focus:border-transparent font-medium"
                      placeholder="Enter your first name"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-bold text-slate-700">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#ee7f1a] focus:border-transparent font-medium"
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label className="block mb-2 text-sm font-bold text-slate-700">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#ee7f1a] focus:border-transparent font-medium"
                      placeholder="Enter your email"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-bold text-slate-700">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#ee7f1a] focus:border-transparent font-medium"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-sm font-bold text-slate-700">
                    Service Required *
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#ee7f1a] focus:border-transparent font-medium"
                  >
                    <option value="">Select a service</option>
                    {services.map((service, index) => (
                      <option key={index} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block mb-2 text-sm font-bold text-slate-700">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 border border-slate-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#ee7f1a] focus:border-transparent font-medium resize-none"
                    placeholder="Tell us about your healthcare needs..."
                  ></textarea>
                </div>

                {submitError && (
                  <div className="px-4 py-3 text-center text-red-700 bg-red-100 border border-red-400 rounded-xl">
                    <p className="text-sm font-medium">{submitError}</p>
                  </div>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#ee7f1a] text-white py-4 rounded-2xl font-bold text-lg hover:bg-[#d66a0f] transition-all transform hover:scale-105 flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-6 h-6 border-b-2 border-white rounded-full animate-spin"></div>
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-6 h-6" />
                      <span>Send Query</span>
                    </>
                  )}
                </button>

                <div className="text-sm text-center text-slate-500">
                  <p>
                    By submitting this form, you agree to our privacy policy and terms of services
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default QueryForm;
