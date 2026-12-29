import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ServiceCTA from "@/components/ServiceCTA";
import ServiceFAQ from "@/components/ServiceFAQ";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  Stethoscope,
  Heart,
  Shield,
  Clock,
  Phone,
  CheckCircle,
  Award,
  Users,
  Zap,
  Activity,
  Briefcase
} from "lucide-react";

export const metadata: Metadata = {
  title:
    "Corporate Health Checkup - Medizone Nursing Services | Employee Wellness",
  description:
    "Comprehensive corporate health checkups and wellness programs for your employees. Enhance productivity and promote a healthy workforce.",
  keywords:
    "corporate health checkup, employee wellness, occupational health, preventative health screenings, on-site checkups",
  openGraph: {
    title: "Corporate Health Checkup - Medizone Nursing Services",
    description:
      "Comprehensive corporate health checkups and wellness programs for your employees. Enhance productivity and promote a healthy workforce.",
    type: "website",
  },
};

const corporateServices = [
  {
    id: 1,
    title: "Pre-Employment Checkup",
    description:
      "Comprehensive health screening for new hires to ensure they are medically fit for their designated roles and responsibilities.",
    icon: Users,
    features: [
      "Basic blood & urine tests",
      "Physical examination",
      "Vision and color blindness test",
      "Chest X-Ray",
      "Fitness certification",
    ],
    duration: "1-2 hours",
    price: "Custom Package",
    urgent: false,
  },
  {
    id: 2,
    title: "Annual Health Checkup",
    description:
      "Yearly preventative health screenings to identify potential health risks early and ensure continuous well-being of employees.",
    icon: Stethoscope,
    features: [
      "Complete Blood Count (CBC)",
      "Lipid & Thyroid profiles",
      "Liver & Kidney function tests",
      "ECG and BMI assessment",
      "Doctor consultation",
    ],
    duration: "2-3 hours",
    price: "Custom Package",
    urgent: false,
  },
  {
    id: 3,
    title: "Executive Health Package",
    description:
      "Advanced and thorough health screenings designed for senior executives and management, focusing on stress and lifestyle diseases.",
    icon: Award,
    features: [
      "Advanced cardiac markers",
      "TMT (Stress Test)",
      "Ultrasound abdomen",
      "Detailed diet counseling",
      "Comprehensive medical report",
    ],
    duration: "4-5 hours",
    price: "Custom Package",
    urgent: false,
  },
  {
    id: 4,
    title: "Occupational Screening",
    description:
      "Specialized health tests tailored to occupational hazards, ensuring employee safety in manufacturing or specific industrial environments.",
    icon: Shield,
    features: [
      "Audiometry (Hearing test)",
      "Spirometry (Lung function)",
      "Toxicology screening",
      "Musculoskeletal assessment",
      "Ergonomic evaluation",
    ],
    duration: "1-2 hours",
    price: "Custom Package",
    urgent: false,
  },
  {
    id: 5,
    title: "On-site Wellness Camps",
    description:
      "Convenient group health checkups conducted at your office premises to minimize disruption to business operations.",
    icon: Briefcase,
    features: [
      "Vitals monitoring",
      "Random blood sugar",
      "Bone density test",
      "Group doctor consultation",
      "Health awareness talks",
    ],
    duration: "Full/Half Day",
    price: "Custom Package",
    urgent: true,
  },
  {
    id: 6,
    title: "Mental Wellness Assessment",
    description:
      "Psychological evaluations and counseling sessions to manage workplace stress, anxiety, and improve overall mental health.",
    icon: Heart,
    features: [
      "Stress evaluation",
      "Anxiety & depression screening",
      "One-on-one counseling",
      "Work-life balance strategies",
      "Mindfulness workshops",
    ],
    duration: "45-60 minutes",
    price: "Custom Package",
    urgent: false,
  },
];

const benefits = [
  {
    title: "Boost Productivity",
    description: "Healthy employees are more focused, energetic, and productive at work.",
    icon: Zap,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Reduce Absenteeism",
    description: "Preventative care reduces sick leaves and long-term health absences.",
    icon: Activity,
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Employee Retention",
    description: "Show you care for their well-being, leading to higher loyalty and morale.",
    icon: Heart,
    color: "from-purple-500 to-violet-500",
  },
  {
    title: "Convenient On-site Options",
    description: "Flexible checkups at your office to minimize business disruption.",
    icon: Clock,
    color: "from-[#ee7f1a] to-orange-400",
  },
];

export default function CorporateHealthCheckupPage() {
  return (
    <>
      <Header />

      {/* Page Hero */}
      <PageHero
        icon={<Briefcase className="w-6 h-6" />}
        badge="Corporate Wellness"
        title="Corporate Health"
        subtitle="Checkup Programs"
        description="Invest in your workforce with our comprehensive corporate health checkups. Tailored wellness programs designed to keep your employees healthy, happy, and productive."
        highlightedWords={["comprehensive", "corporate", "wellness", "productive"]}
      />

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container px-4 mx-auto">
          <div className="mb-16 text-center">
            <h2 className="mb-6 text-4xl font-black text-slate-900">
              Our Corporate Packages
            </h2>
            <p className="max-w-3xl mx-auto text-xl text-slate-600">
              We offer customizable health screening packages tailored to your company's specific needs and employee demographics.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {corporateServices.map((service) => (
              <div
                key={service.id}
                className="relative p-8 transition-all duration-300 transform bg-white border shadow-xl rounded-3xl hover:shadow-3xl hover:-translate-y-2 border-slate-200/50 group"
              >
                {service.urgent && (
                  <div className="absolute px-4 py-1 text-sm font-bold text-white bg-green-500 rounded-full -top-3 -right-3">
                    On-site Available
                  </div>
                )}

                {/* Service Image */}
                <div className="mb-6">
                  <div className="flex items-center justify-center w-full h-48 mb-4 bg-slate-100 rounded-2xl">
                    <service.icon className="w-16 h-16 text-slate-400" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-2 group-hover:text-[#ee7f1a] transition-colors">
                    {service.title}
                  </h3>
                  <p className="leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>

                {/* Service Features */}
                <div className="mb-6">
                  <h4 className="mb-3 font-bold text-slate-900">
                    Package Inclusions:
                  </h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-center space-x-2 text-sm text-slate-600"
                      >
                        <CheckCircle className="flex-shrink-0 w-4 h-4 text-green-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Service Details */}
                <div className="mb-6 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Duration:</span>
                    <span className="font-medium text-slate-900">
                      {service.duration}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Pricing:</span>
                    <span className="font-bold text-[#ee7f1a]">
                      {service.price}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <WhatsAppButton
                    testName={service.title}
                    testType="corporate health checkup"
                    className="w-full"
                  />
                  <button className="w-full bg-[#ee7f1a] hover:bg-[#d66a0f] text-white px-4 py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center space-x-2">
                    <Phone className="w-4 h-4" />
                    <span>Inquire Now</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="container px-4 mx-auto">
          <div className="mb-16 text-center">
            <h2 className="mb-6 text-4xl font-black text-slate-900">
              Why Invest in Employee Health?
            </h2>
            <p className="max-w-3xl mx-auto text-xl text-slate-600">
              A healthy workforce is the backbone of any successful organization. Preventative healthcare yields high returns on investment.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center group">
                <div
                  className={`w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br ${benefit.color} flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300`}
                >
                  <benefit.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-slate-900">
                  {benefit.title}
                </h3>
                <p className="text-slate-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <ServiceFAQ
        serviceId="corporatehealthcheckup"
        serviceName="Corporate Health Checkup"
      />

      {/* CTA Section */}
      <ServiceCTA
        title="Ready to Partner with Us?"
        description="Contact our corporate relations team today to discuss your company's healthcare needs and get a customized quote."
        className="py-20 bg-gradient-to-r from-[#ee7f1a] via-[#525fe1] to-[#1ba3e5]"
      />

      <Footer />
    </>
  );
}
