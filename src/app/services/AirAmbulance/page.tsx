import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ServiceCTA from "@/components/ServiceCTA";
import ServiceFAQ from "@/components/ServiceFAQ";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  Plane,
  HeartPulse,
  Shield,
  Clock,
  Phone,
  MapPin,
  CheckCircle,
  Star,
  Users,
  Award,
  Zap,
//   Hospital,
} from "lucide-react";
import { Ambulance, Activity, Stethoscope, Thermometer, ShieldPlus } from "lucide-react";

import { BsHospital } from "react-icons/bs";
import { FaHelicopter } from "react-icons/fa";

export const metadata: Metadata = {
  title: "Air Ambulance Services - Medizone Nursing Services | Emergency Medical Transport",
  description:
    "24/7 Air Ambulance Services by Medizone Nursing. Rapid and safe emergency medical transportation via helicopter and charter planes with certified paramedics and advanced life support systems.",
  keywords:
    "air ambulance, air ambulance services, air ambulance india, medical flight, patient air transfer, emergency transport, air evacuation, medevac, helicopter ambulance, air charter medical service",
  openGraph: {
    title: "Air Ambulance Services - Medizone Nursing Services",
    description:
      "24/7 emergency medical air transport for critical patients. Advanced life support, trained doctors, and seamless coordination from pickup to destination.",
    type: "website",
  },
};

const airAmbulanceServices = [
  {
    id: 1,
    title: "Domestic Air Ambulance",
    description:
      "Fast and reliable patient transport within India using aircraft equipped with advanced medical equipment and ICU setup.",
    image: "/Images/domestic-air-ambulance.jpg",
    icon: Plane,
    features: [
      "Bed-to-bed transfer",
      "Advanced life support (ALS)",
      "Qualified paramedics onboard",
      "Nationwide network coverage",
      "Real-time monitoring",
    ],
    duration: "As per route and distance",
    price: "Starts from ₹1,00,000",
    urgent: true,
  },
  {
    id: 2,
    title: "International Air Ambulance",
    description:
      "Global air evacuation and repatriation service with multi-country coordination and ICU-level care in the air.",
    image: "/Images/international-air-ambulance.jpg",
    icon: BsHospital,
    features: [
      "Cross-border coordination",
      "ICU-level setup",
      "Onboard doctors and nurses",
      "Flight documentation assistance",
      "Safe global transfer",
    ],
    duration: "Depends on destination",
    price: "Contact for quotation",
    urgent: true,
  },
  {
    id: 3,
    title: "Helicopter Ambulance",
    description:
      "Rapid response helicopter ambulance for short-distance emergency evacuations and critical care transfers.",
    image: "/Images/helicopter-ambulance.jpg",
    icon: FaHelicopter,
    features: [
      "Emergency response under 60 minutes",
      "Ideal for remote areas",
      "Quick hospital transfers",
      "Advanced trauma support",
      "Direct landing near facilities",
    ],
    duration: "30-60 minutes",
    price: "Contact for quotation",
    urgent: true,
  },

];



const ambulanceServices = [
  {
    id: 1,
    title: "Basic Life Support (BLS) Ambulance",
    description:
      "Equipped with oxygen cylinders, first-aid kits, and trained paramedics. Ideal for non-critical patient transfers, checkups, or hospital discharges.",
    features: [
      "Oxygen supply and basic monitoring",
      "Certified driver and paramedic staff",
      "24/7 service availability",
      "GPS-enabled tracking",
    ],
    responseTime: "15–20 minutes",
    price: "Contact for quotation",

    icon: Ambulance,
  },
  {
    id: 2,
    title: "Advanced Life Support (ALS) Ambulance",
    description:
      "ICU-grade ambulance with advanced medical equipment and professional healthcare providers for critical or high-risk patients.",
    features: [
      "Ventilator and defibrillator onboard",
      "Advanced cardiac monitors",
      "Emergency medications",
      "Certified nurse and doctor assistance",
    ],
    responseTime: "10–15 minutes",
    price: "Contact for quotation",

    icon: HeartPulse,
  },
  {
    id: 3,
    title: "Neonatal Ambulance",
    description:
      "Specialized ambulance for newborns and infants requiring incubators, neonatal ventilators, and pediatric medical care during transport.",
    features: [
      "Infant incubator and ventilator",
      "Neonatal nurse and pediatrician on call",
      "Continuous temperature and oxygen monitoring",
      "Soft suspension vehicles for gentle transport",
    ],
    responseTime: "20–30 minutes",
    price: "Contact for quotation",
    icon: Thermometer,
  },
  {
    id: 4,
    title: "Cardiac Ambulance",
    description:
      "Dedicated for cardiac emergency patients with on-board ECG monitoring, defibrillator, and heart support equipment.",
    features: [
      "Cardiac monitors and ECG setup",
      "Oxygen and medication supply",
      "Trained cardiac support staff",
      "Quick access to tie-up hospitals",
    ],
    responseTime: "10–15 minutes",
    price: "Contact for quotation",
    icon: Activity,
  },
  {
    id: 5,
    title: "Mortuary Ambulance",
    description:
      "Equipped with cold storage facilities to safely transport deceased individuals over short and long distances with dignity.",
    features: [
      "Freezer box for long-distance transport",
      "24-hour service",
      "Experienced, respectful staff",
      "All legal and documentation support",
    ],
    responseTime: "20–30 minutes",
    price: "Contact for quotation",
    icon: ShieldPlus,
  },
  {
    id: 6,
    title: "Patient Transport Ambulance (PTA)",
    description:
      "Designed for non-emergency, inter-hospital or home-to-hospital transfers for stable patients requiring comfort and care.",
    features: [
      "Comfortable stretcher and seating",
      "Basic monitoring and oxygen support",
      "Certified medical attendant",
      "Affordable and reliable service",
    ],
    responseTime: "15–25 minutes",
    price: "Contact for quotation",
    icon: Stethoscope,
  },
];

const benefits = [
  {
    title: "24/7 Availability",
    description: "Immediate air evacuation support across India and abroad",
    icon: Clock,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Experienced Medical Crew",
    description: "Team of certified doctors, nurses, and paramedics onboard",
    icon: Users,
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Fully Equipped Aircrafts",
    description: "ICU-grade equipment and life-saving devices onboard",
    icon: Shield,
    color: "from-purple-500 to-violet-500",
  },
  {
    title: "Global Coverage",
    description: "International air ambulance and repatriation assistance",
    icon: Plane,
    color: "from-red-500 to-pink-500",
  },
];

export default function AirAmbulanceServices() {
  return (
   <>
  <Header />

  {/* Page Hero */}
  <PageHero
    icon={<Star className="w-6 h-6" />}
    badge="Emergency & Critical Transport"
    title="Ambulance & Air Ambulance Services"
    subtitle="Rapid Ground and Air Medical Assistance"
    description="We provide 24/7 emergency road and air ambulance services equipped with advanced medical facilities, ensuring safe and efficient patient transport locally and internationally."
    highlightedWords={["24/7", "ambulance", "safe", "efficient"]}
  />

  {/* Ground Ambulance Section */}
  <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
    <div className="container px-4 mx-auto">
      <div className="mb-16 text-center">
        <h2 className="mb-6 text-4xl font-black text-slate-900">
          Our Ground Ambulance Services
        </h2>
        <p className="max-w-3xl mx-auto text-xl text-slate-600">
          Professional and reliable emergency road transport equipped with
          modern life-saving facilities and certified paramedics.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {ambulanceServices.map((service) => (
          <div
            key={service.id}
            className="relative p-8 transition-all duration-300 transform bg-white border shadow-xl rounded-3xl hover:shadow-3xl hover:-translate-y-2 border-slate-200/50 group"
          >
            {service && (
              <div className="absolute px-4 py-1 text-sm font-bold text-white bg-red-500 rounded-full -top-3 -right-3">
                Urgent Available
              </div>
            )}

            {/* Icon Section */}
            <div className="mb-6">
              <div className="flex items-center justify-center w-full h-48 mb-4 bg-slate-100 rounded-2xl">
                <service.icon className="w-16 h-16 text-slate-400" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-2 group-hover:text-[#ee7f1a] transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-600 line-clamp-3">{service.description}</p>
            </div>

            {/* Features */}
            <div className="mb-6">
              <h4 className="mb-3 font-bold text-slate-900">What We Provide:</h4>
              <ul className="space-y-2">
                {service.features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-center space-x-2 text-sm text-slate-600"
                  >
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Details */}
            <div className="mb-6 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Response Time:</span>
                <span className="font-medium text-slate-900">
                  {/* {service.responseTime} */}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Price:</span>
                <span className="font-bold text-[#ee7f1a]">
                  {service.price}
                </span>
              </div>
            </div>

            {/* Buttons */}
            <div className="space-y-3">
              <WhatsAppButton
                testName={service.title}
                testType="ground ambulance service"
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

  {/* Air Ambulance Section */}
  <section className="py-20 bg-white">
    <div className="container px-4 mx-auto">
      <div className="mb-16 text-center">
        <h2 className="mb-6 text-4xl font-black text-slate-900">
          Our Air Ambulance Services
        </h2>
        <p className="max-w-3xl mx-auto text-xl text-slate-600">
          Swift and safe air ambulance services for critical and long-distance
          medical evacuations across India and abroad.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {airAmbulanceServices.map((service) => (
          <div
            key={service.id}
            className="relative p-8 transition-all duration-300 transform bg-white border shadow-xl rounded-3xl hover:shadow-3xl hover:-translate-y-2 border-slate-200/50 group"
          >
            {service.urgent && (
              <div className="absolute px-4 py-1 text-sm font-bold text-white bg-red-500 rounded-full -top-3 -right-3">
                Urgent Available
              </div>
            )}

            <div className="mb-6">
              <div className="flex items-center justify-center w-full h-48 mb-4 bg-slate-100 rounded-2xl">
                <service.icon className="w-16 h-16 text-slate-400" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-2 group-hover:text-[#ee7f1a] transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-600 line-clamp-3">{service.description}</p>
            </div>

            <div className="mb-6">
              <h4 className="mb-3 font-bold text-slate-900">What We Provide:</h4>
              <ul className="space-y-2">
                {service.features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-center space-x-2 text-sm text-slate-600"
                  >
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-6 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Flight Duration:</span>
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

            <div className="space-y-3">
              <WhatsAppButton
                testName={service.title}
                testType="air ambulance service"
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

  {/* FAQ Section */}
  <ServiceFAQ
    serviceId="AirAmbulance"
    serviceName="Air Ambulance"
  />

  {/* CTA */}
  <ServiceCTA
    title="Need Immediate Ambulance Assistance?"
    description="Our medical transport team is ready 24/7 to provide fast, safe, and reliable ground and air ambulance services."
    className="py-20 bg-gradient-to-r from-[#ee7f1a] via-[#525fe1] to-[#1ba3e5]"
  />

  <Footer />
</>

  );
}
