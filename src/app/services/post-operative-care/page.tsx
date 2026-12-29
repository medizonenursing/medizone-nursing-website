import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import {
  Users,
  Shield,
  Clock,
  Heart,
  CheckCircle,
  Award,
  Phone,
  Calendar,
  ArrowRight,
  Stethoscope,
  Activity,
  Pill,
  Home,
  Star,
  Zap,
} from "lucide-react";
import Link from "next/link";
import ServiceCTA from "@/components/ServiceCTA";
import ServiceFAQ from "@/components/ServiceFAQ";

export const metadata: Metadata = {
  title:
    "Post Operative Care Services - Medizone Nursing | Professional Recovery Support",
  description:
    "Comprehensive post-operative care services ensuring proper recovery, wound management, and rehabilitation support after surgical procedures. Professional nursing care at home.",
  keywords: [
    "post operative care",
    "surgery recovery",
    "wound care",
    "rehabilitation",
    "nursing care after surgery",
    "home healthcare",
    "recovery support",
    "post surgical care",
  ],
  openGraph: {
    title: "Post Operative Care Services - Medizone Nursing",
    description:
      "Professional post-operative care services for complete recovery after surgery with expert nursing support.",
    url: "https://medizonenursingservices.com/services/post-operative-care",
  },
};

const PostOperativeCarePage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: "Medizone Nursing Services - Post Operative Care",
    description:
      "Professional post-operative care services ensuring proper recovery and rehabilitation after surgical procedures.",
    url: "https://medizonenursingservices.com/services/post-operative-care",
    serviceType: "Post Operative Care",
    areaServed: "Uttar Pradesh",
  };

  const features = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Wound Care Management",
      description:
        "Professional wound care and dressing changes to prevent infection and promote healing.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: "Recovery Monitoring",
      description:
        "Continuous monitoring of vital signs and recovery progress with detailed health reports.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: <Pill className="w-8 h-8" />,
      title: "Medication Management",
      description:
        "Proper administration of prescribed medications and pain management protocols.",
      color: "from-purple-500 to-violet-500",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Physical Therapy",
      description:
        "Guided exercises and mobility training to restore strength and function.",
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Pain Management",
      description:
        "Comprehensive pain assessment and management strategies for comfort.",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Family Education",
      description:
        "Training family members on care techniques and warning signs to watch for.",
      color: "from-indigo-500 to-blue-500",
    },
  ];

  const careSteps = [
    {
      step: "01",
      title: "Immediate Post-Surgery Care",
      description:
        "24/7 monitoring immediately after surgery with specialized nursing care.",
      duration: "First 24-48 hours",
    },
    {
      step: "02",
      title: "Wound Management",
      description:
        "Professional wound care, dressing changes, and infection prevention.",
      duration: "First 2 weeks",
    },
    {
      step: "03",
      title: "Mobility & Rehabilitation",
      description:
        "Gradual mobility training and physical therapy to restore function.",
      duration: "2-6 weeks",
    },
    {
      step: "04",
      title: "Recovery Monitoring",
      description:
        "Ongoing health monitoring and progress assessment for complete recovery.",
      duration: "6-12 weeks",
    },
  ];

  const benefits = [
    "Reduced risk of complications",
    "Faster recovery time",
    "Professional wound care",
    "Pain management expertise",
    "Family education and support",
    "24/7 monitoring available",
    "Medication management",
    "Physical therapy guidance",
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
          icon={<Users className="w-4 h-4" />}
          badge="Post Operative Care"
          title="Post Operative"
          subtitle="Care Services"
          description="Comprehensive post-operative care services ensuring proper recovery, wound management, and rehabilitation support after surgical procedures with professional nursing care."
          highlightedWords={["recovery", "wound management", "rehabilitation"]}
        />

        {/* Features Section */}
        <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
          <div className="container px-4 mx-auto">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-black text-slate-900 sm:text-4xl">
                Our Post Operative Care Features
              </h2>
              <p className="max-w-3xl mx-auto text-lg font-medium text-slate-600">
                Professional care designed to ensure smooth recovery and optimal healing after surgery
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="p-8 text-center transition-all duration-300 transform bg-white border shadow-xl group rounded-3xl hover:shadow-2xl hover:-translate-y-2 border-slate-200/50"
                >
                  <div
                    className={`bg-gradient-to-br ${feature.color} w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl`}
                  >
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

        {/* Care Process Section */}
        <section className="py-16 bg-white">
          <div className="container px-4 mx-auto">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-black text-slate-900 sm:text-4xl">
                Our Care Process
              </h2>
              <p className="max-w-3xl mx-auto text-lg font-medium text-slate-600">
                A structured approach to post-operative care ensuring complete recovery
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {careSteps.map((step, index) => (
                <div key={index} className="text-center group">
                  <div className="bg-[#525fe1] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <span className="text-2xl font-bold text-white">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="mb-4 text-xl font-black text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mb-4 font-medium leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                  <div className="inline-block px-4 py-2 text-sm font-bold text-[#525fe1] bg-[#525fe1]/10 rounded-full">
                    {step.duration}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-gradient-to-br from-orange-50 to-red-50">
          <div className="container px-4 mx-auto">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <h2 className="mb-6 text-3xl font-black text-slate-900 sm:text-4xl">
                  Benefits of Our Post Operative Care
                </h2>
                <p className="mb-8 text-lg font-medium leading-relaxed text-slate-600">
                  Our specialized post-operative care services provide numerous benefits for patients and their families, ensuring a smooth and complete recovery process.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-6 h-6 text-[#ee7f1a] flex-shrink-0" />
                      <span className="font-medium text-slate-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="p-8 bg-white border shadow-2xl rounded-3xl border-slate-200/50">
                  <div className="text-center">
                    <div className="text-4xl font-black text-[#ee7f1a] mb-3">
                      95%
                    </div>
                    <div className="text-lg font-bold text-slate-900 mb-2">
                      Recovery Success Rate
                    </div>
                    <div className="text-sm font-medium text-slate-600">
                      Patients achieve full recovery with our care
                    </div>
                    <div className="flex justify-center mt-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 text-yellow-400 fill-current"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

                {/* FAQ Section */}
        <ServiceFAQ
          serviceId="post-operative-care"
          serviceName="Post Operative Care"
        />

        {/* CTA Section */}
        <ServiceCTA 
          title="Need Post Operative Care?"
          description="Get professional post-operative care services for complete recovery. Our expert team is ready to help."
          showBookNow={true}
          className="py-16 bg-gradient-to-r from-[#ee7f1a] via-[#525fe1] to-[#1ba3e5]"
        />

        <Footer />
      </main>
    </>
  );
};

export default PostOperativeCarePage;
