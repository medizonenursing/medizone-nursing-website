import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ServiceCTA from "@/components/ServiceCTA";
import ServiceFAQ from "@/components/ServiceFAQ";
import {
  Stethoscope,
  Users,
  Clock,
  Heart,
  CheckCircle,
  Award,
  Phone,
  Calendar,
  ArrowRight,
  Shield,
  Zap,
  Home,
  Star,
  Activity,
  UserCheck,
  Microscope,
  Pill,
} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Doctor Consultation Services - Medizone Nursing | Home Medical Consultations",
  description:
    "Professional doctor consultation services at home providing expert medical advice, diagnosis, and treatment plans for various health conditions with experienced physicians.",
  keywords: [
    "doctor consultation",
    "home doctor visit",
    "medical consultation",
    "physician consultation",
    "home healthcare doctor",
    "medical advice",
    "health checkup",
    "doctor at home",
  ],
  openGraph: {
    title: "Doctor Consultation Services - Medizone Nursing",
    description:
      "Professional doctor consultation services at home providing expert medical advice and treatment plans.",
    url: "https://medizonenursingservices.com/services/doctor-consultation",
  },
};

const DoctorConsultationPage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: "Medizone Nursing Services - Doctor Consultation",
    description:
      "Professional doctor consultation services at home providing expert medical advice, diagnosis, and treatment plans for various health conditions.",
    url: "https://medizonenursingservices.com/services/doctor-consultation",
    serviceType: "Doctor Consultation",
    areaServed: "Uttar Pradesh",
  };

  const services = [
    {
      icon: <Stethoscope className="w-8 h-8" />,
      title: "Expert Diagnosis",
      description:
        "Comprehensive medical examination and accurate diagnosis by experienced physicians.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: "Treatment Plans",
      description:
        "Personalized treatment plans tailored to individual health conditions and needs.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Health Monitoring",
      description:
        "Regular health monitoring and follow-up consultations for ongoing care.",
      color: "from-purple-500 to-violet-500",
    },
    {
      icon: <Pill className="w-8 h-8" />,
      title: "Prescription Management",
      description:
        "Proper prescription writing and medication management for effective treatment.",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Follow-up Care",
      description:
        "Continuous follow-up care and monitoring to ensure treatment effectiveness.",
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Medical Advice",
      description:
        "Expert medical advice and guidance for preventive healthcare and wellness.",
      color: "from-indigo-500 to-blue-500",
    },
  ];

  const specialties = [
    "General Medicine",
    "Cardiology",
    "Pediatrics",
    "Geriatrics",
    "Internal Medicine",
    "Emergency Medicine",
    "Chronic Disease Management",
    "Preventive Care",
  ];

  const benefits = [
    "Convenient home consultations",
    "Expert medical diagnosis",
    "Personalized treatment plans",
    "No waiting time",
    "Comfortable environment",
    "Family involvement",
    "Comprehensive health assessment",
    "Follow-up care",
  ];

  const consultationProcess = [
    {
      step: "01",
      title: "Appointment Booking",
      description:
        "Easy online or phone booking with flexible scheduling options.",
      duration: "5 minutes",
    },
    {
      step: "02",
      title: "Doctor Visit",
      description:
        "Qualified doctor visits your home for comprehensive examination.",
      duration: "30-60 minutes",
    },
    {
      step: "03",
      title: "Diagnosis & Treatment",
      description:
        "Thorough diagnosis and personalized treatment plan development.",
      duration: "15-30 minutes",
    },
    {
      step: "04",
      title: "Follow-up Care",
      description:
        "Regular follow-up visits and monitoring for treatment progress.",
      duration: "As needed",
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
          icon={<Stethoscope className="w-4 h-4" />}
          badge="Doctor Consultation"
          title="Doctor"
          subtitle="Consultation"
          description="Professional doctor consultation services at home providing expert medical advice, diagnosis, and treatment plans for various health conditions with experienced physicians."
          highlightedWords={[
            "expert medical advice",
            "diagnosis",
            "treatment plans",
          ]}
        />

        {/* Services Section */}
        <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
          <div className="container px-4 mx-auto">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-black text-slate-900 sm:text-4xl">
                Our Consultation Services
              </h2>
              <p className="max-w-3xl mx-auto text-lg font-medium text-slate-600">
                Comprehensive medical consultation services delivered in the
                comfort of your home
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="p-8 text-center transition-all duration-300 transform bg-white border shadow-xl group rounded-3xl hover:shadow-2xl hover:-translate-y-2 border-slate-200/50"
                >
                  <div
                    className={`bg-gradient-to-br ${service.color} w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl`}
                  >
                    <div className="text-white">{service.icon}</div>
                  </div>
                  <h3 className="mb-4 text-xl font-black text-slate-900">
                    {service.title}
                  </h3>
                  <p className="font-medium leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Specialties Section */}
        <section className="py-16 bg-white">
          <div className="container px-4 mx-auto">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-black text-slate-900 sm:text-4xl">
                Medical Specialties
              </h2>
              <p className="max-w-3xl mx-auto text-lg font-medium text-slate-600">
                Our team of qualified doctors covers various medical specialties
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {specialties.map((specialty, index) => (
                <div
                  key={index}
                  className="p-6 text-center transition-all duration-300 transform bg-gradient-to-br from-slate-50 to-blue-50 border shadow-lg group rounded-2xl hover:shadow-xl hover:-translate-y-1 border-slate-200/50"
                >
                  <div className="text-lg font-bold text-[#525fe1] mb-2">
                    {specialty}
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
                Consultation Process
              </h2>
              <p className="max-w-3xl mx-auto text-lg font-medium text-slate-600">
                Simple and convenient process for home doctor consultations
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {consultationProcess.map((step, index) => (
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
                  Benefits of Home Doctor Consultation
                </h2>
                <p className="mb-8 text-lg font-medium leading-relaxed text-slate-600">
                  Our home doctor consultation services provide numerous
                  advantages for patients and families, ensuring convenient and
                  comprehensive medical care.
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
                      100+
                    </div>
                    <div className="text-lg font-bold text-slate-900 mb-2">
                      Qualified Doctors
                    </div>
                    <div className="text-sm font-medium text-slate-600">
                      Experienced physicians available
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
          serviceId="doctor-consultation"
          serviceName="Doctor Consultation"
        />

        {/* CTA Section */}
        <ServiceCTA
          title="Need a Doctor Consultation?"
          description="Get professional medical consultation at home. Our qualified doctors are ready to provide expert care and treatment."
          showBookNow={true}
          className="py-16 bg-gradient-to-r from-[#ee7f1a] via-[#525fe1] to-[#1ba3e5]"
        />

        <Footer />
      </main>
    </>
  );
};

export default DoctorConsultationPage;
