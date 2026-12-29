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
  Truck,
  Settings,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Medical Equipment Rent/Sale Services - Medizone Nursing Services",
  description:
    "Cost-effective medical equipment rental and sale services. Access to specialized equipment without high upfront costs. Professional delivery and support.",
  keywords: [
    "medical equipment rental",
    "medical equipment sale",
    "healthcare equipment",
    "cost-effective equipment",
    "specialized medical devices",
    "equipment delivery",
    "medizone nursing services",
    "Uttar Pradesh healthcare",
  ],
  openGraph: {
    title: "Medical Equipment Rent/Sale Services - Medizone Nursing Services",
    description:
      "Cost-effective medical equipment rental and sale services. Access to specialized equipment without high upfront costs. Professional delivery and support.",
    url: "https://medizonenursingservices.com/pages/equipment",
  },
};

const benefits = [
  "Avoids depreciation and high upfront costs",
  "Access to up-to-date technology",
  "Access to specialized equipment",
  "Cost-effective solutions",
  "Flexible rental terms",
  "Professional support and maintenance",
  "Home delivery and setup",
  "24/7 technical support",
];

const coreValues = [
  {
    icon: <Shield className="w-12 h-12" />,
    title: "Quality Assurance",
    description:
      "We provide certified and well-maintained medical equipment that meets the highest standards of safety and performance.",
    color: "bg-blue-500",
  },
  {
    icon: <Truck className="w-12 h-12" />,
    title: "Professional Delivery",
    description:
      "We offer professional delivery and setup services, ensuring equipment is properly installed and ready for use.",
    color: "bg-[#ee7f1a]",
  },
  {
    icon: <Settings className="w-12 h-12" />,
    title: "Technical Support",
    description:
      "We provide 24/7 technical support and maintenance services to ensure equipment functions optimally.",
    color: "bg-emerald-500",
  },
  {
    icon: <Package className="w-12 h-12" />,
    title: "Flexible Solutions",
    description:
      "We offer flexible rental and purchase options to meet diverse healthcare needs and budgets.",
    color: "bg-purple-500",
  },
];

const equipmentList = [
  "Hospital Beds",
  "Wheelchairs",
  "Oxygen Concentrators",
  "BP Monitors",
  "Infusion Pumps",
  "Wound Care Supplies",
  "Mobility Aids",
  "Respiratory Equipment",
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

export default function MedicalEquipmentRentSalePage() {
  return (
    <>
      <main className="min-h-screen bg-white">
        <Header />

        <PageHero
          icon={<Package className="w-4 h-4" />}
          badge="Equipment Services"
          title="Medical Equipment"
          subtitle="Rent/Sale"
          description="Cost-effective medical equipment rental and sale services providing access to specialized equipment without high upfront costs."
          highlightedWords={[
            "cost-effective",
            "medical",
            "equipment",
            "rental",
            "sale",
            "specialized",
            "access",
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
                    Professional Medical Equipment Solutions
                  </h2>
                  <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
                    <p>
                      Medical equipment rental and sale services by healthcare
                      companies enable cost-effective access to needed equipment
                      on a short-term basis, avoiding high upfront expenses.
                    </p>
                    <p>
                      Our medical equipment services provide access to
                      high-quality, certified equipment for both rental and
                      purchase. We offer a wide range of medical devices and
                      supplies to meet various healthcare needs.
                    </p>
                    <p>
                      Whether you need equipment for short-term use or long-term
                      care, we provide flexible solutions with professional
                      delivery, setup, and ongoing support to ensure optimal
                      functionality.
                    </p>
                  </div>
                </div>

                {/* Medical Image */}
                <div className="relative overflow-hidden rounded-3xl shadow-2xl group">
                  <img
                    src="https://images.pexels.com/photos/3845129/pexels-photo-3845129.jpeg?auto=compress&w=900&q=80"
                    alt="Professional medical equipment"
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-white/50">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-[#1ba3e5] rounded-full flex items-center justify-center shadow-lg">
                          <Package className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">
                            Quality Equipment
                          </p>
                          <p className="text-sm text-slate-600">
                            Professional medical devices and supplies
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Equipment List */}
                <div className="bg-gradient-to-br from-slate-50 to-emerald-50/30 rounded-3xl p-8 shadow-xl border border-slate-200/50">
                  <h3 className="text-2xl font-black text-slate-900 mb-6">
                    Available Equipment
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {equipmentList.map((item, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                        <span className="text-slate-700 font-medium">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Benefits */}
                <div className="bg-gradient-to-br from-slate-50 to-blue-50/30 rounded-3xl p-8 shadow-xl border border-slate-200/50">
                  <h3 className="text-2xl font-black text-slate-900 mb-6">
                    Benefits of Medical Equipment Services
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
                    Our medical equipment services are guided by core values
                    that ensure the highest quality of equipment and support.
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
                <ServicesSidebar currentServiceId="medical-equipment-rent-sale" />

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
                        Certified Equipment
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-[#1ba3e5]" />
                      <span className="text-slate-700 font-medium">
                        24/7 Support
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Truck className="w-5 h-5 text-emerald-500" />
                      <span className="text-slate-700 font-medium">
                        Home Delivery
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
          serviceId="medical-equipment-rent-sale"
          serviceName="Medical Equipment Rent & Sales"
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
