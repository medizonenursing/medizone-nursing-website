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
} from "lucide-react";

export const metadata: Metadata = {
  title: "Male/Female Nursing Attendants Services - Medizone Nursing Services",
  description:
    "Professional male and female nursing attendants providing essential care and support. Both genders bring unique skills and perspectives to healthcare.",
  keywords: [
    "male nursing attendants",
    "female nursing attendants",
    "nursing attendant at home",
    "home care services",
    "personalized care",
    "medizone nursing services",
    "Uttar Pradesh healthcare",
  ],
  openGraph: {
    title:
      "Male/Female Nursing Attendants Services - Medizone Nursing Services",
    description:
      "Professional male and female nursing attendants providing essential care and support. Both genders bring unique skills and perspectives to healthcare.",
    url: "https://medizonenursingservices.com/pages/nursing",
  },
};

const benefits = [
  "Personalized care and support tailored to individual needs",
  "Comfort and understanding for patients of all genders",
  "Cultural sensitivity and diverse perspectives",
  "Companionship and assistance with daily activities",
  "Support for complex medical conditions",
  "Comprehensive and supportive healthcare experience",
];

const coreValues = [
  {
    icon: <Shield className="w-12 h-12" />,
    title: "Integrity",
    description:
      "Nursing attendants uphold high ethical standards, acting with honesty, trustworthiness, and confidentiality, ensuring patients' best interests are prioritized.",
    color: "bg-blue-500",
  },
  {
    icon: <Award className="w-12 h-12" />,
    title: "Professionalism",
    description:
      "They exhibit competence and maintain a professional demeanor, continuously enhancing skills through education for high-quality care delivery.",
    color: "bg-[#ee7f1a]",
  },
  {
    icon: <Eye className="w-12 h-12" />,
    title: "Observation Skills",
    description:
      "Nursing attendants keenly observe patients' conditions, promptly identifying any changes or signs of discomfort, and reporting them to the healthcare team.",
    color: "bg-emerald-500",
  },
  {
    icon: <MessageSquare className="w-12 h-12" />,
    title: "Communication With Family",
    description:
      "Nursing attendants communicate effectively with patients' families, providing updates and support, fostering a sense of trust and involvement.",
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

export default function MaleFemaleNursingAttendantsPage() {
  return (
    <>
      <main className="min-h-screen bg-white">
        <Header />

        <PageHero
          icon={<Users className="w-4 h-4" />}
          badge="Nursing Services"
          title="Male/Female"
          subtitle="Nursing Attendants"
          description="Professional male and female nursing attendants providing essential care and support with unique skills and perspectives equally valued and respected."
          highlightedWords={[
            "professional",
            "male",
            "female",
            "nursing",
            "attendants",
            "care",
            "support",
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
                      Male and female nursing attendants provide essential care
                      and support in healthcare, with their unique skills and
                      perspectives equally valued and respected.
                    </p>
                    <p>
                      Our team of male and female nursing attendants is
                      committed to providing personalized care and support to
                      meet your unique needs. Whether you require assistance at
                      home, in a healthcare facility, or during recovery, our
                      compassionate and skilled nursing attendants are here to
                      ensure your comfort and well-being.
                    </p>
                    <p>
                      Nursing attendants at home play a vital role in helping
                      patients and their families, providing companionship,
                      assistance with daily activities, and support for complex
                      medical conditions.
                    </p>
                  </div>
                </div>

                {/* Medical Image */}
                <div className="relative overflow-hidden rounded-3xl shadow-2xl group">
                  <img
                    src="https://images.pexels.com/photos/3376799/pexels-photo-3376799.jpeg?auto=compress&w=900&q=80"
                    alt="Professional nursing attendants providing care"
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
                            Personalized Care
                          </p>
                          <p className="text-sm text-slate-600">
                            Tailored support for your unique healthcare needs
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Benefits */}
                <div className="bg-gradient-to-br from-slate-50 to-emerald-50/30 rounded-3xl p-8 shadow-xl border border-slate-200/50">
                  <h3 className="text-2xl font-black text-slate-900 mb-6">
                    Benefits of Nursing Attendant Services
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
                    The core values of male and female nursing attendants
                    encompass the principles that guide their care and service
                    to patients. These values reflect their commitment to
                    providing compassionate, patient-centered, and professional
                    care.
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
                <ServicesSidebar currentServiceId="male-female-nursing-attendants" />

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
                      <MapPin className="w-5 h-5 text-emerald-500" />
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
          serviceId="male-female-nursing-attendants"
          serviceName="Male/Female Nursing Attendants"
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
