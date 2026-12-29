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
  CheckCircle,
  ArrowRight,
  Users,
  Shield,
  Heart,
  UserCheck,
  Baby,
  Activity,
  Scissors,
  Brain,
  Truck,
  Settings,
  ChevronDown,
} from "lucide-react";
import ContactForm from "@/components/Contactus";
import { usePublicLocations } from "@/hooks/usePublicLocations";

const contactFaqs = [
  {
    question: "How quickly can you provide nursing care?",
    answer:
      "We can provide nursing care within 2-4 hours of your call, with emergency services available 24/7.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve across India including Lucknow, Gorakhpur, Kanpur, Allahabad (Prayagraj), and Noida.",
  },
  {
    question: "Do you provide male and female nurses?",
    answer:
      "Yes, we provide both male and female nurses based on your preference and requirements.",
  },
  {
    question: "How much does nursing care cost?",
    answer:
      "Our nursing care starts from ₹600/day depending on the type of care and duration required.",
  },
  {
    question: "Can I rent medical equipment?",
    answer:
      "Yes, we offer medical equipment rental including hospital beds, wheelchairs, and monitoring devices.",
  },
  {
    question: "Are your nurses certified?",
    answer:
      "All our nurses are certified, licensed, and undergo regular training to maintain high standards.",
  },
];

const contactFaqThemes = [
  {
    bg: "bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200 shadow-emerald-100/60",
    text: "text-emerald-900",
    icon: "bg-emerald-100 text-emerald-700",
    border: "border-emerald-200/60",
  },
  {
    bg: "bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 shadow-blue-100/60",
    text: "text-blue-900",
    icon: "bg-blue-100 text-blue-700",
    border: "border-blue-200/60",
  },
  {
    bg: "bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200 shadow-purple-100/60",
    text: "text-purple-900",
    icon: "bg-purple-100 text-purple-700",
    border: "border-purple-200/60",
  },
  {
    bg: "bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200 shadow-orange-100/60",
    text: "text-orange-900",
    icon: "bg-orange-100 text-orange-700",
    border: "border-orange-200/60",
  },
];

const ContactPage = () => {
  const cmsLocations = usePublicLocations();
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
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Scroll to contact form when landing with #contact-form
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash !== "#contact-form") return;

    const scrollToForm = () => {
      const el = document.getElementById("contact-form");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    // Wait for layout/paint so sticky header doesn't cover the form
    const timer = window.setTimeout(scrollToForm, 100);
    return () => window.clearTimeout(timer);
  }, []);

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
      primary: "+918739077780, +919580594899",
      color: "from-emerald-500 to-teal-500",
      action: "Call Now",
    },
    {
      icon: <Mail className="w-8 h-8" />,
      title: "Email Us",
      description: "Send us your queries and requirements",
      primary: "info@medizonenursingservices.com",
      color: "from-blue-500 to-cyan-500",
      action: "Send Email",
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Visit Us",
      description: "Visit our office for in-person consultation",
      primary: "C-04, Gayatri Nagar, Indira Nagar, Lucknow-226016",
      color: "from-purple-500 to-violet-500",
      action: "Get Directions",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "24/7 Support",
      description: "Emergency support available round the clock",
      primary: "Emergency: +918739077780",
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
      name: "Dementia Care at Home",
      icon: <Brain className="w-6 h-6" />,
      description: "Trained caregivers for dementia support at home",
    },
    {
      name: "Alzheimer's Care at Home",
      icon: <Brain className="w-6 h-6" />,
      description: "Memory care, safety, and daily living assistance",
    },
    {
      name: "Parkinson's Disease Care at Home",
      icon: <Activity className="w-6 h-6" />,
      description: "Mobility, medicines, and fall-prevention support",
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

  const officeLocations = cmsLocations.map((loc) => {
    const branch = loc.primaryBranch || loc.branches?.[0];
    return {
      city: loc.displayName || loc.name,
      address: branch?.address || loc.address,
      phone: branch?.phone || loc.phone,
      email: branch?.email || loc.email,
      hours: branch?.hours || "24/7 Available",
      isMain: !!loc.isMain,
      map: branch?.mapEmbedUrl || "",
      href: `/locations/${loc.slug}`,
    };
  });

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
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
        <section className="py-10 bg-white">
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
        <section
          id="contact-form"
          className="scroll-mt-28 py-10 bg-gradient-to-br from-slate-50 to-emerald-50/30"
        >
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
        <section className="py-10 bg-white">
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

                  {office.map ? (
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
                        title={`${office.city} map`}
                      ></iframe>
                    </div>
                  ) : null}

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
        <section
          className="relative py-24 overflow-hidden bg-gradient-to-br from-white via-slate-50 to-emerald-50/40"
          aria-labelledby="contact-faq-heading"
        >
          <div className="absolute top-0 left-0 w-72 h-72 bg-[#525fe1]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#ee7f1a]/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

          <div className="container relative z-10 px-4 mx-auto max-w-4xl">
            <div className="mb-16 text-center">
              <div className="inline-flex items-center gap-2 px-6 py-3 mb-6 text-sm font-bold text-[#525fe1] border rounded-full bg-gradient-to-r from-[#525fe1]/10 to-[#ee7f1a]/10 border-[#525fe1]/20 shadow-sm">
                <MessageCircle className="w-4 h-4" />
                <span>Need Help?</span>
              </div>
              <h2
                id="contact-faq-heading"
                className="mb-4 text-3xl font-black leading-tight text-slate-900 md:text-4xl lg:text-5xl"
              >
                Frequently Asked Questions
              </h2>
              <p className="text-lg font-medium leading-relaxed text-slate-600 md:text-xl">
                Quick answers to common questions
              </p>
            </div>

            <div className="space-y-4">
              {contactFaqs.map((faq, index) => {
                const isOpen = openFaq === index;
                const theme = contactFaqThemes[index % contactFaqThemes.length];

                return (
                  <div
                    key={faq.question}
                    className={`relative overflow-hidden border transition-all duration-300 rounded-2xl ${
                      isOpen
                        ? `${theme.bg} shadow-lg scale-[1.01]`
                        : "bg-white border-slate-200 shadow-sm hover:border-slate-300 hover:shadow-md"
                    }`}
                  >
                    <button
                      type="button"
                      className={`relative z-10 flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors sm:px-8 sm:py-6 ${
                        isOpen
                          ? theme.text
                          : "text-slate-900 hover:text-[#525fe1]"
                      }`}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={`contact-faq-answer-${index}`}
                      id={`contact-faq-question-${index}`}
                    >
                      <span className="pr-2 text-lg font-black leading-tight sm:text-xl">
                        {faq.question}
                      </span>
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                          isOpen
                            ? `${theme.icon} rotate-180`
                            : "bg-slate-100 text-[#525fe1]"
                        }`}
                      >
                        <ChevronDown className="w-5 h-5" />
                      </span>
                    </button>

                    <div
                      id={`contact-faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`contact-faq-question-${index}`}
                      className={`relative z-10 grid transition-all duration-300 ease-in-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p
                          className={`mx-5 pb-5 pt-5 text-base font-medium leading-relaxed sm:mx-8 sm:pb-8 sm:text-lg ${
                            isOpen
                              ? `border-t ${theme.border} text-slate-700`
                              : "text-slate-600"
                          }`}
                        >
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
};

export default ContactPage;
