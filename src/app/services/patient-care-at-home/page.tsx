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
} from "lucide-react";

export const metadata: Metadata = {
  title: "Patient Care At Home Services - Medizone Nursing Services",
  description:
    "Comprehensive patient care at home services in Uttar Pradesh. Skilled nursing, daily living assistance, medical equipment, and compassionate support for all ages.",
  keywords: [
    "patient care at home",
    "home nursing services",
    "elderly care",
    "post-surgery care",
    "medical equipment at home",
    "medizone nursing services",
    "Uttar Pradesh healthcare",
  ],
  openGraph: {
    title: "Patient Care At Home Services - Medizone Nursing Services",
    description:
      "Comprehensive patient care at home services in Uttar Pradesh. Skilled nursing, daily living assistance, medical equipment, and compassionate support for all ages.",
    url: "https://medizonenursingservices.com/pages/patient",
  },
};

const guidelines = [
  "Have a clear care plan in place, including patient condition and medications.",
  "Regularly communicate with the patient's healthcare provider for updates.",
  "Keep the patient's home environment clean and safe to reduce infection risk.",
  "Provide emotional support and encouragement during recovery.",
  "Ensure access to necessary medical equipment (e.g., oxygen tanks, walkers).",
  "Arrange for resources like transportation and home health aides as needed.",
];

const coreValues = [
  {
    icon: <Shield className="w-12 h-12" />,
    title: "Professionalism",
    description:
      "We operate with professionalism and adhere to ethical standards, maintaining confidentiality and upholding the code of conduct for healthcare professionals.",
    color: "bg-blue-500",
  },
  {
    icon: <Heart className="w-12 h-12" />,
    title: "Patient-Centered Care",
    description:
      "We place the patient at the center of care, tailoring support to individual needs, preferences, and goals.",
    color: "bg-[#ee7f1a]",
  },
  {
    icon: <Users className="w-12 h-12" />,
    title: "Trustworthiness",
    description:
      "We are reliable, transparent, and accountable, building confidence in the services we provide.",
    color: "bg-emerald-500",
  },
  {
    icon: <AlertTriangle className="w-12 h-12" />,
    title: "Safety",
    description:
      "We take proactive measures to create a safe environment, prevent accidents, and manage risks associated with home care.",
    color: "bg-red-500",
  },
];

export default function PatientCareAtHomePage() {
  return (
    <>
      <main className="min-h-screen bg-white">
        <Header />

        <PageHero
          icon={<Heart className="w-4 h-4" />}
          badge="Patient Care"
          title="Patient Care"
          subtitle="At Home Services"
          description="Professional home healthcare services with certified nurses providing personalized care, medical equipment, and compassionate support for all ages."
          highlightedWords={[
            "certified",
            "nurses",
            "personalized",
            "care",
            "medical",
            "equipment",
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
                    Comprehensive Home Healthcare
                  </h2>
                  <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
                    <p>
                      Home nursing services from Medizone offer vital medical
                      and non-medical assistance to individuals within the
                      convenience of their own homes. These services are
                      especially advantageous for those needing continuous
                      medical care without hospitalization, seniors seeking to
                      age gracefully at home, and those in post-surgery or
                      recovery phases.
                    </p>
                    <p>
                      Our team provides a wide range of personalized care,
                      including skilled nursing, wound care, medication
                      management, and daily living assistance. We also supply
                      medical equipment and coordinate with healthcare
                      professionals to ensure seamless continuity of care.
                    </p>
                    <p>
                      Patient education, emotional support, and family
                      involvement are integral to our approach, helping to
                      foster independence, improve outcomes, and enhance overall
                      well-being.
                    </p>
                  </div>
                </div>

                {/* Medical Image */}
                <div className="relative overflow-hidden rounded-3xl shadow-2xl group">
                  <img
                    src="https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    alt="Professional nurse providing home healthcare"
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-white/50">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-[#1ba3e5] rounded-full flex items-center justify-center shadow-lg">
                          <Heart className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">
                            Compassionate Care
                          </p>
                          <p className="text-sm text-slate-600">
                            Professional nursing care in the comfort of your
                            home
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Guidelines */}
                <div className="bg-gradient-to-br from-slate-50 to-emerald-50/30 rounded-3xl p-8 shadow-xl border border-slate-200/50">
                  <h3 className="text-2xl font-black text-slate-900 mb-6">
                    Guidelines for Best Care
                  </h3>
                  <p className="text-slate-600 font-medium mb-6">
                    To provide the best care possible, it is important to follow
                    these guidelines:
                  </p>
                  <div className="space-y-4">
                    {guidelines.map((item, idx) => (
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
                    Patient care at home is guided by several core values that
                    underpin the delivery of high-quality, compassionate, and
                    patient-centered services.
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
                <ServicesSidebar currentServiceId="patient-care-at-home" />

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
          serviceId="patient-care-at-home"
          serviceName="Patient Care At Home"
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
