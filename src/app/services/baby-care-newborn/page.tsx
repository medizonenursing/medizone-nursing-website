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
} from "lucide-react";

export const metadata: Metadata = {
  title: "Baby Care/New Born Baby Care Services - Medizone Nursing Services",
  description:
    "Essential newborn baby care services providing love, attention, and nurturing support for infant growth and well-being. Professional care for feeding, bathing, and safety.",
  keywords: [
    "baby care",
    "newborn care",
    "infant care",
    "baby feeding",
    "baby bathing",
    "baby safety",
    "newborn development",
    "medizone nursing services",
    "Uttar Pradesh healthcare",
  ],
  openGraph: {
    title: "Baby Care/New Born Baby Care Services - Medizone Nursing Services",
    description:
      "Essential newborn baby care services providing love, attention, and nurturing support for infant growth and well-being. Professional care for feeding, bathing, and safety.",
    url: "https://medizonenursingservices.com/pages/baby",
  },
};

const benefits = [
  "Monitoring baby's health and development",
  "Ensuring baby's safety and comfort",
  "Quality sleep for parents",
  "Feeding support and guidance",
  "Bathing assistance and hygiene",
  "Development monitoring and milestones",
  "Professional care and attention",
  "24/7 support and availability",
];

const coreValues = [
  {
    icon: <Heart className="w-12 h-12" />,
    title: "Nurturing Care",
    description:
      "We provide loving and nurturing care that supports the healthy growth and development of newborns and infants.",
    color: "bg-[#ee7f1a]",
  },
  {
    icon: <Shield className="w-12 h-12" />,
    title: "Safety First",
    description:
      "We prioritize the safety and well-being of every baby, maintaining the highest standards of care and supervision.",
    color: "bg-blue-500",
  },
  {
    icon: <Eye className="w-12 h-12" />,
    title: "Development Focus",
    description:
      "We monitor and support healthy development, ensuring babies reach their milestones in a nurturing environment.",
    color: "bg-emerald-500",
  },
  {
    icon: <Moon className="w-12 h-12" />,
    title: "Peace of Mind",
    description:
      "We provide parents with peace of mind, knowing their baby is receiving professional and loving care.",
    color: "bg-purple-500",
  },
];

export default function BabyCareNewbornPage() {
  return (
    <>
      <main className="min-h-screen bg-white">
        <Header />

        <PageHero
          icon={<Baby className="w-4 h-4" />}
          badge="Baby Care"
          title="Baby Care/New Born"
          subtitle="Baby Care"
          description="Essential newborn baby care services providing love, attention, and nurturing support for infant growth and well-being."
          highlightedWords={[
            "essential",
            "newborn",
            "baby",
            "care",
            "nurturing",
            "support",
            "growth",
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
                    Essential Newborn Care
                  </h2>
                  <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
                    <p>
                      Newborn baby care is essential for parenting, providing
                      infants with love, attention, and nurturing to support
                      their growth and well-being. It involves various tasks,
                      including feeding, bathing, and ensuring their safety and
                      comfort.
                    </p>
                    <p>
                      Our professional baby care services are designed to
                      provide comprehensive support for newborns and their
                      parents. We understand the unique needs of infants and
                      provide specialized care that promotes healthy development
                      and ensures the safety and comfort of every baby.
                    </p>
                    <p>
                      From monitoring baby's health and development to providing
                      feeding support and ensuring quality sleep for parents,
                      our baby care services cover all aspects of newborn care
                      with professional expertise and compassionate attention.
                    </p>
                  </div>
                </div>

                {/* Medical Image */}
                <div className="relative overflow-hidden rounded-3xl shadow-2xl group">
                  <img
                    src="https://images.pexels.com/photos/3933272/pexels-photo-3933272.jpeg?auto=compress&w=900&q=80"
                    alt="Professional baby care provider"
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-white/50">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-[#1ba3e5] rounded-full flex items-center justify-center shadow-lg">
                          <Baby className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">
                            Nurturing Care
                          </p>
                          <p className="text-sm text-slate-600">
                            Professional baby care for healthy development
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Benefits */}
                <div className="bg-gradient-to-br from-slate-50 to-emerald-50/30 rounded-3xl p-8 shadow-xl border border-slate-200/50">
                  <h3 className="text-2xl font-black text-slate-900 mb-6">
                    Benefits of Baby Care Services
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
                    Our baby care services are guided by core values that ensure
                    the highest quality of care and support for newborns and
                    their families.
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
                <ServicesSidebar currentServiceId="baby-care-newborn" />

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
          serviceId="baby-care-newborn"
          serviceName="Mother & Baby Care Services"
        />

        {/* CTA Section */}
        <ServiceCTA
          title="Ready to Get Started?"
          description="Contact us today to discuss your healthcare needs and get a personalized care plan."
        />

        <Footer />
      </main>
    </>
  );
}
