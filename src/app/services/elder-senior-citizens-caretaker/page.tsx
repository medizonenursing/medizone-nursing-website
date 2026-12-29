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
} from "lucide-react";

export const metadata: Metadata = {
  title: "Elder/Senior Citizens Caretaker Services - Medizone Nursing Services",
  description:
    "Compassionate and professional care for elderly loved ones. Our senior citizen caretaker services provide personalized support, companionship, and assistance with daily activities.",
  keywords: [
    "elder care",
    "senior citizen caretaker",
    "elderly care services",
    "home care for seniors",
    "companionship services",
    "medizone nursing services",
    "Uttar Pradesh healthcare",
  ],
  openGraph: {
    title:
      "Elder/Senior Citizens Caretaker Services - Medizone Nursing Services",
    description:
      "Compassionate and professional care for elderly loved ones. Our senior citizen caretaker services provide personalized support, companionship, and assistance with daily activities.",
    url: "https://medizonenursingservices.com/pages/caretaker",
  },
};

const benefits = [
  "Ageing in place: Help older adults remain in their own homes for as long as possible",
  "Personal care assistance: Help with bathing, dressing, and grooming",
  "Meal preparation and delivery: Nutritious meals prepared and delivered to homes",
  "Medication management: Help with managing multiple medications safely",
  "Transportation assistance: Support for doctor's appointments and errands",
  "Companionship and socialization: Reduce isolation and loneliness",
];

const coreValues = [
  {
    icon: <UserCheck className="w-12 h-12" />,
    title: "Individualized Care",
    description:
      "Each senior has unique needs and preferences. We customize our care approach to suit their requirements, taking into account their physical, emotional, and social well-being.",
    color: "bg-blue-500",
  },
  {
    icon: <Clock className="w-12 h-12" />,
    title: "Patience",
    description:
      "Elderly individuals may require more time and understanding due to physical or cognitive limitations. We are patient, allowing them to move at their own pace.",
    color: "bg-[#ee7f1a]",
  },
  {
    icon: <Heart className="w-12 h-12" />,
    title: "Compassion",
    description:
      "We show genuine care, empathy, and kindness towards the seniors we care for. We understand their emotional needs and provide comfort and support during challenging times.",
    color: "bg-emerald-500",
  },
  {
    icon: <Shield className="w-12 h-12" />,
    title: "Respect",
    description:
      "We treat every elderly person with respect, dignity, and empathy. We recognize their life experiences and wisdom, and value their autonomy and independence.",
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

export default function ElderSeniorCitizensCaretakerPage() {
  return (
    <>
      <main className="min-h-screen bg-white">
        <Header />

        <PageHero
          icon={<UserCheck className="w-4 h-4" />}
          badge="Senior Care"
          title="Elder/Old & Senior"
          subtitle="Citizens Caretaker Services"
          description="Compassionate and professional care for elderly loved ones with personalized support, companionship, and assistance with daily activities."
          highlightedWords={[
            "compassionate",
            "professional",
            "elderly",
            "personalized",
            "support",
            "companionship",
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
                    Compassionate Elder Care
                  </h2>
                  <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
                    <p>
                      Elder caretaker services provide vital support to older
                      adults with daily activities, including in-home or
                      assisted living care, meal preparation, medication
                      management, and personal assistance.
                    </p>
                    <p>
                      We are dedicated to providing compassionate and
                      professional care to our elderly loved ones. Our Senior
                      Citizen Caretaker Services understand the unique needs of
                      seniors and are committed to enhancing their quality of
                      life with personalized support and companionship.
                    </p>
                    <p>
                      Senior Citizen Caretaker Services is an essential aspect
                      of the healthcare industry, providing older adults with
                      the support and assistance they need to live independently
                      and comfortably.
                    </p>
                  </div>
                </div>

                {/* Medical Image */}
                <div className="relative overflow-hidden rounded-3xl shadow-2xl group">
                  <img
                    src="https://images.pexels.com/photos/3768131/pexels-photo-3768131.jpeg?auto=compress&w=900&q=80"
                    alt="Professional caretaker providing elder care"
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-white/50">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-[#1ba3e5] rounded-full flex items-center justify-center shadow-lg">
                          <UserCheck className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">
                            Compassionate Care
                          </p>
                          <p className="text-sm text-slate-600">
                            Personalized support for elderly loved ones
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Benefits */}
                <div className="bg-gradient-to-br from-slate-50 to-emerald-50/30 rounded-3xl p-8 shadow-xl border border-slate-200/50">
                  <h3 className="text-2xl font-black text-slate-900 mb-6">
                    Key Benefits of Senior Citizen Caretaker Services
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
                    As a caretaker providing elder/old and senior citizen care,
                    it's essential to uphold certain core values and principles
                    to ensure the well-being and dignity of the individuals we
                    care for.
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
                <ServicesSidebar currentServiceId="elder-senior-citizens-caretaker" />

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
          serviceId="elder-senior-citizens-caretaker"
          serviceName="Elderly Care Services"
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
