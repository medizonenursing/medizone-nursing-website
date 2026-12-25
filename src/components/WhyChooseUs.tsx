import React from "react";
import {
  CheckCircle,
  Star,
  Shield,
  Users,
  Clock,
  Heart,
  Award,
  Zap,
  Target,
  Stethoscope,
  Phone,
  MapPin,
} from "lucide-react";

const WhyChooseUs: React.FC = () => {
  const reasons = [
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Certified Professionals",
      description:
        "All our Healthcare professionals like Nurses, Caretakers, Ayahs Doctors,& Physiotherapists are licensed, certified, and undergo continuous training",
      color: "text-[#1ba3e5]",
      bgColor: "bg-[#1ba3e5]",
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "Personalized Care",
      description:
        "Customized care plans tailored to each patient's and elder's specific needs.",
      color: "text-[#ee7f1a]",
      bgColor: "bg-[#ee7f1a]",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Insurance & Safety",
      description:
        "Fully insured services with comprehensive safety protocols.",
      color: "text-[#525fe1]",
      bgColor: "bg-[#525fe1]",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "24/7 Availability",
      description:
        "Round-the-clock services with emergency response capabilities.",
      color: "text-[#1ba3e5]",
      bgColor: "bg-[#1ba3e5]",
    },
  ];

  return (
    <section className="relative py-10 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container px-4 mx-auto">
        <div className="mb-16 text-center">
          <div className="inline-flex items-center space-x-2 bg-[#525fe1]/10 px-6 py-3 rounded-full text-sm font-semibold text-[#525fe1] mb-6">
            <Award className="w-5 h-5" />
            <span>Why Choose Us</span>
          </div>
          <h2 className="mb-6 text-4xl font-bold leading-tight text-gray-900 lg:text-6xl">
            Trusted by
            <span className="block text-[#525fe1]">Thousands</span>
          </h2>
          <p className="max-w-2xl mx-auto text-xl text-gray-600">
            Experience healthcare excellence with our proven track record
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => (
            <div key={index} className="text-center group">
              <div className="relative mb-6">
                <div
                  className={`${reason.bgColor} w-20 h-20 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  <div className="text-white">{reason.icon}</div>
                </div>
              </div>
              <h3 className="mb-3 text-xl font-bold text-gray-900">
                {reason.title}
              </h3>
              <p className="leading-relaxed text-gray-600">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
