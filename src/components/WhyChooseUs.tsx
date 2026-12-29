import React from "react";
import { CheckCircle, Award } from "lucide-react";

const REASONS = [
  {
    title: "24/7 professional nursing care",
    description:
      "Round-the-clock home healthcare services and nursing services when your family needs them most.",
  },
  {
    title: "Certified and experienced staff",
    description:
      "Patient care at home delivered by trained nurses and caregivers across Lucknow healthcare service areas.",
  },
  {
    title: "Affordable services",
    description:
      "Quality nursing services and elderly care plans designed to fit your budget.",
  },
  {
    title: "Quick response",
    description:
      "Fast coordination for urgent patient care at home and medical support in Uttar Pradesh.",
  },
];

const WhyChooseUs: React.FC = () => {
  return (
    <section
      className="relative py-10 bg-gradient-to-br from-gray-50 to-blue-50"
      aria-labelledby="why-choose-medizone-heading"
    >
      <div className="container px-4 mx-auto">
        <div className="mb-16 text-center">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#525fe1]/10 to-[#ee7f1a]/10 px-6 py-3 rounded-full text-sm font-bold text-[#525fe1] mb-6 border border-[#525fe1]/20 shadow-sm">
            <Award className="w-5 h-5" aria-hidden />
            <span>Why Choose Us</span>
          </div>
          <h2
            id="why-choose-medizone-heading"
            className="mb-6 text-3xl font-black leading-tight text-slate-900 md:text-4xl lg:text-5xl"
          >
            Why Choose Medizone Nursing Services?
          </h2>
          <p className="max-w-3xl mx-auto text-lg md:text-lg text-slate-600 font-medium leading-relaxed">
            Providing trusted home healthcare and professional nursing services for families in need of compassionate in-home patient care across Lucknow, Gorakhpur, Kanpur, Prayagraj, Noida, Delhi NCR, Mumbai, Bengaluru, Kolkata, Rajasthan, and Gujarat.
          </p>
        </div>

        <div className="grid gap-6 md:gap-8 md:grid-cols-2 max-w-5xl mx-auto">
          {REASONS.map((reason, index) => (
            <div
              key={index}
              className={`relative flex gap-5 p-6 sm:p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden group bg-gradient-to-br ${[
                "from-emerald-500 to-teal-600 shadow-emerald-500/20",
                "from-[#525fe1] to-blue-600 shadow-blue-500/20",
                "from-purple-500 to-violet-600 shadow-purple-500/20",
                "from-[#ee7f1a] to-orange-600 shadow-orange-500/20"
              ][index]}`}
            >
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay"></div>

              <div className="relative shrink-0 w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-inner border border-white/20">
                <CheckCircle className="w-7 h-7" aria-hidden />
              </div>

              <div className="relative text-white">
                <h3 className="mb-3 text-xl font-bold group-hover:text-white/90 transition-colors duration-300">
                  {reason.title}
                </h3>
                <p className="leading-relaxed text-white/90 text-sm sm:text-base font-medium">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
