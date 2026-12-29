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
} from "lucide-react";

export const metadata: Metadata = {
  title: "Tracheostomy Care Nurses Services - Medizone Nursing Services",
  description:
    "Specialized tracheostomy care nurses providing expert care for patients with tracheostomies. Professional care for breathing assistance and surgical procedures.",
  keywords: [
    "tracheostomy care",
    "tracheostomy nurses",
    "breathing assistance",
    "surgical care",
    "respiratory care",
    "specialized nursing",
    "medizone nursing services",
    "Uttar Pradesh healthcare",
  ],
  openGraph: {
    title: "Tracheostomy Care Nurses Services - Medizone Nursing Services",
    description:
      "Specialized tracheostomy care nurses providing expert care for patients with tracheostomies. Professional care for breathing assistance and surgical procedures.",
    url: "https://medizonenursingservices.com/pages/tracheostomy",
  },
};

const benefits = [
  "Improved recovery and healing",
  "Emergency response and monitoring",
  "Optimal patient comfort and safety",
  "Specialized care and expertise",
  "24/7 monitoring and support",
  "Family education and training",
  "Professional medical care",
  "Comprehensive patient support",
];

const coreValues = [
  {
    icon: <Shield className="w-12 h-12" />,
    title: "Specialized Expertise",
    description:
      "Our tracheostomy care nurses are specially trained to provide expert care for patients with tracheostomies, ensuring optimal safety and comfort.",
    color: "bg-blue-500",
  },
  {
    icon: <AlertCircle className="w-12 h-12" />,
    title: "Emergency Response",
    description:
      "We provide rapid emergency response and monitoring, ensuring immediate care when needed for tracheostomy patients.",
    color: "bg-[#ee7f1a]",
  },
  {
    icon: <Heart className="w-12 h-12" />,
    title: "Patient Comfort",
    description:
      "We prioritize patient comfort and well-being, providing care that respects dignity and promotes healing.",
    color: "bg-emerald-500",
  },
  {
    icon: <Users className="w-12 h-12" />,
    title: "Family Education",
    description:
      "We educate families on tracheostomy care, ensuring they understand the procedures and can provide support.",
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

export default function TracheostomyCareNursesPage() {
  return (
    <>
      <main className="min-h-screen bg-white">
        <Header />

        <PageHero
          icon={<Users className="w-4 h-4" />}
          badge="Specialized Care"
          title="Tracheostomy Care"
          subtitle="Nurses"
          description="Specialized tracheostomy care nurses providing expert care for patients with tracheostomies. Professional care for breathing assistance and surgical procedures."
          highlightedWords={[
            "specialized",
            "tracheostomy",
            "care",
            "nurses",
            "breathing",
            "assistance",
            "surgical",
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
                    Specialized Tracheostomy Care
                  </h2>
                  <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
                    <p>
                      Tracheostomy care is a specialized healthcare area that
                      requires trained nurses to provide care for individuals
                      with tracheostomies. This surgical procedure creates an
                      opening in the neck to assist patients in breathing.
                    </p>
                    <p>
                      Our specialized tracheostomy care nurses are highly
                      trained professionals who understand the unique needs of
                      patients with tracheostomies. We provide comprehensive
                      care that includes monitoring, maintenance, emergency
                      response, and family education.
                    </p>
                    <p>
                      We work closely with healthcare teams to ensure optimal
                      patient comfort, safety, and recovery. Our nurses are
                      available 24/7 to provide the specialized care that
                      tracheostomy patients require.
                    </p>
                  </div>
                </div>

                {/* Medical Image */}
                <div className="relative overflow-hidden rounded-3xl shadow-2xl group">
                  <img
                    src="https://images.pexels.com/photos/3845761/pexels-photo-3845761.jpeg?auto=compress&w=900&q=80"
                    alt="Professional tracheostomy care nurse"
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-white/50">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-[#1ba3e5] rounded-full flex items-center justify-center shadow-lg">
                          <Users className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">
                            Specialized Care
                          </p>
                          <p className="text-sm text-slate-600">
                            Expert tracheostomy care nurses
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Benefits */}
                <div className="bg-gradient-to-br from-slate-50 to-emerald-50/30 rounded-3xl p-8 shadow-xl border border-slate-200/50">
                  <h3 className="text-2xl font-black text-slate-900 mb-6">
                    Benefits of Tracheostomy Care Services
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
                    Our tracheostomy care services are guided by core values
                    that ensure the highest quality of specialized care and
                    support for patients and their families.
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
                <ServicesSidebar currentServiceId="tracheostomy-care-nurses" />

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
          serviceId="tracheostomy-care-nurses"
          serviceName="Tracheostomy Care Nurses"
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
