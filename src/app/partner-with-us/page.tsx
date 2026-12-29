

import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import {
  Handshake,
  Users,
  Building,
  Award,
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
  TrendingUp,
  MapPin,
  Clock,
} from "lucide-react";
import ApplyNowButton from "@/components/ApplyEmail";

export const metadata: Metadata = {
  title:
    "Partner with Us - Medizone Nursing Services | Healthcare Partnership Opportunities",
  description:
    "Join Medizone Nursing Services as a partner. We offer healthcare partnership opportunities for hospitals, clinics, nursing agencies, and healthcare professionals across India.",
  keywords: [
    "healthcare partnership",
    "nursing agency partnership",
    "hospital partnership",
    "medical partnership",
    "healthcare collaboration",
    "nursing services partner",
    "medical business partnership",
    "healthcare franchise",
  ],
  openGraph: {
    title: "Partner with Us - Medizone Nursing Services",
    description:
      "Join Medizone Nursing Services as a partner. Healthcare partnership opportunities for hospitals, clinics, and healthcare professionals.",
    url: "https://medizonenursingservices.com/partner-with-us",
  },
};

const PartnerWithUsPage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Partner with Us - Medizone Nursing Services",
    description: "Healthcare partnership opportunities",
    url: "https://medizonenursingservices.com/partner-with-us",
    mainEntity: {
      "@type": "MedicalBusiness",
      name: "Medizone Nursing Services",
      description: "Healthcare partnership opportunities",
    },
  };

  const partnershipTypes = [
    {
      icon: <Building className="w-10 h-10" />,
      title: "Hospital Partnership",
      description: "Collaborate with leading hospitals to provide comprehensive healthcare services and expand patient care reach.",
      benefits: ["Shared resources", "Enhanced patient care", "Revenue sharing", "Quality standards"],
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: "Nursing Agency Partnership",
      description: "Partner with nursing agencies to create a network of qualified healthcare professionals across Uttar Pradesh.",
      benefits: ["Staff sharing", "Training programs", "Quality assurance", "Market expansion"],
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: <Heart className="w-10 h-10" />,
      title: "Healthcare Professional Partnership",
      description: "Join our network of certified nurses, doctors, and healthcare professionals to deliver exceptional care.",
      benefits: ["Flexible schedules", "Competitive pay", "Professional growth", "Support system"],
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: "Equipment Supplier Partnership",
      description: "Partner with medical equipment suppliers to provide comprehensive healthcare solutions to patients.",
      benefits: ["Quality products", "Reliable supply", "Technical support", "Market access"],
      color: "from-purple-500 to-violet-500",
    },
  ];

  const benefits = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Business Growth",
      description: "Expand your healthcare business with our proven model and extensive network.",
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Quality Standards",
      description: "Maintain high healthcare standards with our ISO and NABH certified processes.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Market Reach",
      description: "Access our network of 40+ cities and 15000+ patients across India.",
      color: "from-purple-500 to-violet-500",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Expert Support",
      description: "Get support from our experienced team of healthcare professionals and managers.",
      color: "from-orange-500 to-red-500",
    },
  ];

  const requirements = [
    "Valid healthcare license and certifications",
    "Minimum 2 years of healthcare experience",
    "Commitment to quality patient care",
    "Financial stability and business plan",
    "Willingness to follow our quality standards",
    "Professional liability insurance",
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
          icon={<Handshake className="w-4 h-4" />}
          badge="Partnership Opportunities"
          title="Partner"
          subtitle="With Us"
          description="Join Medizone Nursing Services as a partner and be part of our mission to provide exceptional healthcare services across Uttar Pradesh. Together, we can make a difference in people's lives."
          highlightedWords={["partner", "exceptional", "difference", "mission"]}
        />

        {/* Main Content */}
        <section className="relative py-10 overflow-hidden bg-white">
          <div className="container relative z-10 px-4 mx-auto">
            {/* Partnership Types */}
            <div className="mb-20">
              <div className="mb-12 text-center">
                <h2 className="mb-4 text-4xl font-black text-slate-900">
                  Partnership Opportunities
                </h2>
                <p className="text-xl font-medium text-slate-600">
                  Choose the partnership model that best fits your healthcare business
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                {partnershipTypes.map((type, index) => (
                  <div
                    key={index}
                    className="p-8 transition-all duration-300 transform bg-white border shadow-xl group rounded-3xl hover:shadow-3xl hover:-translate-y-2 border-slate-200/50"
                  >
                    <div
                      className={`bg-gradient-to-br ${type.color} w-20 h-20 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl`}
                    >
                      <div className="text-white">{type.icon}</div>
                    </div>
                    <h3 className="mb-4 text-2xl font-black text-slate-900">
                      {type.title}
                    </h3>
                    <p className="mb-6 font-medium leading-relaxed text-slate-600">
                      {type.description}
                    </p>
                    <div className="space-y-3">
                      <h4 className="mb-3 font-bold text-slate-900">Key Benefits:</h4>
                      <ul className="space-y-2">
                        {type.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-center space-x-3">
                            <CheckCircle className="flex-shrink-0 w-5 h-5 text-emerald-500" />
                            <span className="font-medium text-slate-600">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                      <ApplyNowButton />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Why Partner With Us */}
            <div className="mb-20">
              <div className="mb-12 text-center">
                <h2 className="mb-4 text-4xl font-black text-slate-900">
                  Why Partner With Us?
                </h2>
                <p className="text-xl font-medium text-slate-600">
                  Discover the advantages of joining our healthcare network
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="p-8 text-center transition-all duration-300 transform bg-white border shadow-xl group rounded-3xl hover:shadow-3xl hover:-translate-y-4 border-slate-200/50"
                  >
                    <div
                      className={`bg-gradient-to-br ${benefit.color} w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl`}
                    >
                      <div className="text-white">{benefit.icon}</div>
                    </div>
                    <h3 className="mb-4 text-xl font-black text-slate-900">
                      {benefit.title}
                    </h3>
                    <p className="font-medium leading-relaxed text-slate-600">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Partnership Requirements */}
            <div className="mb-20">
              <div className="p-12 border shadow-xl bg-gradient-to-br from-slate-50 to-emerald-50/30 rounded-3xl border-slate-200/50">
                <div className="mb-12 text-center">
                  <h2 className="mb-4 text-4xl font-black text-slate-900">
                    Partnership Requirements
                  </h2>
                  <p className="text-xl font-medium text-slate-600">
                    What we look for in our healthcare partners
                  </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2">
                  <div className="space-y-6">
                    <h3 className="mb-6 text-2xl font-black text-slate-900">
                      Essential Requirements
                    </h3>
                    <ul className="space-y-4">
                      {requirements.map((requirement, index) => (
                        <li key={index} className="flex items-start space-x-4">
                          <div className="bg-[#525fe1] w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                            <span className="text-sm font-bold text-white">{index + 1}</span>
                          </div>
                          <span className="font-medium leading-relaxed text-slate-700">
                            {requirement}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-8 bg-white border shadow-lg rounded-3xl border-slate-200/50">
                    <h3 className="mb-6 text-2xl font-black text-slate-900">
                      Our Commitment to Partners
                    </h3>
                    <div className="space-y-6">
                      <div className="flex items-start space-x-4">
                        <Shield className="w-8 h-8 text-[#525fe1] flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="mb-2 font-bold text-slate-900">Quality Assurance</h4>
                          <p className="text-sm font-medium text-slate-600">
                            We provide comprehensive training and support to maintain our high standards.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-4">
                        <TrendingUp className="w-8 h-8 text-[#ee7f1a] flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="mb-2 font-bold text-slate-900">Business Support</h4>
                          <p className="text-sm font-medium text-slate-600">
                            Marketing support, operational guidance, and business development assistance.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-4">
                        <Users className="w-8 h-8 text-[#1ba3e5] flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="mb-2 font-bold text-slate-900">Network Access</h4>
                          <p className="text-sm font-medium text-slate-600">
                            Access to our extensive network of healthcare professionals and patients.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Application Process */}
            <div className="mb-20">
              <div className="mb-12 text-center">
                <h2 className="mb-4 text-4xl font-black text-slate-900">
                  How to Become a Partner
                </h2>
                <p className="text-xl font-medium text-slate-600">
                  Simple steps to join our healthcare network
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-4">
                <div className="text-center group">
                  <div className="bg-[#525fe1] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <span className="text-lg font-bold text-white">1</span>
                  </div>
                  <h4 className="mb-2 font-black text-slate-900">Submit Application</h4>
                  <p className="text-sm font-medium text-slate-600">
                    Fill out our partnership application form with your details
                  </p>
                </div>
                <div className="text-center group">
                  <div className="bg-[#ee7f1a] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <span className="text-lg font-bold text-white">2</span>
                  </div>
                  <h4 className="mb-2 font-black text-slate-900">Review Process</h4>
                  <p className="text-sm font-medium text-slate-600">
                    Our team reviews your application and credentials
                  </p>
                </div>
                <div className="text-center group">
                  <div className="bg-[#1ba3e5] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <span className="text-lg font-bold text-white">3</span>
                  </div>
                  <h4 className="mb-2 font-black text-slate-900">Partnership Meeting</h4>
                  <p className="text-sm font-medium text-slate-600">
                    Meet with our team to discuss partnership terms
                  </p>
                </div>
                <div className="text-center group">
                  <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 transition-transform duration-300 rounded-full shadow-lg bg-emerald-600 group-hover:scale-110">
                    <span className="text-lg font-bold text-white">4</span>
                  </div>
                  <h4 className="mb-2 font-black text-slate-900">Start Partnership</h4>
                  <p className="text-sm font-medium text-slate-600">
                    Begin your journey as our healthcare partner
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-[#ee7f1a] via-[#525fe1] to-[#1ba3e5] relative overflow-hidden">
          <div className="absolute inset-0 bg-[#5360e2]"></div>
          <div className="container relative z-10 px-4 mx-auto">
            <div className="text-center text-white">
              <h2 className="mb-8 text-4xl font-black lg:text-5xl">
                Ready to Partner With Us?
              </h2>
              <p className="max-w-3xl mx-auto mb-10 text-xl font-medium opacity-90">
                Join our network of healthcare professionals and be part of our mission to provide exceptional care across Uttar Pradesh.
              </p>
              <div className="flex flex-col justify-center gap-6 sm:flex-row">
                <Link
                  href="/"
                  className="flex items-center justify-center px-10 py-5 space-x-3 text-lg font-bold transition-all transform bg-white text-slate-900 rounded-2xl hover:bg-slate-100 hover:scale-105"
                >
                  <Mail className="w-6 h-6" />
                  <span>Apply Now</span>
                </Link>
                <Link
                  href="/contact#contact-form"
                  className="flex items-center justify-center px-10 py-5 space-x-3 text-lg font-bold text-white transition-all border-2 border-white rounded-2xl hover:bg-white hover:text-slate-900"
                >
                  <Phone className="w-6 h-6" />
                  <span>Contact Us</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default PartnerWithUsPage;