
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ServiceCTA from "@/components/ServiceCTA";
import ServiceFAQ from "@/components/ServiceFAQ";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  Stethoscope,
  Syringe,
  Heart,
  Shield,
  Clock,
  Phone,
  MapPin,
  CheckCircle,
  Star,
  Users,
  Award,
  Zap,
} from "lucide-react";

 export const metadata: Metadata = {
  title:
    "On Call Services - Medizone Nursing Services | 24/7 Medical Care at Home",
  description:
    "Professional on-call medical services including wound dressing, injections, tracheostomy care, and more. Available 24/7 at your doorstep across Uttar Pradesh.",
  keywords:
    "on call services, medical care at home, wound dressing, injection service, tracheostomy care, ryle tube, catheter change, cannulation, 24/7 medical care",
  openGraph: {
    title: "On Call Services - Medizone Nursing Services",
    description:
      "Professional on-call medical services including wound dressing, injections, tracheostomy care, and more. Available 24/7 at your doorstep.",
    type: "website",
  },
};

  const onCallServices = [
  {
    id: 1,
    title: "Wound & Bed Sore Dressing",
    description:
      "Professional wound care and bed sore treatment by certified nurses. We provide sterile dressing changes, wound assessment, and infection prevention.",
    image: "/Images/wound-dressing.jpg",
    icon: Shield,
    features: [
      "Sterile dressing changes",
      "Wound assessment and monitoring",
      "Infection prevention",
      "Pressure sore management",
      "Healing progress tracking",
    ],
    duration: "30-45 minutes",
    price: "₹700-1500 per visit",
    urgent: true,
  },
  {
    id: 2,
    title: "Injection & Drip Service",
    description:
      "Safe administration of injections, IV drips, and medication delivery at home. Our qualified nurses ensure proper technique and patient comfort.",
    image: "/Images/injection-service.jpg",
    icon: Syringe,
    features: [
      "Intramuscular injections",
      "Intravenous drips",
      "Subcutaneous injections",
      "Medication administration",
      "Vital signs monitoring",
    ],
    duration: "20-30 minutes",
    price: "₹700-1500 per visit",
    urgent: true,
  },
  {
    id: 3,
    title: "Tracheostomy Tube Change",
    description:
      "Expert tracheostomy care including tube changes, cleaning, and maintenance. Our specialized nurses ensure patient safety and comfort.",
    image: "/Images/tracheostomy-care.jpg",
    icon: Heart,
    features: [
      "Tube replacement",
      "Stoma cleaning",
      "Suctioning procedures",
      "Tube maintenance",
      "Emergency care",
    ],
    duration: "45-60 minutes",
    price: "₹700-1500 per visit",
    urgent: true,
  },
  {
    id: 4,
    title: "Ryle's Tube Change",
    description:
      "Professional nasogastric tube insertion and replacement services. We ensure proper placement and patient comfort during the procedure.",
    image: "/Images/ryles-tube.jpg",
    icon: Stethoscope,
    features: [
      "Tube insertion",
      "Tube replacement",
      "Feeding tube care",
      "Position verification",
      "Patient education",
    ],
    duration: "30-40 minutes",
    price: "₹700-1500 per visit",
    urgent: false,
  },
  {
    id: 5,
    title: "Urine Catheter Change",
    description:
      "Sterile urinary catheter insertion and replacement services. Our nurses ensure proper technique and infection prevention.",
    image: "/Images/catheter-change.jpg",
    icon: Zap,
    features: [
      "Catheter insertion",
      "Catheter replacement",
      "Bladder irrigation",
      "Infection prevention",
      "Patient comfort care",
    ],
    duration: "25-35 minutes",
    price: "₹700-1500 per visit",
    urgent: false,
  },
  {
    id: 6,
    title: "Cannulation Insertion",
    description:
      "Professional IV cannula insertion for medication administration and fluid therapy. We ensure minimal discomfort and proper placement.",
    image: "/Images/cannulation.jpg",
    icon: Syringe,
    features: [
      "IV cannula insertion",
      "Vein assessment",
      "Pain management",
      "Site care",
      "Complication prevention",
    ],
    duration: "15-25 minutes",
    price: "₹700-1500 per visit",
    urgent: true,
  },
];

const benefits = [
  {
    title: "24/7 Availability",
    description: "Round-the-clock medical care whenever you need it",
    icon: Clock,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Certified Nurses",
    description: "Qualified and experienced healthcare professionals",
    icon: Award,
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Sterile Equipment",
    description: "All procedures performed with sterile, disposable equipment",
    icon: Shield,
    color: "from-purple-500 to-violet-500",
  },
  {
    title: "Emergency Response",
    description: "Quick response time for urgent medical needs",
    icon: Zap,
    color: "from-red-500 to-pink-500",
  },
];

export default function OnCallServices() {
  return (
    <>
      <Header />

      {/* Page Hero */}
      <PageHero
        icon={<Stethoscope className="w-6 h-6" />}
        badge="Medical Services"
        title="On Call Services"
        subtitle="24/7 Medical Care"
        description="Professional on-call medical services delivered right to your doorstep. Our certified nurses provide expert care for various medical procedures in the comfort of your home."
        highlightedWords={["24/7", "professional", "certified", "expert"]}
      />

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container px-4 mx-auto">
          <div className="mb-16 text-center">
            <h2 className="mb-6 text-4xl font-black text-slate-900">
              Our On Call Services
            </h2>
            <p className="max-w-3xl mx-auto text-xl text-slate-600">
              Medizone has gained a lot of reputation by the esteemed clients
              for offering the best possible services at the comfort of their
              place.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {onCallServices.map((service) => (
              <div
                key={service.id}
                className="relative p-8 transition-all duration-300 transform bg-white border shadow-xl rounded-3xl hover:shadow-3xl hover:-translate-y-2 border-slate-200/50 group"
              >
                {service.urgent && (
                  <div className="absolute px-4 py-1 text-sm font-bold text-white bg-red-500 rounded-full -top-3 -right-3">
                    Urgent Available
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
                    What We Provide:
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
                    <span className="text-slate-500">Price:</span>
                    <span className="font-bold text-[#ee7f1a]">
                      {service.price}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <WhatsAppButton
                    testName={service.title}
                    testType="on-call service"
                    className="w-full"
                  />
                  <button className="w-full bg-[#ee7f1a] hover:bg-[#d66a0f] text-white px-4 py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center space-x-2">
                    <Phone className="w-4 h-4" />
                    <span>Call Now</span>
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
              Why Choose Our On Call Services?
            </h2>
            <p className="max-w-3xl mx-auto text-xl text-slate-600">
              We provide the highest quality medical care with unmatched
              convenience and professionalism.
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
        serviceId="on-call-services"
        serviceName="On Call Services"
      />

      {/* CTA Section */}
      <ServiceCTA
        title="Need On Call Medical Services?"
        description="Get professional medical care at your doorstep. Our certified nurses are ready to provide expert care 24/7."
        className="py-20 bg-gradient-to-r from-[#ee7f1a] via-[#525fe1] to-[#1ba3e5]"
      />

      <Footer />
    </>
  );
}
