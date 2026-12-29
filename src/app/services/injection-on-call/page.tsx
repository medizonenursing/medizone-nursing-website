import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ServicesSidebar from "@/components/ServicesSidebar";
import ServiceCTA from "@/components/ServiceCTA";
import ServiceFAQ from "@/components/ServiceFAQ";
import {
  CheckCircle,
  Users,
  Heart,
  Shield,
  AlertTriangle,
  Phone,
  MapPin,
  Mail,
  Clock,
  Award,
  Star,
  ArrowRight,
  Stethoscope,
  Activity,
  Baby,
  UserCheck,
  Syringe,
  Package,
  Eye,
  Brain,
  MessageSquare,
  Home,
  Car,
  Zap,
  Target,
  Smile,
  Moon,
  AlertCircle,
  Timer,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Injection on Call Services - Medizone Nursing Services",
  description:
    "Convenient injection services where trained professionals administer injections at your preferred time and location. Safe and effective delivery for all ages.",
  keywords: [
    "injection on call",
    "home injection services",
    "professional injection",
    "convenient healthcare",
    "safe injection delivery",
    "trained professionals",
    "medizone nursing services",
    "Uttar Pradesh healthcare",
  ],
  openGraph: {
    title: "Injection on Call Services - Medizone Nursing Services",
    description:
      "Convenient injection services where trained professionals administer injections at your preferred time and location. Safe and effective delivery for all ages.",
    url: "https://medizonenursingservices.com/pages/injection",
  },
};

const benefits = [
  "Improved adherence to medication schedules",
  "Post-injection monitoring and care",
  "Ideal for elderly or immobilized individuals",
  "Convenient timing and location",
  "Safe administration by professionals",
  "Professional care and attention",
  "24/7 availability",
  "Home service convenience",
];

const coreValues = [
  {
    icon: <Shield className="w-12 h-12" />,
    title: "Safety First",
    description:
      "We prioritize safety in all injection procedures, ensuring proper technique and sterile conditions for every administration.",
    color: "bg-blue-500",
  },
  {
    icon: <Timer className="w-12 h-12" />,
    title: "Convenience",
    description:
      "We provide injection services at your preferred time and location, making healthcare accessible and convenient.",
    color: "bg-[#ee7f1a]",
  },
  {
    icon: <Eye className="w-12 h-12" />,
    title: "Professional Monitoring",
    description:
      "We provide post-injection monitoring and care, ensuring patient safety and proper response to treatment.",
    color: "bg-emerald-500",
  },
  {
    icon: <Award className="w-12 h-12" />,
    title: "Expert Care",
    description:
      "Our trained professionals maintain the highest standards of care and continuously improve their skills.",
    color: "bg-purple-500",
  },
];

const services = [
  "Patient Care At Home",
  "Male/Female Nurses",
  "Male/Female Nursing Attendants",
  "Elder/Old & Senior Citizens Caretaker Services",
  "Physiotherapy Services",
  "Ayahs for Baby/Elder Care",
  "Baby Care/New Born Baby Care",
  "Tracheostomy Care Nurses",
  "Injection on Call",
  "Medical Equipments on Rent/Sale",
];

export default function InjectionOnCallPage() {
  return (
    <>
      <main className="min-h-screen bg-white">
        <Header />

        <PageHero
          icon={<Syringe className="w-4 h-4" />}
          badge="Healthcare Services"
          title="Injection on"
          subtitle="Call"
          description="Convenient injection services where trained professionals administer injections at your preferred time and location with safe and effective delivery."
          highlightedWords={[
            "convenient",
            "injection",
            "services",
            "trained",
            "professionals",
            "safe",
            "effective",
          ]}
        />

        {/* Main Content Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Left Column - Main Content */}
              <div className="lg:col-span-2 space-y-12">
                {/* Overview */}
                <div>
                  <h2 className="text-3xl font-black text-slate-900 mb-6">
                    Convenient Injection Services
                  </h2>
                  <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
                    <p>
                      Injection on call is a convenient healthcare service where
                      trained professionals, such as nurses or paramedics,
                      administer injections at a time and place convenient for
                      individuals, ensuring safe and effective delivery.
                    </p>
                    <p>
                      Our injection on call services are designed to provide
                      accessible healthcare for individuals who may have
                      difficulty visiting medical facilities. We offer
                      professional injection administration with proper
                      monitoring and care.
                    </p>
                    <p>
                      This service is particularly beneficial for elderly
                      individuals, those with mobility issues, or anyone who
                      prefers the convenience of receiving injections at home.
                      Our trained professionals ensure safe administration and
                      proper post-injection care.
                    </p>
                  </div>
                </div>

                {/* Medical Image */}
                <div className="relative overflow-hidden rounded-3xl shadow-2xl group">
                  <img
                    src="https://images.pexels.com/photos/3845128/pexels-photo-3845128.jpeg?auto=compress&w=900&q=80"
                    alt="Professional injection service"
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-white/50">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-[#1ba3e5] rounded-full flex items-center justify-center shadow-lg">
                          <Syringe className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">
                            Professional Care
                          </p>
                          <p className="text-sm text-slate-600">
                            Safe and convenient injection services
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Benefits */}
                <div className="bg-gradient-to-br from-slate-50 to-emerald-50/30 rounded-3xl p-8 shadow-xl border border-slate-200/50">
                  <h3 className="text-2xl font-black text-slate-900 mb-6">
                    Benefits of Injection on Call Services
                  </h3>
                  <div className="space-y-4">
                    {benefits.map((item, idx) => (
                      <div key={idx} className="flex items-start space-x-4">
                        <CheckCircle className="w-6 h-6 text-emerald-500 mt-1 flex-shrink-0" />
                        <span className="text-slate-700 font-medium">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Core Values */}
                <div>
                  <h2 className="text-3xl font-black text-slate-900 mb-8 text-center">
                    Our Core Values
                  </h2>
                  <p className="text-lg text-slate-600 text-center mb-12 max-w-3xl mx-auto">
                    Our injection on call services are guided by core values
                    that ensure the highest quality of care and patient safety.
                  </p>
                  <div className="grid md:grid-cols-2 gap-8">
                    {coreValues.map((value, idx) => (
                      <div
                        key={idx}
                        className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-2 border border-slate-200/50 group"
                      >
                        <div
                          className={`${value.color} w-20 h-20 rounded-3xl flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 transition-transform duration-300`}
                        >
                          <div className="text-white">{value.icon}</div>
                        </div>
                        <h3 className="text-xl font-black text-slate-900 mb-4">
                          {value.title}
                        </h3>
                        <p className="text-slate-600 font-medium leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Sidebar */}
              <div className="space-y-8">
                <ServicesSidebar currentServiceId="injection-on-call" />

                {/* Emergency Contact */}
                <div className="bg-gradient-to-br from-[#1ba3e5] to-[#525fe1] rounded-3xl p-8 shadow-xl text-white">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Phone className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-black mb-2">Emergency Cases</h3>
                    <p className="text-white/90 font-medium">
                      Please feel welcome to contact our friendly reception
                      staff with any general or medical enquiry.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <a
                      href="tel:918739077780"
                      className="flex items-center justify-center space-x-3 bg-white text-[#1ba3e5] px-6 py-4 rounded-2xl font-bold hover:bg-slate-100 transition-colors"
                    >
                      <Phone className="w-5 h-5" />
                      <span>8739077780</span>
                    </a>
                    <a
                      href="mailto:info@medizonenursingservices.com"
                      className="flex items-center justify-center space-x-3 border-2 border-white/30 text-white px-6 py-4 rounded-2xl font-bold hover:bg-white/10 transition-colors"
                    >
                      <Mail className="w-5 h-5" />
                      <span>Email Us</span>
                    </a>
                  </div>
                </div>

                {/* Quick Info */}
                <div className="bg-gradient-to-br from-slate-50 to-emerald-50/30 rounded-3xl p-8 shadow-xl border border-slate-200/50">
                  <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center space-x-3">
                    <Award className="w-6 h-6 text-[#ee7f1a]" />
                    <span>Why Choose Us</span>
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Star className="w-5 h-5 text-yellow-500 fill-current" />
                      <span className="text-slate-700 font-medium">
                        Certified Professionals
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-[#1ba3e5]" />
                      <span className="text-slate-700 font-medium">
                        24/7 Availability
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Home className="w-5 h-5 text-emerald-500" />
                      <span className="text-slate-700 font-medium">
                        Home Service
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Shield className="w-5 h-5 text-purple-500" />
                      <span className="text-slate-700 font-medium">
                        Quality Assured
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

                {/* FAQ Section */}
        <ServiceFAQ
          serviceId="injection-on-call"
          serviceName="Injection/IV Infusion & On-Call Services"
        />

        {/* CTA Section */}
        <ServiceCTA 
          title="Ready to Get Started?"
          description="Contact us today to discuss your healthcare needs and get a
                personalized care plan."
        />

        <Footer />
      </main>
    </>
  );
}
