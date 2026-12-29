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
} from "lucide-react";

export const metadata: Metadata = {
  title: "Male/Female Nurses Services - Medizone Nursing Services",
  description:
    "Professional male and female nurses providing compassionate care. Both genders bring unique perspectives and skills to healthcare, ensuring diverse and inclusive patient care.",
  keywords: [
    "male nurses",
    "female nurses",
    "home nursing services",
    "diverse nursing care",
    "compassionate care",
    "medizone nursing services",
    "Uttar Pradesh healthcare",
  ],
  openGraph: {
    title: "Male/Female Nurses Services - Medizone Nursing Services",
    description:
      "Professional male and female nurses providing compassionate care. Both genders bring unique perspectives and skills to healthcare, ensuring diverse and inclusive patient care.",
    url: "https://medizonenursingservices.com/pages/nurses",
  },
};

const benefits = [
  "Diversity and inclusivity: A diverse nursing staff can provide better care to patients from all backgrounds.",
  "Comfort and understanding: Male patients may feel more comfortable discussing personal health issues with male nurses, and female patients with female nurses.",
  "Equal qualifications and skills: Both male and female nurses go through the same rigorous training and education.",
  "Cultural sensitivity: Male and female nurses bring different cultural perspectives and understanding.",
  "Personalized care: Home nurses can provide personalized care tailored to individual needs.",
  "Support for caregivers: Home nurses can provide support for caregivers, giving them a break from their duties.",
];

const coreValues = [
  {
    icon: <Heart className="w-12 h-12" />,
    title: "Compassion",
    description:
      "Nurses show deep empathy and compassion towards patients, treating them with kindness and respect, and understanding the unique challenges they face during their healthcare journey.",
    color: "bg-[#ee7f1a]",
  },
  {
    icon: <Shield className="w-12 h-12" />,
    title: "Integrity",
    description:
      "Nurses maintain the highest level of integrity, upholding ethical standards, and being honest and transparent in their interactions with patients, colleagues, and the healthcare community.",
    color: "bg-blue-500",
  },
  {
    icon: <Eye className="w-12 h-12" />,
    title: "Empowerment",
    description:
      "Nurses empower patients by providing education, information, and support, enabling them to actively participate in their healthcare decisions and take control of their well-being.",
    color: "bg-emerald-500",
  },
  {
    icon: <Users className="w-12 h-12" />,
    title: "Respect for Diversity",
    description:
      "Male and female nurses embrace and respect the diverse backgrounds, beliefs, and cultures of their patients, creating an inclusive healthcare environment.",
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

export default function MaleFemaleNursesPage() {
  return (
    <>
      <main className="min-h-screen bg-white">
        <Header />

        <PageHero
          icon={<Users className="w-4 h-4" />}
          badge="Nursing Services"
          title="Male/Female"
          subtitle="Nurses"
          description="Professional male and female nurses providing compassionate care with unique perspectives and skills. Both genders bring diversity and inclusivity to healthcare."
          highlightedWords={[
            "professional",
            "male",
            "female",
            "nurses",
            "compassionate",
            "care",
            "diversity",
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
                    Professional Nursing Care
                  </h2>
                  <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
                    <p>
                      Male and female nurses are equally essential, playing a
                      vital role in providing compassionate care to all
                      patients, with their unique skills and perspectives valued
                      and respected in the profession.
                    </p>
                    <p>
                      We celebrate the contributions of male and female nurses,
                      breaking stereotypes, and delivering compassionate care.
                      Join our community, where all nurses unite to connect,
                      support, and make a difference in healthcare!
                    </p>
                    <p>
                      Both male and female nurses play an essential role in
                      providing quality healthcare. They bring different
                      perspectives and experiences to the table, which can be
                      beneficial for patients of all genders.
                    </p>
                  </div>
                </div>

                {/* Medical Image */}
                <div className="relative overflow-hidden rounded-3xl shadow-2xl group">
                  <img
                    src="https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&w=900&q=80"
                    alt="Professional male and female nurses providing care"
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
                            Diverse Care Team
                          </p>
                          <p className="text-sm text-slate-600">
                            Male and female nurses working together for better
                            care
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Benefits */}
                <div className="bg-gradient-to-br from-slate-50 to-emerald-50/30 rounded-3xl p-8 shadow-xl border border-slate-200/50">
                  <h3 className="text-2xl font-black text-slate-900 mb-6">
                    Benefits of Having Both Male and Female Nurses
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
                    Our core values are simple yet powerful, reflecting our
                    commitment to providing exceptional care and making a
                    difference in the lives of patients.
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
                <ServicesSidebar currentServiceId="male-female-nurses" />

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
          serviceId="male-female-nurses"
          serviceName="Male/Female Nurses"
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
