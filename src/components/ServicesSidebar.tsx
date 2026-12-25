"use client";

import { Stethoscope, ArrowRight } from "lucide-react";
import { services, getCurrentService } from "@/data/services";
import { usePathname } from "next/navigation";

interface ServicesSidebarProps {
  currentServiceId?: string;
}

const ServicesSidebar = ({ currentServiceId }: ServicesSidebarProps) => {
  const pathname = usePathname();
  const currentService = currentServiceId
    ? services.find((s) => s.id === currentServiceId)
    : getCurrentService(pathname);

  return (
    <div className="space-y-8">
      {/* Services List */}
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200/50">
        <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center space-x-3">
          <Stethoscope className="w-6 h-6 text-[#1ba3e5]" />
          <span>Our Services</span>
        </h3>
        <div className="space-y-3">
          {services.map((service, idx) => {
            const isActive = currentService?.id === service.id;

            return (
              <a
                key={idx}
                href={service.url}
                className={`flex items-center justify-between p-3 rounded-2xl transition-colors group cursor-pointer ${
                  isActive
                    ? "bg-[#1ba3e5] text-white"
                    : "hover:bg-slate-50 text-slate-700"
                }`}
              >
                <span className={`font-medium ${isActive ? "text-white" : ""}`}>
                  {service.title}
                </span>
                <ArrowRight
                  className={`w-4 h-4 transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-slate-400 group-hover:text-[#1ba3e5]"
                  }`}
                />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ServicesSidebar;
