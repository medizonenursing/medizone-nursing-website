import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ServiceCTA from "@/components/ServiceCTA";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  TestTube,
  Users,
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
  FileText,
  Microscope,
  Activity,
  Droplets,
  Home,
} from "lucide-react";

export const metadata: Metadata = {
  title:
    "Lab Tests - Medizone Nursing Services | Home Sample Collection & Diagnostic Services",
  description:
    "Get lab tests done at home with Medizone Nursing Services. We offer comprehensive diagnostic services, home sample collection, and accurate test results across India.",
  keywords: [
    "lab tests at home",
    "home sample collection",
    "diagnostic services",
    "blood tests",
    "medical tests",
    "pathology services",
    "health checkup",
    "medical diagnostics",
  ],
  openGraph: {
    title: "Lab Tests - Medizone Nursing Services",
    description:
      "Get lab tests done at home. Comprehensive diagnostic services with home sample collection across Uttar Pradesh.",
    url: "https://medizonenursingservices.com/lab-tests",
  },
};

const LabTestsPage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Lab Tests - Medizone Nursing Services",
    description: "Home diagnostic services",
    url: "https://medizonenursingservices.com/lab-tests",
    mainEntity: {
      "@type": "MedicalBusiness",
      name: "Medizone Nursing Services",
      description: "Home diagnostic services",
    },
  };

  const testCategories = [
    {
      icon: <Activity className="w-10 h-10" />,
      title: "Blood Tests",
      description:
        "Comprehensive blood analysis including CBC, lipid profile, diabetes screening, and more.",
      tests: [
        "Complete Blood Count",
        "Lipid Profile",
        "Blood Sugar",
        "Liver Function",
        "Kidney Function",
      ],
      color: "from-red-500 to-pink-500",
    },
    {
      icon: <Droplets className="w-10 h-10" />,
      title: "Urine Tests",
      description:
        "Urine analysis for kidney function, diabetes, and urinary tract infections.",
      tests: [
        "Urine Routine",
        "Microalbuminuria",
        "24-Hour Protein",
        "Urine Culture",
      ],
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Heart className="w-10 h-10" />,
      title: "Cardiac Tests",
      description:
        "Heart health screening and monitoring tests for cardiovascular health.",
      tests: ["ECG", "Echocardiogram", "Troponin", "CPK-MB", "BNP"],
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: <Microscope className="w-10 h-10" />,
      title: "Microbiology Tests",
      description:
        "Bacterial and viral infection detection through various diagnostic methods.",
      tests: ["Blood Culture", "Sputum Culture", "Stool Culture", "Wound Swab"],
      color: "from-purple-500 to-violet-500",
    },
  ];

  const healthPackages = [
    {
      name: "Basic Health Checkup",
      tests: [
        "Complete Blood Count",
        "Blood Sugar (Fasting)",
        "Lipid Profile",
        "Liver Function Test",
        "Kidney Function Test",
        "Urine Routine",
        "ECG",
      ],
      color: "from-emerald-500 to-teal-500",
      popular: false,
    },
    {
      name: "Comprehensive Health Checkup",
      tests: [
        "Complete Blood Count",
        "Blood Sugar (Fasting & PP)",
        "HbA1c",
        "Lipid Profile",
        "Liver Function Test",
        "Kidney Function Test",
        "Thyroid Profile",
        "Vitamin D",
        "Vitamin B12",
        "ECG",
        "Chest X-Ray",
        "Urine Routine",
      ],
      color: "from-blue-500 to-cyan-500",
      popular: true,
    },
    {
      name: "Senior Citizen Health Checkup",
      tests: [
        "Complete Blood Count",
        "Blood Sugar (Fasting & PP)",
        "HbA1c",
        "Lipid Profile",
        "Liver Function Test",
        "Kidney Function Test",
        "Thyroid Profile",
        "Vitamin D",
        "Vitamin B12",
        "PSA (for men)",
        "ECG",
        "Echocardiogram",
        "Chest X-Ray",
        "Bone Density Test",
        "Urine Routine",
      ],
      color: "from-purple-500 to-violet-500",
      popular: false,
    },
  ];

  const benefits = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Accurate Results",
      description:
        "State-of-the-art equipment and certified laboratories ensure precise and reliable test results.",
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Quick Turnaround",
      description:
        "Get your test results within 24-48 hours for most tests, with urgent tests available.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Home className="w-8 h-8" />,
      title: "Home Collection",
      description:
        "Professional phlebotomists collect samples from your home at your preferred time.",
      color: "from-purple-500 to-violet-500",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Expert Consultation",
      description:
        "Free consultation with our healthcare experts to understand your test results.",
      color: "from-orange-500 to-red-500",
    },
  ];

  const process = [
    {
      step: "1",
      title: "Book Appointment",
      description:
        "Call us or book online to schedule your lab test appointment.",
      icon: <Calendar className="w-6 h-6" />,
    },
    {
      step: "2",
      title: "Sample Collection",
      description:
        "Our trained phlebotomist visits your home at the scheduled time.",
      icon: <TestTube className="w-6 h-6" />,
    },
    {
      step: "3",
      title: "Lab Processing",
      description: "Samples are processed in our NABL accredited laboratories.",
      icon: <Microscope className="w-6 h-6" />,
    },
    {
      step: "4",
      title: "Results Delivery",
      description:
        "Get your results via email/SMS/Whatapps  within  24-48 hours. ",
      icon: <FileText className="w-6 h-6" />,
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
          icon={<TestTube className="w-4 h-4" />}
          badge="Diagnostic Services"
          title="Lab"
          subtitle="Tests"
          description="Get comprehensive lab tests done at home with Medizone Nursing Services. We offer accurate diagnostic services with professional sample collection and quick results across Uttar Pradesh."
          highlightedWords={[
            "comprehensive",
            "accurate",
            "professional",
            "quick",
          ]}
        />

        {/* Main Content */}
        <section className="relative py-24 overflow-hidden bg-white">
          <div className="container relative z-10 px-4 mx-auto">
            {/* Test Categories */}
            <div className="mb-20">
              <div className="mb-12 text-center">
                <h2 className="mb-4 text-4xl font-black text-slate-900">
                  Our Test Categories
                </h2>
                <p className="text-xl font-medium text-slate-600">
                  Comprehensive diagnostic services for all your health needs
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                {testCategories.map((category, index) => (
                  <div
                    key={index}
                    className="p-8 transition-all duration-300 transform bg-white border shadow-xl group rounded-3xl hover:shadow-3xl hover:-translate-y-2 border-slate-200/50"
                  >
                    <div
                      className={`bg-gradient-to-br ${category.color} w-20 h-20 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl`}
                    >
                      <div className="text-white">{category.icon}</div>
                    </div>
                    <h3 className="mb-4 text-2xl font-black text-slate-900">
                      {category.title}
                    </h3>
                    <p className="mb-6 font-medium leading-relaxed text-slate-600 ">
                      {category.description}
                    </p>
                    <div className="mb-6 space-y-3">
                      <h4 className="mb-3 font-bold text-slate-900">
                        Available Tests:
                      </h4>
                      <ul className="space-y-2">
                        {category.tests.map((test, idx) => (
                          <li key={idx} className="flex items-center space-x-3">
                            <CheckCircle className="flex-shrink-0 w-5 h-5 text-emerald-500" />
                            <span className="font-medium text-slate-600">
                              {test}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="p-4 mb-4 bg-slate-50 rounded-2xl">
                      <div className="text-center">
                        <span className="text-sm font-medium text-slate-600">
                          Professional Service
                        </span>
                        <div className="text-lg font-bold text-[#525fe1]">
                          Home Collection Available
                        </div>
                      </div>
                    </div>
                    <WhatsAppButton
                      testName={category.title}
                      testType="test category"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Health Packages */}
            <div className="mb-20">
              <div className="mb-12 text-center">
                <h2 className="mb-4 text-4xl font-black text-slate-900">
                  Health Checkup Packages
                </h2>
                <p className="text-xl font-medium text-slate-600">
                  Comprehensive health screening packages at affordable prices
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-3">
                {healthPackages.map((pkg, index) => (
                  <div
                    key={index}
                    className={`relative group bg-white rounded-3xl p-8 shadow-xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-2 border border-slate-200/50 ${
                      pkg.popular ? "ring-2 ring-[#525fe1]" : ""
                    }`}
                  >
                    {pkg.popular && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#525fe1] text-white px-6 py-2 rounded-full text-sm font-bold">
                        Most Popular
                      </div>
                    )}
                    <div
                      className={`bg-gradient-to-br ${pkg.color} w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl`}
                    >
                      <TestTube className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="mb-4 text-2xl font-black text-center text-slate-900">
                      {pkg.name}
                    </h3>
                    <div className="mb-6 text-center">
                      <div className="text-lg font-bold text-[#525fe1] mb-2">
                        Professional Service
                      </div>
                      <div className="text-sm text-slate-600">
                        Home Collection Available
                      </div>
                    </div>
                    <div className="mb-8 space-y-3">
                      <h4 className="mb-3 font-bold text-slate-900">
                        Includes:
                      </h4>
                      <ul className="space-y-2">
                        {pkg.tests.map((test, idx) => (
                          <li key={idx} className="flex items-center space-x-3">
                            <CheckCircle className="flex-shrink-0 w-4 h-4 text-emerald-500" />
                            <span className="text-sm font-medium text-slate-600">
                              {test}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <WhatsAppButton
                      testName={pkg.name}
                      testType="health package"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="mb-20">
              <div className="mb-12 text-center">
                <h2 className="mb-4 text-4xl font-black text-slate-900">
                  Why Choose Our Lab Services?
                </h2>
                <p className="text-xl font-medium text-slate-600">
                  Experience the best in diagnostic healthcare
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

            {/* Process */}
            <div className="mb-20">
              <div className="p-12 border shadow-xl bg-gradient-to-br from-slate-50 to-emerald-50/30 rounded-3xl border-slate-200/50">
                <div className="mb-12 text-center">
                  <h2 className="mb-4 text-4xl font-black text-slate-900">
                    How It Works
                  </h2>
                  <p className="text-xl font-medium text-slate-600">
                    Simple steps to get your lab tests done at home
                  </p>
                </div>

                <div className="grid gap-8 md:grid-cols-4">
                  {process.map((step, index) => (
                    <div key={index} className="text-center group">
                      <div className="bg-[#525fe1] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                        <div className="text-white">{step.icon}</div>
                      </div>
                      <div className="p-6 bg-white shadow-lg rounded-2xl">
                        <div className="bg-[#ee7f1a] w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-sm">
                          {step.step}
                        </div>
                        <h4 className="mb-2 font-black text-slate-900">
                          {step.title}
                        </h4>
                        <p className="text-sm font-medium text-slate-600">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <ServiceCTA
          title="Ready to Book Your Lab Test?"
          description="Get accurate diagnostic results from the comfort of your home. Book your lab test today!"
          className="py-20 bg-gradient-to-r from-[#ee7f1a] via-[#525fe1] to-[#1ba3e5] relative overflow-hidden"
        />

        <Footer />
      </main>
    </>
  );
};

export default LabTestsPage;
