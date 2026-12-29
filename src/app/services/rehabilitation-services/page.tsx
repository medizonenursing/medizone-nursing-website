import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import {
  Activity,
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
  Target,
} from "lucide-react";
import Link from "next/link";
import ServiceCTA from "@/components/ServiceCTA";
import ServiceFAQ from "@/components/ServiceFAQ";

export const metadata: Metadata = {
  title:
    "Rehabilitation Services - Medizone Nursing | Physical & Occupational Therapy",
  description:
    "Comprehensive rehabilitation services including physical therapy, occupational therapy, and speech therapy to help patients regain independence and improve quality of life.",
  keywords: [
    "rehabilitation services",
    "physical therapy",
    "occupational therapy",
    "speech therapy",
    "mobility training",
    "recovery therapy",
    "home rehabilitation",
    "therapeutic services",
  ],
  openGraph: {
    title: "Rehabilitation Services - Medizone Nursing",
    description:
      "Professional rehabilitation services for complete recovery and independence with expert therapy support.",
    url: "https://medizonenursingservices.com/services/rehabilitation-services",
  },
};

const RehabilitationServicesPage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: "Medizone Nursing Services - Rehabilitation Services",
    description:
      "Comprehensive rehabilitation services including physical therapy, occupational therapy, and speech therapy to help patients regain independence.",
    url: "https://medizonenursingservices.com/services/rehabilitation-services",
    serviceType: "Rehabilitation Services",
    areaServed: "Uttar Pradesh",
  };

  const therapyTypes = [
    {
      icon: <Activity className="w-8 h-8" />,
      title: "Physical Therapy",
      description:
        "Restore movement, strength, and function through targeted exercises and manual therapy techniques.",
      color: "from-blue-500 to-cyan-500",
      features: [
        "Mobility training",
        "Strength building",
        "Pain management",
        "Balance improvement",
      ],
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Occupational Therapy",
      description:
        "Help patients regain independence in daily activities and improve quality of life.",
      color: "from-green-500 to-emerald-500",
      features: [
        "Daily living skills",
        "Adaptive techniques",
        "Equipment training",
        "Work rehabilitation",
      ],
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Speech Therapy",
      description:
        "Improve communication, swallowing, and cognitive function through specialized therapy.",
      color: "from-purple-500 to-violet-500",
      features: [
        "Speech improvement",
        "Swallowing therapy",
        "Cognitive training",
        "Voice therapy",
      ],
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Mobility Training",
      description:
        "Specialized training to improve walking, balance, and overall mobility skills.",
      color: "from-orange-500 to-red-500",
      features: [
        "Gait training",
        "Balance exercises",
        "Fall prevention",
        "Walking aids training",
      ],
    },
  ];

  const conditions = [
    "Stroke recovery",
    "Spinal cord injuries",
    "Traumatic brain injuries",
    "Orthopedic surgeries",
    "Neurological conditions",
    "Cardiac rehabilitation",
    "Pulmonary conditions",
    "Chronic pain management",
  ];

  const benefits = [
    "Improved mobility and independence",
    "Reduced pain and discomfort",
    "Enhanced quality of life",
    "Faster recovery times",
    "Personalized treatment plans",
    "Home-based therapy",
    "Family involvement",
    "Professional guidance",
  ];

  const processSteps = [
    {
      step: "01",
      title: "Initial Assessment",
      description:
        "Comprehensive evaluation of patient's condition, goals, and rehabilitation needs.",
      duration: "1-2 hours",
    },
    {
      step: "02",
      title: "Treatment Planning",
      description:
        "Development of personalized rehabilitation plan with specific goals and timeline.",
      duration: "1 week",
    },
    {
      step: "03",
      title: "Therapy Sessions",
      description:
        "Regular therapy sessions with progress monitoring and plan adjustments.",
      duration: "Ongoing",
    },
    {
      step: "04",
      title: "Progress Evaluation",
      description:
        "Regular assessments to track progress and modify treatment as needed.",
      duration: "Monthly",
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
          icon={<Activity className="w-4 h-4" />}
          badge="Rehabilitation Services"
          title="Rehabilitation"
          subtitle="Services"
          description="Comprehensive rehabilitation services including physical therapy, occupational therapy, and speech therapy to help patients regain independence and improve quality of life."
          highlightedWords={[
            "physical therapy",
            "occupational therapy",
            "speech therapy",
          ]}
        />

        {/* Therapy Types Section */}
        <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
          <div className="container px-4 mx-auto">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-black text-slate-900 sm:text-4xl">
                Our Therapy Services
              </h2>
              <p className="max-w-3xl mx-auto text-lg font-medium text-slate-600">
                Comprehensive rehabilitation services tailored to meet
                individual needs and recovery goals
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {therapyTypes.map((therapy, index) => (
                <div
                  key={index}
                  className="p-8 transition-all duration-300 transform bg-white border shadow-xl group rounded-3xl hover:shadow-2xl hover:-translate-y-2 border-slate-200/50"
                >
                  <div
                    className={`bg-gradient-to-br ${therapy.color} w-20 h-20 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl`}
                  >
                    <div className="text-white">{therapy.icon}</div>
                  </div>
                  <h3 className="mb-4 text-2xl font-black text-slate-900">
                    {therapy.title}
                  </h3>
                  <p className="mb-6 text-lg font-medium leading-relaxed text-slate-600">
                    {therapy.description}
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {therapy.features.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="flex items-center space-x-2"
                      >
                        <CheckCircle className="w-4 h-4 text-[#ee7f1a] flex-shrink-0" />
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

        {/* Conditions We Treat */}
        <section className="py-16 bg-white">
          <div className="container px-4 mx-auto">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-black text-slate-900 sm:text-4xl">
                Conditions We Treat
              </h2>
              <p className="max-w-3xl mx-auto text-lg font-medium text-slate-600">
                Our rehabilitation services help patients recover from various
                conditions and injuries
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {conditions.map((condition, index) => (
                <div
                  key={index}
                  className="p-6 text-center transition-all duration-300 transform bg-gradient-to-br from-slate-50 to-blue-50 border shadow-lg group rounded-2xl hover:shadow-xl hover:-translate-y-1 border-slate-200/50"
                >
                  <div className="text-2xl font-bold text-[#525fe1] mb-2">
                    {condition}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-16 bg-gradient-to-br from-orange-50 to-red-50">
          <div className="container px-4 mx-auto">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-black text-slate-900 sm:text-4xl">
                Our Rehabilitation Process
              </h2>
              <p className="max-w-3xl mx-auto text-lg font-medium text-slate-600">
                A structured approach to rehabilitation ensuring optimal
                recovery outcomes
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step, index) => (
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
                  Benefits of Our Rehabilitation Services
                </h2>
                <p className="mb-8 text-lg font-medium leading-relaxed text-slate-600">
                  Our comprehensive rehabilitation services provide numerous
                  benefits for patients and their families, ensuring optimal
                  recovery and improved quality of life.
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
                    <div className="text-4xl font-black text-[#525fe1] mb-3">
                      90%
                    </div>
                    <div className="text-lg font-bold text-slate-900 mb-2">
                      Patient Satisfaction
                    </div>
                    <div className="text-sm font-medium text-slate-600">
                      Patients achieve their rehabilitation goals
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
          serviceId="rehabilitation-services"
          serviceName="Rehabilitation Services"
        />

        {/* CTA Section */}
        <ServiceCTA 
          title="Start Your Recovery Journey"
          description="Get professional rehabilitation services to regain independence
              and improve your quality of life."
          showBookNow={true}
          className="py-16 bg-gradient-to-r from-[#ee7f1a] via-[#525fe1] to-[#1ba3e5]"
        />

        <Footer />
      </main>
    </>
  );
};

export default RehabilitationServicesPage;
