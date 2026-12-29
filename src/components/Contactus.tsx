"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { CheckCircle, Send } from "lucide-react";
import { submitInquiry } from "@/lib/api";

// Define the shape of the form data
interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  city: string;
  phone: string;
  service: string;
  message: string;
}

/** Optional: set source for admin (e.g. "Home Page" vs "Contact Page") */
interface ContactFormProps {
  source?: string;
  defaultCity?: string;
}

const ContactForm: React.FC<ContactFormProps> = ({
  source = "Contact Page",
  defaultCity = "",
}) => {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    city: defaultCity,
    service: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitStatus, setSubmitStatus] = useState<string>("");

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("");

    const { success, message } = await submitInquiry({
      name: `${formData.firstName.trim()} ${formData.lastName.trim()}`.trim(),
      email: formData.email.trim(),
      phoneNumber: formData.phone.trim(),
      city: formData.city.trim() || undefined,
      message: formData.message.trim() || undefined,
      source,
      serviceInterest: formData.service ? String(formData.service) : undefined,
    });

    if (success) {
      setSubmitStatus("success");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        city: defaultCity,
        service: "",
        message: "",
      });
    } else {
      setSubmitStatus("error");
      console.error("Inquiry submit:", message);
    }
    setIsSubmitting(false);
  };

  return (
    <div
      id="contact-form"
      className="max-w-3xl p-8 mx-auto bg-white border shadow-xl rounded-3xl border-slate-200/50"
    >
      <div className="mb-8 text-center">
        <h2 className="mb-4 text-3xl font-black text-slate-900">
          Send Us a Message
        </h2>
        <p className="font-medium text-slate-600">
          Fill out the form below and we'll get back to you within 24 hours
        </p>
      </div>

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
            City *
          </label>
          <input
            name="city"
            value={formData.city}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-slate-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#ee7f1a] focus:border-transparent font-medium"
          />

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
            <option value="patient-care">Patient Care At Home</option>
            <option value="male-nurses">Male/Female Nurses</option>
            <option value="nursing-attendants">Male/Female Nursing Attendants</option>
            <option value="elder-care">Elder/Old & Senior Citizen Takecare</option>
            <option value="dementia-care">Dementia Care at Home</option>
            <option value="alzheimers-care">Alzheimer's Care at Home</option>
            <option value="parkinsons-care">Parkinson's Disease Care at Home</option>
            <option value="physiotherapy">Physiotherapy Service</option>
            <option value="ayahs">Ayahs for Baby/Elder Care</option>
            <option value="baby-care">Baby Care/New Born Baby Care</option>
            <option value="tracheostomy">Tracheostomy Care</option>
            <option value="injection">Injection On Call</option>
            <option value="equipment">Medical Equipments on Rent/Sale</option>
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

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#ee7f1a] text-white py-4 rounded-2xl font-bold text-lg hover:bg-[#d66a0f] transition-all transform hover:scale-105 flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <div className="w-6 h-6 border-2 border-white rounded-full border-t-transparent animate-spin"></div>
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="w-6 h-6" />
              <span>Send Message</span>
            </>
          )}
        </button>

        {submitStatus === "success" && (
          <div className="px-4 py-3 text-center text-green-700 bg-green-100 border border-green-400 rounded-xl">
            <p className="font-semibold">Message sent successfully!</p>
            <p className="text-sm">We'll get back to you within 24 hours.</p>
          </div>
        )}

        {submitStatus === "error" && (
          <div className="px-4 py-3 text-center text-red-700 bg-red-100 border border-red-400 rounded-xl">
            <p className="font-semibold">Error sending message</p>
            <p className="text-sm">Please try again or call us directly.</p>
          </div>
        )}

        <div className="text-sm text-center text-slate-500">
          <p>
            By submitting this form, you agree to our privacy policy and terms of services
          </p>
        </div>
        <div className="flex items-center justify-center space-x-2 text-xs sm:space-x-3 lg:space-x-4 text-slate-400">
          <div className="flex items-center space-x-1">
            <CheckCircle className="w-3 h-3 text-emerald-500" />
            <span>Free Consultation</span>
          </div>
          <div className="flex items-center space-x-1">
            <CheckCircle className="w-3 h-3 text-emerald-500" />
            <span>24/7 Support</span>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
