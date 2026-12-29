"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

const FAQ_ITEMS = [
  {
    q: "What services do you provide?",
    a: "We provide a wide range of home healthcare services including nursing care, patient care, elderly care, ICU setup, physiotherapy, and medical equipment support.",
  },
  {
    q: "Do you provide 24/7 nursing care?",
    a: "Yes, we provide 24/7 nursing care based on the patient's needs and medical requirements.",
  },
  {
    q: "Are your nurses certified?",
    a: "Yes, all our nurses and caregivers are trained, experienced, and certified professionals.",
  },
  {
    q: "Which cities do you serve?",
    a: "We provide services in Lucknow, Gorakhpur, Kanpur, Prayagraj, Noida, Delhi-NCR and other major cities.",
  },
];

export default function HomeFaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      className="relative py-16 md:py-24 bg-gradient-to-b from-white to-slate-50 overflow-hidden"
      aria-labelledby="home-faq-heading"
    >
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#525fe1]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#ee7f1a]/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

      <div className="container relative z-10 px-4 mx-auto max-w-4xl">
        <div className="mb-16 text-center">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#525fe1]/10 to-[#ee7f1a]/10 px-6 py-3 rounded-full text-sm font-bold text-[#525fe1] mb-6 border border-[#525fe1]/20 shadow-sm">
            <span className="text-xl">✨</span>
            <span>Have Questions?</span>
          </div>
          <h2
            id="home-faq-heading"
            className="mb-6 text-3xl font-black leading-tight text-slate-900 md:text-4xl lg:text-5xl"
          >
            Frequently Asked Questions
          </h2>
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            Trusted home healthcare and professional nursing services for families seeking patient care at home in Lucknow, Gorakhpur, Kanpur, Greater Noida, Faridabad, Gurugram, Dehradun, Mohali, Chandigarh, Nagpur, Mumbai, Bengaluru, Chennai, Hyderabad, Pune & across Uttar Pradesh, Haryana, Punjab, Maharashtra, and India.
          </p>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = open === i;
            const theme = [
              { bg: "bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200 shadow-emerald-100/50", text: "text-emerald-900", icon: "bg-emerald-100 text-emerald-700", border: "border-emerald-200/50" },
              { bg: "bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 shadow-blue-100/50", text: "text-blue-900", icon: "bg-blue-100 text-blue-700", border: "border-blue-200/50" },
              { bg: "bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200 shadow-purple-100/50", text: "text-purple-900", icon: "bg-purple-100 text-purple-700", border: "border-purple-200/50" },
              { bg: "bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200 shadow-orange-100/50", text: "text-orange-900", icon: "bg-orange-100 text-orange-700", border: "border-orange-200/50" }
            ][i % 4];

            return (
              <div
                key={i}
                className={`relative rounded-2xl overflow-hidden transition-all duration-300 transform border ${isOpen
                    ? `${theme.bg} shadow-md scale-[1.01] z-10`
                    : "bg-white border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300"
                  }`}
              >
                <button
                  type="button"
                  className={`w-full relative z-10 flex items-center justify-between gap-4 text-left px-6 py-5 sm:px-8 sm:py-6 transition-colors group ${isOpen ? theme.text : "text-slate-900 hover:text-[#525fe1]"
                    }`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  id={`faq-q-${i}`}
                  aria-controls={`faq-a-${i}`}
                >
                  <span className="text-lg sm:text-xl font-bold pr-2 leading-tight">{item.q}</span>
                  <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen
                      ? `${theme.icon} rotate-180`
                      : "bg-slate-100 text-[#525fe1] group-hover:bg-[#525fe1]/10"
                    }`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className={`relative z-10 grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                >
                  <div className="overflow-hidden">
                    <div className={`px-6 pb-6 sm:px-8 sm:pb-8 text-base sm:text-lg font-medium leading-relaxed ${isOpen ? `text-slate-700 border-t ${theme.border} pt-5` : "text-slate-600"
                      }`}>
                      {item.a}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function homeFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}
