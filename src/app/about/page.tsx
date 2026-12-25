"use client";
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import {
  Award,
  Users,
  MapPin,
  Clock,
  TrendingUp,
  Shield,
  Target,
  Heart,
  Star,
  CheckCircle,
  Zap,
  Globe,
  Trophy,
  Phone,
  Mail,
  Calendar,
  ArrowRight,
} from "lucide-react";
import TrustedReviewsSection from "@/components/TrustedReviewsSection";

 const metadata: Metadata = {
  title:
    "About Us - Medizone Nursing Services | Leading Home Healthcare in Uttar Pradesh",
  description:
    "Learn about Medizone Nursing Services - a trusted home healthcare provider in Uttar Pradesh with 5+ years of excellence, 1000+ certified nurses, and 5000+ happy patients. ISO certified and NABH accredited.",
  keywords: [
    "about medizone nursing",
    "home healthcare provider",
    "nursing services history",
    "certified nurses Uttar Pradesh",
    "healthcare company about",
    "medical care provider",
    "nursing agency about",
    "healthcare excellence",
  ],
  openGraph: {
    title: "About Us - Medizone Nursing Services",
    description:
      "Leading home healthcare provider in Uttar Pradesh with 5+ years of excellence, 1000+ certified nurses, and 5000+ happy patients.",
    url: "https://medizonenursingservices.com/about",
  },
};

const AboutPage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Medizone Nursing Services",
    description:
      "Leading home healthcare provider in Uttar Pradesh with 5+ years of excellence",
    url: "https://medizonenursingservices.com/about",
    mainEntity: {
      "@type": "MedicalBusiness",
      name: "Medizone Nursing Services",
      description:
        "Leading home healthcare provider in Uttar Pradesh offering 24/7 nursing care, patient care at home, male/female nurses, and elderly care services.",
      foundingDate: "2018",
      numberOfEmployees: "1000+",
      areaServed: "Uttar Pradesh",
    },
  };

  const stats = [
    {
      icon: <Users className="w-10 h-10" />,
      number: "15,000+",
      label: "Happy Patients",
      color: "from-emerald-500 to-teal-500",
      description: "Families trust us",
      growth: "+25% this year",
    },
    {
      icon: <Award className="w-10 h-10" />,
      number: "20,000+",
      label: "Expert Nurses & Caregivers",
      color: "from-blue-500 to-cyan-500",
      description: "Certified professionals",
      growth: "All licensed",
    },
    {
      icon: <MapPin className="w-10 h-10" />,
      number: "40+",
      label: "Cities Covered",
      color: "from-purple-500 to-violet-500",
      description: "Across India",
      growth: "Expanding daily",
    },
    {
      icon: <Clock className="w-10 h-10" />,
      number: "24/7",
      label: "Available",
      color: "from-orange-500 to-red-500",
      description: "Emergency ready",
      growth: "Always on",
    },
  ];

  const achievements = [
    {
      icon: <Star className="w-6 h-6" />,
      title: "ISO 9001:2015 Certified",
      description: "Quality management system certification",
      year: "2020",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "NABH Accredited",
      description: "National Accreditation Board for Hospitals",
      year: "2021",
    },
    {
      icon: <Trophy className="w-6 h-6" />,
      title: "Best Healthcare Provider 2023",
      description: "Healthcare Excellence Awards",
      year: "2023",
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "98% Patient Satisfaction - 2025",
      description: "Based on 10,000+ reviews",
      year: "2025",
    },
  ];

  const milestones = [
    {
      year: "2018",
      event: "Founded with a vision",
      description: "Began from Lucknow with a small dedicated team.",
    },
    {
      year: "2020",
      event: "ISO Certification",
      description: "Achieved international quality standards",
    },
    {
      year: "2021",
      event: "NABH Accreditation",
      description: "National healthcare quality recognition",
    },
    {
      year: "2024",
      event: "Expanded to 40+ cities",
      description:
        "Now serving families in Lucknow, Gorakhpur, Prayagraj, Delhi-NCR, Mumbai, Bangaluru, etc.",
    },
    {
      year: "2025",
      event: "15,000+ Patients",
      description: "Serving families across India/PAN India",
    },
  ];

  const teamValues = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Compassion",
      description:
        "We treat every patient with genuine care and empathy, understanding their unique needs and concerns.",
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Excellence",
      description:
        "We maintain the highest standards of healthcare delivery through continuous training and quality assurance.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Innovation",
      description:
        "We embrace modern healthcare practices and technology to provide the best possible care.",
      color: "from-purple-500 to-violet-500",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Trust",
      description:
        "We build lasting relationships with families through transparency, reliability, and consistent quality.",
      color: "from-emerald-500 to-teal-500",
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
          icon={<TrendingUp className="w-4 h-4" />}
          badge="About Our Journey"
          title="About"
          subtitle="Medizone"
          description="Leading home healthcare provider in India with 7+ years of excellence and a commitment to delivering world-class medical care at your doorstep."
          highlightedWords={["7+", "excellence", "world-class"]}
        />

        {/* Main Content */}
        <section className="relative py-10 overflow-hidden bg-white">
          <div className="container relative z-10 px-4 mx-auto">
            <div className="grid items-center gap-20 mb-20 lg:grid-cols-2">
              <div className="space-y-8">
                <div>
                  <h2 className="mb-8 text-4xl font-black leading-tight text-slate-900">
                    Caring For The Health & Well Being Of Family.
                    <span className="block bg-[#ee7f1a] bg-clip-text text-transparent">
                      Since 2018
                    </span>
                  </h2>
                  <div className="space-y-6 text-lg font-medium leading-relaxed text-slate-600">
                    <p>
                      With over{" "}
                      <span className="font-bold text-[#ee7f1a]">
                        7+ years of excellence
                      </span>{" "}
                      Medizone Nursing Services, a prominent nursing agency in
                      India, has been serving since its inception in 2018, with
                      an extensive presence across Lucknow, Gorakhpur, Kanpur, Prayagraj, Noida, Delhi, Mumbai, Bangaluru, Kolkata, Rajasthan, Gujarat, etc... We take pride in offering
                      top-quality personnel who provide a wide range of the best
                      home care services and medical equipment suppliers to our
                      valued clients.
                    </p>
                    <p>
                      Our team of{" "}
                      <span className="font-bold text-[#ee7f1a]">
                        25,000+ certified healthcare professionals
                      </span>{" "}
                      Our dedication to customer satisfaction remains steadfast,
                      and we are constantly working to elevate the quality of
                      our services to align with the ever-evolving needs of our
                      clients. Through our exceptional level of care, we have
                      established a distinct presence in the market, garnering
                      the trust and gratitude of those we have the privilege to
                      serve.
                    </p>
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="p-8 transition-all duration-300 border shadow-lg bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl border-emerald-200/50 hover:shadow-xl group">
                    <Shield className="w-10 h-10 mb-6 transition-transform text-emerald-600 group-hover:scale-110" />
                    <h3 className="mb-4 text-xl font-black text-slate-900">
                      Our Missions
                    </h3>
                    <p className="font-medium leading-relaxed text-slate-600">
                      To provide accessible, high-quality healthcare services
                      that empower patients to heal in the comfort of their
                      homes with dignity and compassion.
                    </p>
                  </div>
                  <div className="p-8 transition-all duration-300 border shadow-lg bg-gradient-to-br from-cyan-50 to-blue-50 rounded-3xl border-cyan-200/50 hover:shadow-xl group">
                    <Target className="w-10 h-10 mb-6 transition-transform text-cyan-600 group-hover:scale-110" />
                    <h3 className="mb-4 text-xl font-black text-slate-900">
                      Our Vision
                    </h3>
                    <p className="font-medium leading-relaxed text-slate-600">
                      To be India's leading provider of home healthcare
                      services, setting new standards for patient care,
                      innovation, and satisfaction nationwide.
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-6">
                    <div className="relative overflow-hidden shadow-2xl rounded-3xl group">
                      <img
                        src="/Images/Sixth.jpg"
                        alt="Healthcare professional"
                        className="object-cover w-full h-64 transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/40 to-transparent"></div>
                    </div>
                    <div className="relative overflow-hidden shadow-2xl rounded-3xl group">
                      <img
                        src="/Images/Eight.jpg"
                        alt="Medical equipment"
                        className="object-cover w-full h-48 transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-teal-900/40 to-transparent"></div>
                    </div>
                  </div>
                  <div className="pt-12 space-y-6">
                    <div className="relative overflow-hidden shadow-2xl rounded-3xl group">
                      <img
                        src="/Images/Seventh.jpg"
                        alt="Patient care"
                        className="object-cover w-full h-48 transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/40 to-transparent"></div>
                    </div>
                    <div className="relative overflow-hidden shadow-2xl rounded-3xl group">
                      <img
                        src="/Images/Fifth.jpg"
                        alt="Healthcare team"
                        className="object-cover w-full h-64 transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent"></div>
                    </div>
                  </div>
                </div>

                <div className="absolute p-8 transition-shadow transform -translate-x-1/2 -translate-y-1/2 bg-white border top-1/2 left-1/2 rounded-3xl shadow-3xl border-slate-200/50 hover:shadow-3xl">
                  <div className="text-center">
                    <div className="text-4xl font-black text-[#ee7f1a] mb-3">
                      98%
                    </div>
                    <div className="text-sm font-bold text-slate-600">
                      Patient Satisfaction
                    </div>
                    <div className="flex justify-center mt-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 text-yellow-400 fill-current"
                        />
                      ))}
                    </div>
                    <div className="mt-2 text-xs font-medium text-slate-500">
                      10000+ Reviews
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-2 gap-8 mb-20 lg:grid-cols-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="p-8 text-center transition-all duration-300 transform bg-white border shadow-xl group rounded-3xl hover:shadow-3xl hover:-translate-y-2 border-slate-200/50"
                >
                  <div
                    className={`bg-gradient-to-br ${stat.color} w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl`}
                  >
                    <div className="text-white">{stat.icon}</div>
                  </div>
                  <div className="mb-3 text-3xl font-black text-slate-900">
                    {stat.number}
                  </div>
                  <div className="mb-2 text-lg font-bold text-slate-900">
                    {stat.label}
                  </div>
                  <div className="mb-2 text-sm font-medium text-slate-600">
                    {stat.description}
                  </div>
                  <div className="inline-block px-3 py-1 text-xs font-bold rounded-full text-emerald-600 bg-emerald-50">
                    {stat.growth}
                  </div>
                </div>
              ))}
            </div>

            {/* Core Values */}
            <div className="mb-20">
              <div className="mb-12 text-center">
                <h2 className="mb-4 text-4xl font-black text-slate-900">
                  Our Core Values
                </h2>
                <p className="text-xl font-medium text-slate-600">
                  The principles that guide our healthcare delivery
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                {teamValues.map((value, index) => (
                  <div
                    key={index}
                    className="p-8 text-center transition-all duration-300 transform bg-white border shadow-xl group rounded-3xl hover:shadow-3xl hover:-translate-y-4 border-slate-200/50"
                  >
                    <div
                      className={`bg-gradient-to-br ${value.color} w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl`}
                    >
                      <div className="text-white">{value.icon}</div>
                    </div>
                    <h3 className="mb-4 text-xl font-black text-slate-900">
                      {value.title}
                    </h3>
                    <p className="font-medium leading-relaxed text-slate-600">
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Our Journey Section */}
            <section className="py-12 md:py-24 bg-gradient-to-br from-slate-50 to-emerald-50/30">
              <div className="container px-4 mx-auto">
                <div className="mb-8 text-center md:mb-16">
                  <div className="inline-flex items-center px-4 py-2 mb-6 space-x-2 text-sm font-semibold text-gray-700 bg-white border border-gray-200 rounded-full shadow-sm">
                    <TrendingUp className="w-4 h-4 text-[#525fe1]" />
                    <span>Our Journey</span>
                  </div>
                  <h2 className="mb-4 text-2xl font-black leading-tight sm:text-3xl md:text-4xl text-slate-900">
                    Milestones That Shaped Our Success
                  </h2>
                  <p className="px-4 text-base font-medium sm:text-lg md:text-xl text-slate-600">
                    From humble beginnings to becoming a trusted healthcare
                    partner
                  </p>
                </div>

                {/* Desktop Timeline */}
                <div className="relative hidden md:block">
                  {/* Timeline Line */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#ee7f1a] via-[#525fe1] to-emerald-500 rounded-full"></div>

                  <div className="space-y-12">
                    {milestones.map((milestone, index) => (
                      <div
                        key={index}
                        className={`flex items-center ${
                          index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                        }`}
                      >
                        <div
                          className={`w-1/2 ${
                            index % 2 === 0
                              ? "pr-8 text-right"
                              : "pl-8 text-left"
                          }`}
                        >
                          <div className="p-8 transition-all duration-300 bg-white border shadow-xl rounded-3xl border-slate-200/50 hover:shadow-2xl group">
                            <div className="flex items-center mb-4 space-x-3">
                              <div className="bg-gradient-to-br from-[#ee7f1a] to-orange-500 w-12 h-12 rounded-2xl flex items-center justify-center">
                                <span className="text-lg font-bold text-white">
                                  {milestone.year}
                                </span>
                              </div>
                              <h3 className="text-xl font-black text-slate-900">
                                {milestone.event}
                              </h3>
                            </div>
                            <p className="font-medium leading-relaxed text-slate-600">
                              {milestone.description}
                            </p>
                          </div>
                        </div>

                        {/* Timeline Dot */}
                        <div className="relative z-10 flex-shrink-0">
                          <div className="w-6 h-6 bg-white border-4 border-[#ee7f1a] rounded-full shadow-lg"></div>
                        </div>

                        <div className="w-1/2"></div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mobile Timeline */}
                <div className="relative md:hidden">
                  {/* Timeline Line */}
                  <div className="absolute left-6 top-0 w-1 h-full bg-gradient-to-b from-[#ee7f1a] via-[#525fe1] to-emerald-500 rounded-full"></div>

                  <div className="space-y-8">
                    {milestones.map((milestone, index) => (
                      <div key={index} className="relative flex items-start">
                        {/* Timeline Dot */}
                        <div className="relative z-10 flex-shrink-0 mr-6">
                          <div className="w-6 h-6 bg-white border-4 border-[#ee7f1a] rounded-full shadow-lg"></div>
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                          <div className="p-6 transition-all duration-300 bg-white border shadow-xl rounded-2xl border-slate-200/50 hover:shadow-2xl group">
                            <div className="flex items-center mb-4 space-x-3">
                              <div className="bg-gradient-to-br from-[#ee7f1a] to-orange-500 w-10 h-10 rounded-xl flex items-center justify-center">
                                <span className="text-sm font-bold text-white">
                                  {milestone.year}
                                </span>
                              </div>
                              <h3 className="text-lg font-black leading-tight text-slate-900">
                                {milestone.event}
                              </h3>
                            </div>
                            <p className="text-sm font-medium leading-relaxed text-slate-600">
                              {milestone.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Journey Stats */}
                <div className="grid grid-cols-1 gap-6 mt-12 md:mt-16 md:gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="p-6 text-center bg-white border shadow-xl md:p-8 rounded-2xl md:rounded-3xl border-slate-200/50">
                    <div className="text-3xl md:text-4xl font-black text-[#ee7f1a] mb-2">
                      7+
                    </div>
                    <div className="mb-2 text-base font-bold md:text-lg text-slate-900">
                      Years of Excellence
                    </div>
                    <div className="text-xs font-medium md:text-sm text-slate-600">
                      Serving families since 2018
                    </div>
                  </div>
                  <div className="p-6 text-center bg-white border shadow-xl md:p-8 rounded-2xl md:rounded-3xl border-slate-200/50">
                    <div className="text-3xl md:text-4xl font-black text-[#525fe1] mb-2">
                      40+
                    </div>
                    <div className="mb-2 text-base font-bold md:text-lg text-slate-900">
                      Cities Covered
                    </div>
                    <div className="text-xs font-medium md:text-sm text-slate-600">
                      Across India
                    </div>
                  </div>
                  <div className="p-6 text-center bg-white border shadow-xl md:p-8 rounded-2xl md:rounded-3xl border-slate-200/50 sm:col-span-2 lg:col-span-1">
                    <div className="mb-2 text-3xl font-black md:text-4xl text-emerald-600">
                      15,000+
                    </div>
                    <div className="mb-2 text-base font-bold md:text-lg text-slate-900">
                      Happy Families
                    </div>
                    <div className="text-xs font-medium md:text-sm text-slate-600">
                      Trust our services
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Achievements Section */}
            <div className="p-6 border shadow-xl md:p-8 bg-gradient-to-br from-slate-50 to-emerald-50/30 rounded-2xl md:rounded-3xl border-slate-200/50">
              <div className="mb-8 text-center md:mb-12">
                <h2 className="mb-4 text-2xl font-black leading-tight sm:text-3xl md:text-4xl text-slate-900">
                  Our Achievements & Certifications
                </h2>
                <p className="px-4 text-base font-medium sm:text-lg md:text-xl text-slate-600">
                  Recognized for excellence in healthcare delivery
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className="p-4 text-center transition-all bg-white shadow-lg md:p-6 group rounded-xl md:rounded-2xl hover:shadow-xl"
                  >
                    <div className="bg-[#525fe1] w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <div className="text-lg text-white md:text-xl">
                        {achievement.icon}
                      </div>
                    </div>
                    <h4 className="mb-2 text-sm font-black leading-tight md:text-base text-slate-900">
                      {achievement.title}
                    </h4>
                    <p className="mb-2 text-xs font-medium md:text-sm text-slate-600">
                      {achievement.description}
                    </p>
                    <span className="text-xs text-[#525fe1] font-bold bg-emerald-50 px-2 py-1 rounded-full">
                      {achievement.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Highly Rated Section */}
        <TrustedReviewsSection />

        {/* CTA Section */}
        <section className="relative py-12 overflow-hidden sm:py-16 lg:py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50">
          <div className="container relative z-10 px-4 mx-auto">
            <div className="mb-8 text-center sm:mb-12">
              <h2 className="mb-4 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl text-slate-900 sm:mb-6">
                Ready to Experience Our Care?
              </h2>
              <p className="max-w-3xl mx-auto text-base font-medium leading-relaxed sm:text-lg lg:text-xl text-slate-600">
                Join thousands of satisfied patients who trust Medizone for
                their healthcare needs. Contact us today to learn more about our
                services.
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

              <Link
                href="/contact"
                className="group bg-[#525fe1] text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base lg:text-lg hover:bg-[#4248c9] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 sm:space-x-3 shadow-lg hover:shadow-xl w-full sm:w-auto"
              >
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                <span>Book Consultation</span>
                <ArrowRight className="w-4 h-4 transition-transform sm:w-5 sm:h-5 lg:w-6 lg:h-6 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-6 text-center sm:mt-8">
              <p className="text-xs sm:text-sm text-slate-500">
                <strong>Emergency?</strong> Call us directly at{" "}
                <span className="text-[#ee7f1a] font-bold">+91 8739077780</span>
              </p>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default AboutPage;
