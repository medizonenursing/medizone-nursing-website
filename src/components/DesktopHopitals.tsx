"use client";
import React from "react";

type Hospital = {
  name: string;
  logo: string;
  location: string;
  type: string;
};

const Hospitals: Hospital[] = [
  { name: "King George Medical University", logo: "/hospital/kgmu-logo.png", location: "Lucknow", type: "Government" },
  { name: "Sanjay Gandhi Postgraduate Institute", logo: "/hospital/sanjay-gandhi-postgraduate-institute.jpg", location: "Lucknow", type: "Government" },
  { name: "Dr. Ram Manohar Lohia Institute", logo: "/hospital/rml-logo.png", location: "Lucknow", type: "Government" },
  { name: "Apollo Hospitals", logo: "/hospital/apollo-hospitals.jpg", location: "Lucknow", type: "Private" },
  { name: "Max Hospitals", logo: "/hospital/max-hospitals.png", location: "Lucknow", type: "Private" },
  { name: "Fortis Healthcare", logo: "/hospital/fortis-healthcare.png", location: "Lucknow", type: "Private" },
  { name: "Medanta", logo: "/hospital/medanta.png", location: "Lucknow", type: "Private" },
  { name: "Manipal Hospitals", logo: "/hospital/manipal-hospitals.png", location: "Lucknow", type: "Private" },
  { name: "Gorakhpur Medical College", logo: "/hospital/gorakhpur-medical-college.png", location: "Gorakhpur", type: "Medical College" },
  { name: "Motilal Nehru Medical College", logo: "/hospital/motilal-nehru-medical-college.jpg", location: "Allahabad", type: "Medical College" },
  { name: "Government Medical College", logo: "/hospital/government-medical-college.png", location: "Noida", type: "Medical College" },
  { name: "KGMU Trauma Center", logo: "/hospital/kgmu-trauma-center.jpg", location: "Lucknow", type: "Specialty" },
  { name: "SGPGI Cardiology", logo: "/hospital/sgpgi-cardiology.jpg", location: "Lucknow", type: "Specialty" },
  { name: "RML Hospital", logo: "/hospital/rml-logo.png", location: "Lucknow", type: "Government" },
  
];

// Repeat hospitals for infinite marquee
const scrollingList = [...Hospitals, ...Hospitals];

export default function HospitalCards() {
  return (
    <div className="relative hidden w-full overflow-x-auto md:block scroll-hide no-scrollbar">
      <div className="flex gap-6 truncate animate-scroll lg:gap-8 w-max">
        {scrollingList.map((hospital, index) => (
         
         <div
                      key={index}
                      className="group flex-shrink-0 bg-white rounded-2xl p-4 lg:p-6 shadow-lg border border-slate-200/50 min-w-[240px] lg:min-w-[280px] hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                    >
                      <div className="text-center">
                        <div className="flex items-center justify-center w-16 h-16 mx-auto mb-3 transition-transform duration-300 bg-white border shadow-lg lg:w-20 lg:h-20 rounded-2xl lg:mb-4 group-hover:scale-110 border-slate-200/50">
                          <img
                            src={hospital.logo}
                            alt={hospital.name}
                            className="object-contain w-12 h-12 lg:w-16 lg:h-16"
                            onError={(e) => {
                              // Fallback to text if image doesn't exist
                              const target = e.target as HTMLImageElement;
                              target.style.display = "none";
                              const parent = target.parentElement;
                              if (parent) {
                                parent.innerHTML = `<span class="text-lg lg:text-2xl font-bold text-[#525fe1]">${hospital.name
                                  .split(" ")
                                  .map((word) => word[0])
                                  .join("")
                                  .substring(0, 4)}</span>`;
                              }
                            }}
                          />
                        </div>
                        <h3 className="mb-2 text-sm lg:text-lg font-bold text-slate-900 group-hover:text-[#525fe1] transition-colors leading-tight">
                          {hospital.name}
                        </h3>
                        <p className="mb-2 text-xs font-medium lg:text-sm text-slate-600">
                          {hospital.location}
                        </p>
                        <div className="inline-flex items-center px-2 lg:px-3 py-1 text-xs font-bold text-[#525fe1] bg-[#525fe1]/10 border border-[#525fe1]/20 rounded-full">
                          {hospital.type}
                        </div>
                      </div>
                    </div> 
        ))}
      </div>

      <style jsx>{`
    @keyframes scroll {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX(-100%);
      }
    }
    .animate-scroll {
      animation: scroll 40s linear infinite;
      display: flex;
      will-change: transform;
    }
    /* Hide scrollbar for clean UI */
    .scrollbar-hide::-webkit-scrollbar {
      display: none;
    }
    .scrollbar-hide {
      -ms-overflow-style: none; /* IE and Edge */
      scrollbar-width: none; /* Firefox */
    }
  `}</style>

    </div>
  );
}
