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
} from "lucide-react";

export const metadata: Metadata = {
  title: "Physiotherapy Services - Medizone Nursing Services",
  description:
    "Professional physiotherapy services for rehabilitation, pain management, and mobility improvement. Expert care for injuries, surgeries, and chronic conditions.",
  keywords: [
    "physiotherapy services",
    "rehabilitation",
    "pain management",
    "mobility improvement",
    "sports injury",
    "post-operative care",
    "medizone nursing services",
    "Uttar Pradesh healthcare",
  ],
  openGraph: {
    title: "Physiotherapy Services - Medizone Nursing Services",
    description:
      "Professional physiotherapy services for rehabilitation, pain management, and mobility improvement. Expert care for injuries, surgeries, and chronic conditions.",
    url: "https://medizonenursingservices.com/pages/physiotherapy",
  },
};

const services = [
  "Pain management",
  "Sports injury rehabilitation",
  "Post-operative rehabilitation",
  "Neurological rehabilitation",
  "Musculoskeletal rehabilitation",
  "Pediatric physiotherapy",
  "Geriatric physiotherapy",
  "Vestibular rehabilitation",
  "Cardiopulmonary rehabilitation",
  "Oncology rehabilitation",
  "Women's health rehabilitation",
];

const benefits = [
  "Improved mobility and flexibility",
  "Pain reduction and management",
  "Enhanced strength and endurance",
  "Better balance and coordination",
  "Faster recovery from injuries",
  "Improved quality of life",
  "Personalized treatment plans",
  "Professional expertise and care",
];

const coreValues = [
  {
    icon: <Target className="w-12 h-12" />,
    title: "Patient-Centered Care",
    description:
      "We focus on individual patient needs, creating personalized treatment plans that address specific conditions and recovery goals.",
    color: "bg-blue-500",
  },
  {
    icon: <Zap className="w-12 h-12" />,
    title: "Professional Excellence",
    description:
      "Our physiotherapists maintain high standards of competence, continuously developing skills and knowledge for optimal care delivery.",
    color: "bg-[#ee7f1a]",
  },
  {
    icon: <Shield className="w-12 h-12" />,
    title: "Evidence-Based Practice",
    description:
      "We use the latest research and proven techniques to ensure effective and safe treatment for all our patients.",
    color: "bg-emerald-500",
  },
  {
    icon: <Heart className="w-12 h-12" />,
    title: "Compassionate Care",
    description:
      "We provide care with empathy and understanding, supporting patients through their rehabilitation journey.",
    color: "bg-purple-500",
  },
];

const allServices = [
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

export default function PhysiotherapyPage() {
  return (
    <>
      <main className="min-h-screen bg-white">
        <Header />

        <PageHero
          icon={<Activity className="w-4 h-4" />}
          badge="Rehabilitation"
          title="Physiotherapy"
          subtitle="Services"
          description="Professional physiotherapy services for rehabilitation, pain management, and mobility improvement. Expert care for all ages and conditions."
          highlightedWords={[
            "professional",
            "physiotherapy",
            "rehabilitation",
            "pain",
            "management",
            "mobility",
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
                    Comprehensive Rehabilitation Care
                  </h2>
                  <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
                    <p>
                      Physiotherapy services are vital in healthcare, aiding
                      individuals in recovering from injuries, illnesses, and
                      surgeries. They improve strength, flexibility, mobility,
                      and reduce pain, enhancing overall quality of life.
                    </p>
                    <p>
                      At Medizone Nursing, we believe in providing holistic care
                      that addresses the physical, emotional, and mental
                      well-being of our patients. Physiotherapy, an essential
                      component of our comprehensive care approach, plays a
                      pivotal role in improving mobility, function, and overall
                      quality of life for individuals of all ages.
                    </p>
                    <p>
                      If you are looking for the best physiotherapy near you,
                      Medizone Nursing is the place to go. Our team of
                      experienced and qualified physiotherapists is dedicated to
                      helping you achieve your rehabilitation goals.
                    </p>
                  </div>
                </div>

                {/* Medical Image */}
                <div className="relative overflow-hidden rounded-3xl shadow-2xl group">
                  <img
                    src="https://images.pexels.com/photos/4498216/pexels-photo-4498216.jpeg?auto=compress&w=900&q=80"
                    alt="Professional physiotherapy session"
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-white/50">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-[#1ba3e5] rounded-full flex items-center justify-center shadow-lg">
                          <Activity className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">
                            Expert Rehabilitation
                          </p>
                          <p className="text-sm text-slate-600">
                            Professional physiotherapy for optimal recovery
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Services */}
                <div className="bg-gradient-to-br from-slate-50 to-emerald-50/30 rounded-3xl p-8 shadow-xl border border-slate-200/50">
                  <h3 className="text-2xl font-black text-slate-900 mb-6">
                    Our Physiotherapy Services
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {services.map((service, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                        <span className="text-slate-700 font-medium">
                          {service}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Benefits */}
                <div className="bg-gradient-to-br from-slate-50 to-blue-50/30 rounded-3xl p-8 shadow-xl border border-slate-200/50">
                  <h3 className="text-2xl font-black text-slate-900 mb-6">
                    Benefits of Physiotherapy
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
                    Our physiotherapy services are guided by core values that
                    ensure the highest quality of care and optimal patient
                    outcomes.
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
                <ServicesSidebar currentServiceId="physiotherapy" />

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
          serviceId="physiotherapy"
          serviceName="Physiotherapy & Rehabilitation Services"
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
