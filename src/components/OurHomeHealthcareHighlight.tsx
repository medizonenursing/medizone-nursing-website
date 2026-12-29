import Link from "next/link";
import { Heart, Home, Bed, UserCheck } from "lucide-react";

const ITEMS = [
  {
    title: "Patient Care at Home",
    desc: "Professional nursing services and patient care at home in Lucknow and Uttar Pradesh.",
    href: "/services/patient-care-at-home",
    icon: <img src="/icons/medical-examiner.png" alt="Patient Care" className="w-11 h-11 invert brightness-0" aria-hidden />,
  },
  {
    title: "Elderly Care",
    desc: "Compassionate elderly care services and daily support for seniors.",
    href: "/services/elder-senior-citizens-caretaker",
    icon: <img src="/icons/nursing-home.png" alt="Elderly Care" className="w-11 h-11 invert brightness-0" aria-hidden />,
  },
  {
    title: "ICU Setup at Home",
    desc: "Critical care and ICU setup at home with trained nursing staff.",
    href: "/services/icu-setup-at-home",
    icon: <img src="/icons/icu.png" alt="ICU Setup" className="w-11 h-11 invert brightness-0" aria-hidden />,
  },
  {
    title: "Nursing Attendant Services",
    desc: "Qualified nursing attendants for home healthcare and recovery.",
    href: "/services/male-female-nursing-attendants",
    icon: <img src="/icons/calendar.png" alt="Nursing Attendant" className="w-11 h-11 invert brightness-0" aria-hidden />,
  },
];

export default function OurHomeHealthcareHighlight() {
  return (
    <section
      className="py-12 md:py-16 bg-gradient-to-br from-slate-50 to-blue-50/50"
      aria-labelledby="our-home-healthcare-heading"
    >
      <div className="container px-4 mx-auto">
        <h2
          id="our-home-healthcare-heading"
          className="text-2xl font-bold text-center text-slate-900 sm:text-3xl md:text-4xl mb-2"
        >
          Our Home Healthcare Services
        </h2>
        <p className="text-center text-slate-600 mb-10 max-w-2xl mx-auto text-sm sm:text-base">
          Home healthcare services and nursing services in Lucknow, Gorakhpur, Kanpur, Prayagraj, Noida, Delhi NCR, Mumbai, Bengaluru, Kolkata, Rajasthan, and Gujarat — patient
          caretaker at home, elderly care, and ICU support when you need it most.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative group rounded-3xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden bg-gradient-to-br ${[
                  "from-emerald-500 to-teal-600 shadow-emerald-500/20",
                  "from-[#525fe1] to-blue-600 shadow-blue-500/20",
                  "from-purple-500 to-violet-600 shadow-purple-500/20",
                  "from-[#ee7f1a] to-orange-600 shadow-orange-500/20"
                ][index]}`}
              >
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay"></div>

                <div className="relative w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-inner border border-white/20">
                  {Icon}
                </div>

                <div className="relative text-white">
                  <h3 className="text-xl font-bold mb-3 group-hover:text-white/90 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-white/90 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
