import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ServiceCTA from "@/components/ServiceCTA";
import ServiceFAQ from "@/components/ServiceFAQ";
import {
  Monitor,
  Users,
  Clock,
  Heart,
  CheckCircle,
  Award,
  Phone,
  Calendar,
  ArrowRight,
  Stethoscope,
  Shield,
  Zap,
  Home,
  Star,
  Activity,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ICU Setup at Home - Medizone Nursing | Critical Care Services",
  description:
    "Professional ICU setup services at home providing intensive care unit level monitoring and support for patients requiring critical care with advanced medical equipment.",
  keywords: [
    "ICU setup at home",
    "critical care at home",
    "intensive care unit",
    "ventilator support",
    "home ICU",
    "critical care nursing",
    "advanced monitoring",
    "emergency care",
  ],
  openGraph: {
    title: "ICU Setup at Home - Medizone Nursing",
    description:
      "Professional ICU setup services at home providing intensive care unit level monitoring and support for critical care patients.",
    url: "https://medizonenursingservices.com/services/icu-setup-at-home",
  },
};

const ICUSetupAtHomePage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: "Medizone Nursing Services - ICU Setup at Home",
    description:
      "Professional ICU setup services at home providing intensive care unit level monitoring and support for patients requiring critical care.",
    url: "https://medizonenursingservices.com/services/icu-setup-at-home",
    serviceType: "ICU Setup at Home",
    areaServed: "Uttar Pradesh",
  };

  const features = [
    {
      icon: <Monitor className="w-8 h-8" />,
      title: "Advanced Monitoring",
      description:
        "24/7 continuous monitoring of vital signs with state-of-the-art equipment and real-time alerts.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: "Ventilator Support",
      description:
        "Professional ventilator management and respiratory support for patients with breathing difficulties.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "24/7 Nursing Care",
      description:
        "Round-the-clock specialized nursing care with experienced critical care professionals.",
      color: "from-purple-500 to-violet-500",
    },
    {
      icon: <AlertCircle className="w-8 h-8" />,
      title: "Emergency Equipment",
      description:
        "Complete emergency response equipment including defibrillators, oxygen, and life support systems.",
      color: "from-red-500 to-pink-500",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Family Training",
      description:
        "Comprehensive training for family members on equipment operation and emergency procedures.",
      color: "from-orange-500 to-yellow-500",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Critical Care",
      description:
        "Specialized critical care protocols and procedures for patients with life-threatening conditions.",
      color: "from-indigo-500 to-blue-500",
    },
  ];

  const equipment = [
    "Ventilators & Respiratory Support",
    "Cardiac Monitors",
    "Infusion Pumps",
    "Oxygen Concentrators",
    "Defibrillators",
    "Suction Machines",
    "Pulse Oximeters",
    "Blood Pressure Monitors",
    "ECG Machines",
    "Emergency Medications",
  ];

  const benefits = [
    "Hospital-level care at home",
    "Reduced hospital costs",
    "Family comfort and convenience",
    "Personalized care plans",
    "24/7 professional monitoring",
    "Emergency response capability",
    "Reduced infection risk",
    "Faster recovery in familiar environment",
  ];

  const setupProcess = [
    {
      step: "01",
      title: "Assessment & Planning",
      description:
        "Comprehensive evaluation of patient's condition and home environment for ICU setup.",
      duration: "2-4 hours",
    },
    {
      step: "02",
      title: "Equipment Installation",
      description:
        "Professional installation and setup of all necessary medical equipment and monitoring systems.",
      duration: "4-6 hours",
    },
    {
      step: "03",
      title: "Staff Deployment",
      description:
        "Assignment of specialized nursing staff and training on specific patient needs.",
      duration: "1-2 hours",
    },
    {
      step: "04",
      title: "Family Training",
      description:
        "Comprehensive training for family members on equipment operation and emergency procedures.",
      duration: "2-3 hours",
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
          icon={<Monitor className="w-4 h-4" />}
          badge="ICU Setup at Home"
          title="ICU Setup"
          subtitle="at Home"
          description="Professional ICU setup services at home providing intensive care unit level monitoring and support for patients requiring critical care with advanced medical equipment."
          highlightedWords={[
            "intensive care",
            "advanced monitoring",
            "critical care",
          ]}
        />

        {/* Features Section */}
        <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
          <div className="container px-4 mx-auto">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-black text-slate-900 sm:text-4xl">
                Our ICU Setup Features
              </h2>
              <p className="max-w-3xl mx-auto text-lg font-medium text-slate-600">
                Hospital-level critical care services delivered in the comfort
                of your home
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

        {/* Equipment Section */}
        <section className="py-16 bg-white">
          <div className="container px-4 mx-auto">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-black text-slate-900 sm:text-4xl">
                Advanced Medical Equipment
              </h2>
              <p className="max-w-3xl mx-auto text-lg font-medium text-slate-600">
                State-of-the-art medical equipment for comprehensive critical
                care at home
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {equipment.map((item, index) => (
                <div
                  key={index}
                  className="p-6 text-center transition-all duration-300 transform bg-gradient-to-br from-slate-50 to-blue-50 border shadow-lg group rounded-2xl hover:shadow-xl hover:-translate-y-1 border-slate-200/50"
                >
                  <div className="text-lg font-bold text-[#525fe1] mb-2">
                    {item}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Setup Process Section */}
        <section className="py-16 bg-gradient-to-br from-orange-50 to-red-50">
          <div className="container px-4 mx-auto">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-black text-slate-900 sm:text-4xl">
                Our Setup Process
              </h2>
              <p className="max-w-3xl mx-auto text-lg font-medium text-slate-600">
                A systematic approach to setting up ICU-level care in your home
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {setupProcess.map((step, index) => (
                <div key={index} className="text-center group">
                  <div className="bg-[#ee7f1a] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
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
                  <div className="inline-block px-4 py-2 text-sm font-bold text-[#ee7f1a] bg-white rounded-full shadow-lg">
                    {step.duration}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-white">
          <div className="container px-4 mx-auto">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <h2 className="mb-6 text-3xl font-black text-slate-900 sm:text-4xl">
                  Benefits of ICU Setup at Home
                </h2>
                <p className="mb-8 text-lg font-medium leading-relaxed text-slate-600">
                  Our home ICU setup provides numerous advantages for patients
                  and families, combining medical excellence with comfort and
                  convenience.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-6 h-6 text-[#525fe1] flex-shrink-0" />
                      <span className="font-medium text-slate-700">
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="p-8 bg-white border shadow-2xl rounded-3xl border-slate-200/50">
                  <div className="text-center">
                    <div className="text-4xl font-black text-[#ee7f1a] mb-3">
                      24/7
                    </div>
                    <div className="text-lg font-bold text-slate-900 mb-2">
                      Continuous Care
                    </div>
                    <div className="text-sm font-medium text-slate-600">
                      Round-the-clock monitoring and support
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
          serviceId="icu-setup-at-home"
          serviceName="ICU Setup at Home"
        />

        {/* CTA Section */}
        <ServiceCTA
          title="Need ICU Setup at Home?"
          description="Get professional ICU setup services for critical care patients. Our expert team is ready to provide hospital-level care at home."
          showBookNow={true}
          className="py-16 bg-gradient-to-r from-[#ee7f1a] via-[#525fe1] to-[#1ba3e5]"
        />

        <Footer />
      </main>
    </>
  );
};

export default ICUSetupAtHomePage;
