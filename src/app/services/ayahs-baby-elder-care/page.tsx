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
} from "lucide-react";

export const metadata: Metadata = {
  title: "Ayahs for Baby/Elder Care Services - Medizone Nursing Services",
  description:
    "Professional ayahs providing essential care and support for infants, children, and the elderly. Experienced caregivers offering child care, personal care, and companionship.",
  keywords: [
    "ayahs services",
    "baby care",
    "elder care",
    "child care",
    "caregiver services",
    "companionship",
    "medizone nursing services",
    "Uttar Pradesh healthcare",
  ],
  openGraph: {
    title: "Ayahs for Baby/Elder Care Services - Medizone Nursing Services",
    description:
      "Professional ayahs providing essential care and support for infants, children, and the elderly. Experienced caregivers offering child care, personal care, and companionship.",
    url: "https://medizonenursingservices.com/pages/ayahs",
  },
};

const benefits = [
  "Experienced guidance and professional care",
  "Personal care assistance for all ages",
  "Improved well-being and comfort",
  "Child care and development support",
  "Elder care and companionship",
  "Safe and nurturing environment",
  "Flexible care schedules",
  "Trained and certified caregivers",
];

const coreValues = [
  {
    icon: <Heart className="w-12 h-12" />,
    title: "Compassionate Care",
    description:
      "We provide care with genuine empathy and understanding, creating a nurturing environment for both babies and elderly individuals.",
    color: "bg-[#ee7f1a]",
  },
  {
    icon: <Shield className="w-12 h-12" />,
    title: "Safety First",
    description:
      "We prioritize the safety and well-being of all individuals under our care, maintaining the highest standards of care and supervision.",
    color: "bg-blue-500",
  },
  {
    icon: <Smile className="w-12 h-12" />,
    title: "Companionship",
    description:
      "We provide meaningful companionship and emotional support, helping to reduce loneliness and improve quality of life.",
    color: "bg-emerald-500",
  },
  {
    icon: <Award className="w-12 h-12" />,
    title: "Professional Excellence",
    description:
      "Our ayahs are trained professionals who maintain high standards of care and continuously improve their skills.",
    color: "bg-purple-500",
  },
];

export default function AyahsBabyElderCarePage() {
  return (
    <>
      <main className="min-h-screen bg-white">
        <Header />

        <PageHero
          icon={<Baby className="w-4 h-4" />}
          badge="Care Services"
          title="Ayahs for Baby"
          subtitle="Elder Care"
          description="Professional ayahs providing essential care and support for infants, children, and the elderly with experienced guidance and companionship."
          highlightedWords={[
            "professional",
            "ayahs",
            "baby",
            "elder",
            "care",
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
                    Essential Care and Support
                  </h2>
                  <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
                    <p>
                      Ayahs, also known as nannies or caregivers, provide
                      essential care and support to infants, children, and the
                      elderly in the healthcare industry. They offer a wide
                      range of services, including child care, personal care,
                      and companionship.
                    </p>
                    <p>
                      Our team of experienced ayahs is committed to providing
                      personalized care and support to meet the unique needs of
                      both babies and elderly individuals. Whether you need
                      assistance with child care, elder care, or companionship
                      services, our compassionate and skilled ayahs are here to
                      ensure comfort and well-being.
                    </p>
                    <p>
                      We understand that each individual has unique needs and
                      preferences, and our ayahs are trained to provide
                      culturally sensitive and personalized care that respects
                      the dignity and independence of all our clients.
                    </p>
                  </div>
                </div>

                {/* Medical Image */}
                <div className="relative overflow-hidden rounded-3xl shadow-2xl group">
                  <img
                    src="https://images.pexels.com/photos/3845125/pexels-photo-3845125.jpeg?auto=compress&w=900&q=80"
                    alt="Professional ayah providing care"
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
                            Compassionate Care
                          </p>
                          <p className="text-sm text-slate-600">
                            Professional ayahs for babies and elderly
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Benefits */}
                <div className="bg-gradient-to-br from-slate-50 to-emerald-50/30 rounded-3xl p-8 shadow-xl border border-slate-200/50">
                  <h3 className="text-2xl font-black text-slate-900 mb-6">
                    Benefits of Ayah Services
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
                    Our ayah services are guided by core values that ensure the
                    highest quality of care and support for both babies and
                    elderly individuals.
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
                <ServicesSidebar currentServiceId="ayahs-baby-elder-care" />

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
          serviceId="ayahs-baby-elder-care"
          serviceName="Ayahs for Baby/Elder Care"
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
