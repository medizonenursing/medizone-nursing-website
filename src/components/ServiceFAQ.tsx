"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { getServiceFaqs } from "@/data/serviceFaqs";

interface ServiceFAQProps {
  serviceId: string;
  serviceName: string;
}

export default function ServiceFAQ({
  serviceId,
  serviceName,
}: ServiceFAQProps) {
  const faqs = getServiceFaqs(serviceId);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (faqs.length === 0) return null;

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="container px-4 mx-auto">
        <div className="mb-10 sm:mb-14 text-center">
          <h2 className="mb-3 text-3xl sm:text-4xl font-black text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-xl font-medium text-slate-600 max-w-3xl mx-auto">
            Common questions about {serviceName}
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3 sm:space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            const theme = [
              {
                bg: "bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200 shadow-emerald-100/50",
                text: "text-emerald-900",
                icon: "bg-emerald-100 text-emerald-700",
                border: "border-emerald-200/50",
              },
              {
                bg: "bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 shadow-blue-100/50",
                text: "text-blue-900",
                icon: "bg-blue-100 text-blue-700",
                border: "border-blue-200/50",
              },
              {
                bg: "bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200 shadow-purple-100/50",
                text: "text-purple-900",
                icon: "bg-purple-100 text-purple-700",
                border: "border-purple-200/50",
              },
              {
                bg: "bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200 shadow-orange-100/50",
                text: "text-orange-900",
                icon: "bg-orange-100 text-orange-700",
                border: "border-orange-200/50",
              },
            ][index % 4];

            return (
              <div
                key={index}
                className={`relative rounded-2xl overflow-hidden transition-all duration-300 transform border ${
                  isOpen
                    ? `${theme.bg} shadow-md scale-[1.01] z-10`
                    : "bg-white border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300"
                }`}
              >
                <button
                  type="button"
                  className={`w-full relative z-10 flex items-center justify-between gap-4 text-left px-5 py-4 sm:px-8 sm:py-5 transition-colors group ${
                    isOpen
                      ? theme.text
                      : "text-slate-900 hover:text-[#525fe1]"
                  }`}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                >
                  <span className="text-base sm:text-lg font-bold pr-2 leading-snug">
                    {faq.question}
                  </span>
                  <div
                    className={`shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? `${theme.icon} rotate-180`
                        : "bg-slate-100 text-[#525fe1] group-hover:bg-[#525fe1]/10"
                    }`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                <div
                  className={`relative z-10 grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`px-5 pb-5 sm:px-8 sm:pb-6 text-sm sm:text-base font-medium leading-relaxed ${
                        isOpen
                          ? `text-slate-700 border-t ${theme.border} pt-4`
                          : "text-slate-600"
                      }`}
                    >
                      {faq.answer}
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
