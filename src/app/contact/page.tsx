"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  Star,
  CheckCircle,
  Calendar,
  ArrowRight,
  Users,
  Award,
  Shield,
  Heart,
  UserCheck,
  Baby,
  Activity,
  Scissors,
  Package,
  Truck,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import ContactForm from "@/components/Contactus";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Medizone Nursing Services",
    description: "Contact information for Medizone Nursing Services",
    url: "https://medizonenursingservices.com/contact",
    mainEntity: {
      "@type": "MedicalBusiness",
      name: "Medizone Nursing Services",
      telephone: "+918739077780",
      email: "info@medizonenursingservices.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lucknow",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    },
  };

  const contactMethods = [
    {
      icon: <Phone className="w-8 h-8" />,
      title: "Call Us",
      description: "Speak directly with our healthcare experts",
      primary: "+918739077780",
      secondary: "+919580594899",
      color: "from-emerald-500 to-teal-500",
      action: "Call Now",
    },
    {
      icon: <Mail className="w-8 h-8" />,
      title: "Email Us",
      description: "Send us your queries and requirements",
      primary: "info@medizonenursingservices.com",
      secondary: "care@medizonenursing.com",
      color: "from-blue-500 to-cyan-500",
      action: "Send Email",
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Visit Us",
      description: "Visit our office for in-person consultation",
      primary: "C-04, Gayatri Nagar, Indira Nagar, Lucknow-226016",
      secondary: "Gorakhpur-273001",
      color: "from-purple-500 to-violet-500",
      action: "Get Directions",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "24/7 Support",
      description: "Emergency support available round the clock",
      primary: "Emergency: +918739077780",
      secondary: "Available 24/7",
      color: "from-orange-500 to-red-500",
      action: "Emergency Call",
    },
  ];

  const services = [
    {
      name: "Patient Care At Home",
      icon: <Heart className="w-6 h-6" />,
      description: "Professional patient care services at your home",
    },
    {
      name: "Male/Female Nurses",
      icon: <UserCheck className="w-6 h-6" />,
      description: "Certified male and female nursing staff",
    },
    {
      name: "Male/Female Nursing Attendants",
      icon: <Users className="w-6 h-6" />,
      description: "Skilled nursing attendants for patient care",
    },
    {
      name: "Elder/Old & Senior Citizens Caretaker Services",
      icon: <Heart className="w-6 h-6" />,
      description: "Specialized care for elderly patients",
    },
    {
      name: "Physiotherapy Services",
      icon: <Activity className="w-6 h-6" />,
      description: "Professional physiotherapy at home",
    },
    {
      name: "Ayahs for Baby Care/ Elder Care",
      icon: <Baby className="w-6 h-6" />,
      description: "Experienced ayahs for baby and elder care",
    },
    {
      name: "Mother Care & New Born Baby Care",
      icon: <Baby className="w-6 h-6" />,
      description: "Specialized care for newborns and babies",
    },
    {
      name: "Tracheostomy Care Nurses",
      icon: <Scissors className="w-6 h-6" />,
      description: "Expert tracheostomy care services",
    },
    {
      name: "Injections/ IV Infusion & more services on Call",
      icon: <Activity className="w-6 h-6" />,
      description: "Professional injection services at home",
    },
    {
      name: "Medical Equipment on Rent & Sale",
      icon: <Shield className="w-6 h-6" />,
      description: "Medical equipment rental and sales",
    },
    {
      name: "Lab Tests",
      icon: <Activity className="w-6 h-6" />,
      description: "Professional lab testing services",
    },
    {
      name: "Critical Care",
      icon: <Heart className="w-6 h-6" />,
      description: "Specialized critical care services",
    },
    {
      name: "Post Operative Care",
      icon: <Heart className="w-6 h-6" />,
      description: "Comprehensive post-operative care",
    },
    {
      name: "Pediatric Care",
      icon: <Baby className="w-6 h-6" />,
      description: "Specialized pediatric care services",
    },
    {
      name: "Rehabilitation Services",
      icon: <Activity className="w-6 h-6" />,
      description: "Professional rehabilitation services",
    },
    {
      name: "ICU Setup at Home",
      icon: <Heart className="w-6 h-6" />,
      description: "Complete ICU setup and care at home",
    },
    {
      name: "Doctor Consultation",
      icon: <UserCheck className="w-6 h-6" />,
      description: "Professional doctor consultation services",
    },
  ];

  const officeLocations = [
    {
      city: "Lucknow",
      address: "C-04, Gayatri Nagar, Indira Nagar, Lucknow-226016",
      phone: "+918739077780",
      email: "info@medizonenursingservices.com",
      hours: "24/7 Available",
      isMain: true,
      map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.1234567890123!2d80.9497!3d26.8467!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd1e3f1b1b1b%3A0x1b1b1b1b1b1b1b1b!2sMedizone+Nursing+Services!5e0!3m2!1sen!2sin!4v1234567890123",
    },
    {
      city: "Gorakhpur",
      address: "Gorakhpur-273001, Uttar Pradesh",
      phone: "+919580594899",
      email: "gorakhpur@medizonenursing.com",
      hours: "24/7 Available",
      isMain: false,
      map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.1234567890123!2d83.3697!3d26.7606!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd1e3f1b1b1b%3A0x1b1b1b1b1b1b1b1b!2sMedizone+Nursing+Services+Gorakhpur!5e0!3m2!1sen!2sin!4v1234567890123",
    },
    {
      city: "Kanpur",
      address: "Kanpur Branch, Uttar Pradesh",
      phone: "+918739077780",
      email: "kanpur@medizonenursing.com",
      hours: "24/7 Available",
      isMain: false,
      map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.1234567890123!2d80.3319!3d26.4499!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd1e3f1b1b1b%3A0x1b1b1b1b1b1b1b1b!2sMedizone+Nursing+Services+Kanpur!5e0!3m2!1sen!2sin!4v1234567890123",
    },
    {
      city: "Allahabad",
      address: "Allahabad Branch, Uttar Pradesh",
      phone: "+918739077780",
      email: "allahabad@medizonenursing.com",
      hours: "24/7 Available",
      isMain: false,
      map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.1234567890123!2d81.8463!3d25.4358!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd1e3f1b1b1b%3A0x1b1b1b1b1b1b1b1b!2sMedizone+Nursing+Services+Allahabad!5e0!3m2!1sen!2sin!4v1234567890123",
    },
  ];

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
    setSubmitStatus("idle");

    try {
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Here you would typically send the data to your backend
      console.log("Form submitted:", formData);

      setSubmitStatus("success");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const serviceFeatures = [
    {
      icon: <Truck className="w-10 h-10" />,
      title: "Fast Delivery",
      description: "Professional delivery and setup at your home",
    },
    {
      icon: <Settings className="w-10 h-10" />,
      title: "Installation & Training",
      description: "Complete setup and training for proper usage",
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: "Quality Assured",
      description: "All equipment is certified and sanitized",
    },
    {
      icon: <Clock className="w-10 h-10" />,
      title: "24/7 Support",
      description: "Round-the-clock technical support",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main className="min-h-screen bg-white" role="main">
        <Header />

        <PageHero
          icon={<MessageCircle className="w-4 h-4" />}
          badge="Get In Touch"
          title="Contact"
          subtitle="Us"
          description="Please feel welcome to contact our friendly reception staff with any general or medical enquiry. Our doctors will receive or return any urgent calls."
          highlightedWords={[
            "friendly",
            "reception",
            "medical",
            "enquiry",
            "urgent",
          ]}
        />

        {/* Contact Methods */}
        <section className="py-24 bg-white">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                Multiple Ways to Reach Us
              </h2>
              <p className="text-xl font-medium text-slate-600">
                Choose your preferred method to get in touch
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {contactMethods.map((method, index) => (
                <div
                  key={index}
                  className="p-8 text-center transition-all duration-300 transform bg-white border shadow-xl group rounded-3xl hover:shadow-3xl hover:-translate-y-4 border-slate-200/50"
                >
                  <div className="bg-[#ee7f1a] w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                    <div className="text-white">{method.icon}</div>
                  </div>

                  <h3 className="mb-4 text-xl font-black text-slate-900">
                    {method.title}
                  </h3>

                  <p className="mb-6 font-medium leading-relaxed text-slate-600">
                    {method.description}
                  </p>

                  <div className="mb-6 space-y-2">
                    <div className="text-lg font-bold text-slate-900">
                      {method.primary}
                    </div>
                    <div className="text-sm font-medium text-slate-500">
                      {method.secondary}
                    </div>
                  </div>

                  {method.title === "Call Us" ? (
                    <a
                      href="tel:+918739077780"
                      className="bg-[#ee7f1a] text-white px-6 py-3 rounded-2xl font-bold hover:bg-[#d66a0f] transition-all transform hover:scale-105 flex items-center justify-center space-x-2 mx-auto"
                    >
                      <span>{method.action}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : method.title === "Email Us" ? (
                    <a
                      href="mailto:info@medizonenursingservices.com"
                      className="bg-[#ee7f1a] text-white px-6 py-3 rounded-2xl font-bold hover:bg-[#d66a0f] transition-all transform hover:scale-105 flex items-center justify-center space-x-2 mx-auto"
                    >
                      <span>{method.action}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : method.title === "Visit Us" ? (
                    <a
                      href="https://maps.google.com/?q=C-04,+Gayatri+Nagar,+Indira+Nagar,+Lucknow-226016"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#ee7f1a] text-white px-6 py-3 rounded-2xl font-bold hover:bg-[#d66a0f] transition-all transform hover:scale-105 flex items-center justify-center space-x-2 mx-auto"
                    >
                      <span>{method.action}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : method.title === "24/7 Support" ? (
                    <a
                      href="tel:+918739077780"
                      className="bg-[#ee7f1a] text-white px-6 py-3 rounded-2xl font-bold hover:bg-[#d66a0f] transition-all transform hover:scale-105 flex items-center justify-center space-x-2 mx-auto"
                    >
                      <span>{method.action}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <button className="bg-[#ee7f1a] text-white px-6 py-3 rounded-2xl font-bold hover:bg-[#d66a0f] transition-all transform hover:scale-105 flex items-center justify-center space-x-2 mx-auto">
                      <span>{method.action}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form & Map */}
        <section className="py-24 bg-gradient-to-br from-slate-50 to-emerald-50/30">
          <div className="container px-4 mx-auto">
            <div className="grid gap-16 lg:grid-cols-2">
              {/* Contact Form */}
              <ContactForm />
              {/* Map & Info */}
              <div className="space-y-8">
                {/* Map */}
                <div className="p-8 bg-white border shadow-xl rounded-3xl border-slate-200/50">
                  <h3 className="mb-6 text-2xl font-black text-slate-900">
                    Our Location
                  </h3>
                  <div className="h-64 mb-6 bg-slate-100 rounded-2xl">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.1234567890123!2d80.9497!3d26.8467!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd1e3f1b1b1b%3A0x1b1b1b1b1b1b1b1b!2sMedizone+Nursing+Services!5e0!3m2!1sen!2sin!4v1234567890123"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="rounded-2xl"
                    ></iframe>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-5 h-5 text-[#ee7f1a]" />
                      <span className="font-medium text-slate-700">
                        C-04, Gayatri Nagar, Indira Nagar, Lucknow-226016
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-[#ee7f1a]" />
                      <span className="font-medium text-slate-700">
                        24/7 Available for Emergency
                      </span>
                    </div>
                  </div>
                </div>

                {/* Services */}
                <div className="p-8 bg-white border shadow-xl rounded-3xl border-slate-200/50">
                  <h3 className="mb-6 text-2xl font-black text-slate-900">
                    Our Services
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {services.slice(0, 8).map((service, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <CheckCircle className="flex-shrink-0 w-4 h-4 text-emerald-500" />
                        <span className="text-sm font-medium text-slate-700">
                          {service.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Office Locations */}
        <section className="py-24 bg-white">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                Our Office Locations
              </h2>
              <p className="text-xl font-medium text-slate-600">
                Serving across India with multiple locations
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {officeLocations.map((office, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-3xl p-8 shadow-xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-2 border border-slate-200/50 ${
                    office.isMain ? "ring-2 ring-[#ee7f1a]" : ""
                  }`}
                >
                  {office.isMain && (
                    <div className="bg-[#ee7f1a] text-white px-4 py-2 rounded-full text-sm font-bold mb-4 inline-block">
                      Main Office
                    </div>
                  )}

                  <h3 className="mb-4 text-xl font-black text-slate-900">
                    {office.city}
                  </h3>

                  <div className="mb-6 space-y-4">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-[#ee7f1a] mt-1 flex-shrink-0" />
                      <span className="text-sm font-medium text-slate-600">
                        {office.address}
                      </span>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-[#ee7f1a]" />
                      <span className="font-medium text-slate-700">
                        {office.phone}
                      </span>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-[#ee7f1a]" />
                      <span className="font-medium text-slate-700">
                        {office.email}
                      </span>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-[#ee7f1a]" />
                      <span className="font-medium text-slate-700">
                        {office.hours}
                      </span>
                    </div>
                  </div>

                  {/* Map */}
                  <div className="mb-6">
                    <iframe
                      src={office.map}
                      width="100%"
                      height="200"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="rounded-2xl"
                    ></iframe>
                  </div>

                  <a
                    href={`tel:${office.phone}`}
                    className="w-full bg-[#ee7f1a] text-white px-6 py-3 rounded-2xl font-bold hover:bg-[#d66a0f] transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
                  >
                    <span>Contact {office.city}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Features */}
        {/* <section className="py-24 bg-white">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                Why Choose Our Services
              </h2>
              <p className="text-xl font-medium text-slate-600">
                Professional services with quality assurance
              </p>
            </div>
 <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {serviceFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="p-8 text-center transition-all duration-300 transform bg-white border shadow-xl group rounded-3xl hover:shadow-3xl hover:-translate-y-4 border-slate-200/50"
                >
                  <div className="bg-[#ee7f1a] w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                    <div className="text-white">{feature.icon}</div>
                  </div>

                  <h3 className="mb-4 text-xl font-black text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="font-medium leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
           
          </div>
        </section> */}

        {/* FAQ Section */}
        <section className="py-24 bg-gradient-to-br from-slate-50 to-emerald-50/30">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                Frequently Asked Questions
              </h2>
              <p className="text-xl font-medium text-slate-600">
                Quick answers to common questions
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              <div className="space-y-6">
                <div className="p-6 bg-white border shadow-xl rounded-3xl border-slate-200/50">
                  <h3 className="mb-3 text-lg font-black text-slate-900">
                    How quickly can you provide nursing care?
                  </h3>
                  <p className="font-medium text-slate-600">
                    We can provide nursing care within 2-4 hours of your call,
                    with emergency services available 24/7.
                  </p>
                </div>

                <div className="p-6 bg-white border shadow-xl rounded-3xl border-slate-200/50">
                  <h3 className="mb-3 text-lg font-black text-slate-900">
                    What areas do you serve?
                  </h3>
                  <p className="font-medium text-slate-600">
                    We serve across India including Lucknow, Gorakhpur, Kanpur,
                    Allahabad (Prayagraj), and Noida.
                  </p>
                </div>

                <div className="p-6 bg-white border shadow-xl rounded-3xl border-slate-200/50">
                  <h3 className="mb-3 text-lg font-black text-slate-900">
                    Do you provide male and female nurses?
                  </h3>
                  <p className="font-medium text-slate-600">
                    Yes, we provide both male and female nurses based on your
                    preference and requirements.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="p-6 bg-white border shadow-xl rounded-3xl border-slate-200/50">
                  <h3 className="mb-3 text-lg font-black text-slate-900">
                    How much does nursing care cost?
                  </h3>
                  <p className="font-medium text-slate-600">
                    Our nursing care starts from ₹600/day depending on the type
                    of care and duration required.
                  </p>
                </div>

                <div className="p-6 bg-white border shadow-xl rounded-3xl border-slate-200/50">
                  <h3 className="mb-3 text-lg font-black text-slate-900">
                    Can I rent medical equipment?
                  </h3>
                  <p className="font-medium text-slate-600">
                    Yes, we offer medical equipment rental including hospital
                    beds, wheelchairs, and monitoring devices.
                  </p>
                </div>

                <div className="p-6 bg-white border shadow-xl rounded-3xl border-slate-200/50">
                  <h3 className="mb-3 text-lg font-black text-slate-900">
                    Are your nurses certified?
                  </h3>
                  <p className="font-medium text-slate-600">
                    All our nurses are certified, licensed, and undergo regular
                    training to maintain high standards.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        {/* <section className="relative py-12 overflow-hidden sm:py-16 lg:py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50">
          <div className="container relative z-10 px-4 mx-auto">
            <div className="mb-8 text-center sm:mb-12">
              <h2 className="mb-4 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl text-slate-900 sm:mb-6">
                Ready to Get Started?
              </h2>
              <p className="max-w-2xl mx-auto text-base font-medium leading-relaxed sm:text-lg lg:text-xl text-slate-600">
                Contact us today for a free consultation and personalized
                healthcare plan.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <a
                href="tel:+918739077780"
                className="group bg-[#ee7f1a] text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base lg:text-lg hover:bg-[#d66a0f] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 sm:space-x-3 shadow-lg hover:shadow-xl w-full sm:w-auto"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                <span>Call Now</span>
              </a>

              <button
                onClick={() => {
                  // Scroll to the contact form section
                  const formSection = document.getElementById("contact-form");
                  if (formSection) {
                    formSection.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="group bg-[#525fe1] text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base lg:text-lg hover:bg-[#4248c9] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 sm:space-x-3 shadow-lg hover:shadow-xl w-full sm:w-auto"
              >
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                <span>Fill Contact Form</span>
                <ArrowRight className="w-4 h-4 transition-transform sm:w-5 sm:h-5 lg:w-6 lg:h-6 group-hover:translate-x-1" />
              </button>
            </div>

            <div className="mt-6 text-center sm:mt-8">
              <p className="text-xs sm:text-sm text-slate-500">
                <strong>Emergency?</strong> Call us directly at{" "}
                <span className="text-[#ee7f1a] font-bold">+91 8739077780</span>
              </p>
              <p className="mt-2 text-xs sm:text-sm text-slate-500">
                Available in Lucknow, Gorakhpur, Kanpur, Allahabad, Noida and
                all over Uttar Pradesh
              </p>
            </div>
          </div>
        </section> */}

        <Footer />
      </main>
    </>
  );
};

export default ContactPage;
