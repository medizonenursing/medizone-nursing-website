"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import QueryForm from "@/components/QueryForm";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  Star,
  CheckCircle,
  Users,
  Heart,
  Activity,
  Shield,
  Award,
  MessageCircle,
  Send,
  ChevronLeft,
  ChevronRight,
  UserCheck,
  Baby,
  Scissors,
  Package,
  Truck,
  Settings,
  Calendar,
} from "lucide-react";

const AllahabadNursingPage = () => {
  const [currentReview, setCurrentReview] = useState(0);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: "Medizone Nursing Services - Allahabad",
    description:
      "Professional nursing care services in Allahabad. We provide male/female nurses, patient care, elder care, physiotherapy and medical equipment rental in Allahabad.",
    url: "https://medizonenursingservices.com/locations/allahabad",
    telephone: "+918739077780",
    email: "allahabad@medizonenursing.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Allahabad Branch",
      addressLocality: "Allahabad",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "City",
      name: "Allahabad",
    },
    serviceType: "Nursing Care Services",
  };

  const services = [
    {
      name: "Patient Care At Home",
      icon: <Heart className="w-6 h-6" />,
      description:
        "Professional patient care services at your home in Allahabad",
      features: ["24/7 Care", "Certified Nurses", "Personalized Care Plans"],
    },
    {
      name: "Male/Female Nurses",
      icon: <UserCheck className="w-6 h-6" />,
      description: "Certified male and female nursing staff in Allahabad",
      features: ["Licensed Nurses", "Background Verified", "Experience Care"],
    },
    {
      name: "Male/Female Nursing Attendants",
      icon: <Users className="w-6 h-6" />,
      description: "Skilled nursing attendants for patient care in Allahabad",
      features: ["Trained Staff", "Compassionate Care", "Flexible Hours"],
    },
    {
      name: "Elder/Old & Senior Citizen Takecare",
      icon: <Heart className="w-6 h-6" />,
      description: "Specialized care for elderly patients in Allahabad",
      features: ["Elder Care", "Companionship", "Medical Monitoring"],
    },
    {
      name: "Physiotherapy Service",
      icon: <Activity className="w-6 h-6" />,
      description: "Professional physiotherapy at home in Allahabad",
      features: ["Home Visits", "Expert Therapists", "Customized Plans"],
    },
    {
      name: "Ayahs for Baby/Elder Care",
      icon: <Baby className="w-6 h-6" />,
      description: "Experienced ayahs for baby and elder care in Allahabad",
      features: ["Experienced Ayahs", "Baby Care", "Elder Care"],
    },
    {
      name: "Baby Care/New Born Baby Care",
      icon: <Baby className="w-6 h-6" />,
      description: "Specialized care for newborns and babies in Allahabad",
      features: ["Newborn Care", "Expert Care", "24/7 Support"],
    },
    {
      name: "Tracheostomy Care",
      icon: <Scissors className="w-6 h-6" />,
      description: "Expert tracheostomy care services in Allahabad",
      features: ["Specialized Care", "Medical Expertise", "Equipment Support"],
    },
    {
      name: "Injection On Call",
      icon: <Activity className="w-6 h-6" />,
      description: "Professional injection services at home in Allahabad",
      features: ["Home Visits", "Certified Staff", "Safe Procedures"],
    },
    {
      name: "Medical Equipments on Rent/Sale",
      icon: <Shield className="w-6 h-6" />,
      description: "Medical equipment rental and sales in Allahabad",
      features: ["Equipment Rental", "Sales", "Installation Support"],
    },
  ];

  const clientReviews = [
    {
      name: "Rajesh Kumar",
      rating: 5,
      review:
        "Medizone Nursing Services provided excellent nursing care for my mother in Allahabad. Their staff was professional, caring, and very patient. Highly recommended for nursing care in Allahabad.",
      location: "Allahabad",
      photo:
        "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "Priya Sharma",
      rating: 5,
      review:
        "For anyone needing Home Nursing Services in Allahabad, Medizone Nursing Services is the best choice. Their team was incredibly supportive and made a real difference in our lives.",
      location: "Allahabad",
      photo:
        "https://images.pexels.com/photos/4173210/pexels-photo-4173210.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "Amit Verma",
      rating: 5,
      review:
        "We needed Patient Care at Home for my father in Allahabad, and Medizone Nursing Services delivered exceptional care. Their team was professional, kind, and attentive to all his needs.",
      location: "Allahabad",
      photo:
        "https://images.pexels.com/photos/4173258/pexels-photo-4173258.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "Neha Singh",
      rating: 5,
      review:
        "Finding reliable Female Nursing Services in Allahabad was a challenge until we found Medizone Nursing Services. Their female nurses were compassionate and highly skilled.",
      location: "Allahabad",
      photo:
        "https://images.pexels.com/photos/4173217/pexels-photo-4173217.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "Vikram Malhotra",
      rating: 5,
      review:
        "Finding reliable elder care at home in Allahabad was daunting until we discovered Medizone nursing services. Their dedicated team went above and beyond to support my grandparents.",
      location: "Allahabad",
      photo:
        "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % clientReviews.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [clientReviews.length]);

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % clientReviews.length);
  };

  const prevReview = () => {
    setCurrentReview(
      (prev) => (prev - 1 + clientReviews.length) % clientReviews.length
    );
  };

  const serviceFeatures = [
    {
      icon: <Truck className="w-10 h-10" />,
      title: "Fast Delivery",
      description: "Professional delivery and setup at your home in Allahabad",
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
      description: "Round-the-clock technical support in Allahabad",
    },
  ];

  const faqs = [
    {
      question: "Does Medizone Nursing Services provide 24/7 nursing care in Allahabad?",
      answer:
        "Yes, Medizone Nursing Services offers 24/7 nursing care services in Allahabad to cater to patients who require continuous medical attention.",
    },
    {
      question:
        "Can Medizone Nursing Services nurses administer medications and injections at home in Allahabad?",
      answer:
        "Yes, Medizone Nursing Services's qualified nurses can administer medications, injections, and IV treatments as prescribed by your doctor in Allahabad.",
    },
    {
      question:
        "How does Medizone Nursing Services ensure the quality of its nursing care services in Allahabad?",
      answer:
        "Medizone Nursing Services maintains high standards by employing experienced nurses, providing continuous training, and regularly monitoring and evaluating their services in Allahabad.",
    },
    {
      question: "How quickly can I get a nurse from Medizone Nursing Services in Allahabad?",
      answer:
        "Medizone Nursing Services aims to provide nursing care services as quickly as possible, often within 2-4 hours of the initial request, depending on availability and urgency.",
    },
    {
      question:
        "Can Medizone Nursing Services provide nursing care for post-operative patients in Allahabad?",
      answer:
        "Yes, Medizone Nursing Services provides comprehensive post-operative care, including wound care, pain management, and monitoring of vital signs in Allahabad.",
    },
    {
      question:
        "Can I request a specific nurse from Medizone Nursing Services for continuous care in Allahabad?",
      answer:
        "Medizone Nursing Services tries to accommodate specific nurse requests based on availability and the patient's needs for continuity of care in Allahabad.",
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
          icon={<MapPin className="w-4 h-4" />}
          badge="Nursing Care in Allahabad"
          title="Home Healthcare"
          subtitle="Services"
          description="Professional nursing care services in Allahabad. Our certified nurses provide 24/7 patient care, elder care, physiotherapy and medical equipment rental in Allahabad."
          highlightedWords={[
            "professional",
            "nursing",
            "certified",
            "24/7",
            "Allahabad",
          ]}
        />

        {/* Hero Section */}
        <section className="py-10 bg-white">
          <div className="container px-4 mx-auto">
            <div className="grid items-center gap-16 lg:grid-cols-2">
              <div>
                <h1 className="mb-6 text-5xl font-black text-slate-900">
                  nursing care in allahabad
                </h1>

                <div className="space-y-8">
                  <div className="p-8 border bg-gradient-to-r from-emerald-50 to-teal-50 rounded-3xl border-emerald-200/50">
                    <h2 className="mb-4 text-2xl font-black text-slate-900">
                      Skilled Nursing, Right at Your Doorstep
                    </h2>
                    <p className="font-medium leading-relaxed text-slate-700">
                      Our certified nurses provide professional medical care in
                      the comfort of your home in Allahabad, ensuring you
                      receive hospital-quality treatment without the stress of
                      travel.
                    </p>
                  </div>

                  <div className="p-8 border bg-gradient-to-r from-blue-50 to-cyan-50 rounded-3xl border-blue-200/50">
                    <h2 className="mb-4 text-2xl font-black text-slate-900">
                      Comprehensive Care Plans
                    </h2>
                    <p className="font-medium leading-relaxed text-slate-700">
                      From post-operative care to chronic condition management,
                      our nursing services in Allahabad are tailored to meet
                      your specific health needs, promoting faster recovery and
                      better outcomes.
                    </p>
                  </div>

                  <div className="p-8 border bg-gradient-to-r from-purple-50 to-violet-50 rounded-3xl border-purple-200/50">
                    <h2 className="mb-4 text-2xl font-black text-slate-900">
                      Trusted Professionals, Compassionate Support
                    </h2>
                    <p className="font-medium leading-relaxed text-slate-700">
                      With rigorous training and background checks, our nurses
                      in Allahabad are not only skilled but also empathetic,
                      offering both medical expertise and emotional support.
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <button className="bg-[#ee7f1a] text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-[#d66a0f] transition-all transform hover:scale-105 flex items-center justify-center space-x-3 shadow-xl">
                    <Phone className="w-5 h-5" />
                    <span>Book Appointment</span>
                  </button>
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-[#ee7f1a] to-orange-500 rounded-3xl p-8 text-white">
                  <h3 className="mb-6 text-2xl font-black">
                    Contact Information
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5" />
                      <span className="font-bold">+918739077780</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5" />
                      <span className="font-medium">
                        allahabad@medizonenursing.com
                      </span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <MapPin className="flex-shrink-0 w-5 h-5 mt-1" />
                      <span className="font-medium">
                        Allahabad Branch, Uttar Pradesh
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5" />
                      <span className="font-medium">24/7 Available</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-24 bg-gradient-to-br from-slate-50 to-emerald-50/30">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                Our Nursing Services in Allahabad
              </h2>
              <p className="text-xl font-medium text-slate-600">
                Comprehensive healthcare solutions tailored for Allahabad
                residents
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="p-8 transition-all duration-300 transform bg-white border shadow-xl rounded-3xl hover:shadow-3xl hover:-translate-y-2 border-slate-200/50"
                >
                  <div className="bg-[#ee7f1a] w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                    <div className="text-white">{service.icon}</div>
                  </div>

                  <h3 className="mb-4 text-xl font-black text-slate-900">
                    {service.name}
                  </h3>

                  <p className="mb-6 font-medium leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="flex items-center space-x-2"
                      >
                        <CheckCircle className="flex-shrink-0 w-4 h-4 text-emerald-500" />
                        <span className="text-sm font-medium text-slate-700">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Patient Testimonials */}
        <section className="py-24 bg-white">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                Patient Testimonials
              </h2>
              <p className="text-xl font-medium text-slate-600">
                What our patients in Allahabad say about our nursing services
              </p>
            </div>

            <div className="relative max-w-4xl mx-auto">
              <div className="relative overflow-hidden bg-white border shadow-xl rounded-3xl border-slate-200/50">
                <div
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentReview * 100}%)` }}
                >
                  {clientReviews.map((review, index) => (
                    <div key={index} className="flex-shrink-0 w-full p-8">
                      <div className="flex items-center mb-6 space-x-4">
                        <div className="w-16 h-16 overflow-hidden rounded-full">
                          <img
                            src={review.photo}
                            alt={review.name}
                            className="object-cover w-full h-full"
                          />
                        </div>
                        <div>
                          <div className="flex items-center mb-2 space-x-1">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star
                                key={i}
                                className="w-5 h-5 text-yellow-400 fill-current"
                              />
                            ))}
                          </div>
                          <div className="font-bold text-slate-900">
                            {review.name}
                          </div>
                          <div className="text-sm text-slate-500">
                            {review.location}
                          </div>
                        </div>
                      </div>

                      <p className="text-lg italic font-medium leading-relaxed text-slate-600">
                        "{review.review}"
                      </p>
                    </div>
                  ))}
                </div>

                <button
                  onClick={prevReview}
                  className="absolute z-10 flex items-center justify-center w-12 h-12 transition-all transform -translate-y-1/2 rounded-full shadow-lg left-4 top-1/2 bg-white/90 hover:bg-white text-slate-900 hover:shadow-xl"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <button
                  onClick={nextReview}
                  className="absolute z-10 flex items-center justify-center w-12 h-12 transition-all transform -translate-y-1/2 rounded-full shadow-lg right-4 top-1/2 bg-white/90 hover:bg-white text-slate-900 hover:shadow-xl"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                <div className="absolute flex space-x-2 transform -translate-x-1/2 bottom-4 left-1/2">
                  {clientReviews.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentReview(index)}
                      className={`w-3 h-3 rounded-full transition-all ${
                        index === currentReview
                          ? "bg-[#ee7f1a] scale-125"
                          : "bg-slate-300 hover:bg-slate-400"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How Can We Help */}
        <section className="py-24 bg-gradient-to-br from-slate-50 to-emerald-50/30">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                How Can We Help?
              </h2>
              <p className="max-w-3xl mx-auto text-xl font-medium text-slate-600">
                Medizone home healthcare is committed to providing reliable,
                accountable, cost-efficient, and high-quality healthcare
                services directly to patients' homes in Allahabad.
              </p>
            </div>

            <div className="grid items-center gap-16 lg:grid-cols-2">
              <div>
                <p className="mb-6 text-lg font-medium leading-relaxed text-slate-700">
                  Through unwavering dedication to this objective, Medizone has
                  established itself as a leading home nursing service in
                  Allahabad, earning praise from both previous patients and
                  industry experts.
                </p>
                <p className="mb-6 text-lg font-medium leading-relaxed text-slate-700">
                  With Medizone, you're not just getting a service; you're
                  gaining a partner in your journey to recovery and well-being.
                  We also offer a range of superior healthcare services,
                  including doctor consultations, medical equipment,
                  physiotherapy, and dedicated trained attendants.
                </p>
                <p className="text-lg font-medium leading-relaxed text-slate-700">
                  We also offer services such as nebulization, ICU care,
                  injection, infusion, mental health care, post operative care
                  at home and so on. Rely on us for top-tier healthcare
                  solutions tailored to your requirements in Allahabad.
                </p>
              </div>

              <div className="p-8 bg-white border shadow-xl rounded-3xl border-slate-200/50">
                <h3 className="mb-6 text-2xl font-black text-slate-900">
                  Quick Contact
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-[#ee7f1a]" />
                    <span className="font-bold text-slate-900">
                      +918739077780
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-[#ee7f1a]" />
                    <span className="font-medium text-slate-700">
                      allahabad@medizonenursing.com
                    </span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-[#ee7f1a] mt-1 flex-shrink-0" />
                    <span className="font-medium text-slate-700">
                      Allahabad Branch, Uttar Pradesh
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
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-white">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                Frequently Asked Questions
              </h2>
              <p className="text-xl font-medium text-slate-600">
                Quick answers to common questions about nursing services in
                Allahabad
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="p-6 bg-white border shadow-xl rounded-3xl border-slate-200/50"
                >
                  <h3 className="mb-3 text-lg font-black text-slate-900">
                    {faq.question}
                  </h3>
                  <p className="font-medium text-slate-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Features */}
        <section className="py-24 bg-gradient-to-br from-slate-50 to-emerald-50/30">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                Why Choose Our Services
              </h2>
              <p className="text-xl font-medium text-slate-600">
                Professional services with quality assurance in Allahabad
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
        </section>

        {/* Query Form Section */}
        <QueryForm
          cityName="Allahabad"
          phoneNumber="+918739077780"
          email="allahabad@medizonenursing.com"
          address="Allahabad Branch, Uttar Pradesh"
        />

        <Footer />
      </main>
    </>
  );
};

export default AllahabadNursingPage;
