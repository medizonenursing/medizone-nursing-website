import React from "react";

const hospitals = [
  { name: "King George Medical University", logo: "/hospital/kgmu-logo.png", location: "Lucknow", type: "Government" },
  { name: "Sanjay Gandhi Postgraduate Institute", logo: "/hospital/sanjay-gandhi-postgraduate-institute.jpg", location: "Lucknow", type: "Government" },
  { name: "Dr. Ram Manohar Lohia Institute", logo: "/hospital/rml-logo.png", location: "Lucknow", type: "Government" },
  { name: "Apollo Hospitals", logo: "/hospital/apollo-hospitals.jpg", location: "Lucknow", type: "Private" },
  { name: "Max Hospitals", logo: "/hospital/max-hospitals.png", location: "Lucknow", type: "Private" },
  { name: "Fortis Healthcare", logo: "/hospital/fortis-healthcare.png", location: "Lucknow", type: "Private" },
  { name: "Medanta", logo: "/hospital/medanta.png", location: "Lucknow", type: "Private" },
  { name: "Manipal Hospitals", logo: "/hospital/manipal-hospitals.png", location: "Lucknow", type: "Private" },
  { name: "Gorakhpur Medical College", logo: "/hospital/gorakhpur-medical-college.png", location: "Gorakhpur", type: "Medical College" },
  { name: "Ganesh Shankar Vidyarthi Memorial Medical College", logo: "/hospital/gsvm-medical-college.png", location: "Kanpur", type: "Medical College" },
  { name: "Motilal Nehru Medical College", logo: "/hospital/motilal-nehru-medical-college.jpg", location: "Allahabad", type: "Medical College" },
  { name: "Government Medical College", logo: "/hospital/government-medical-college.png", location: "Noida", type: "Medical College" },
];

const MobileHospitalMarquee = () => {
  // Duplicate the hospitals array to create seamless loop
  const duplicatedHospitals = [...hospitals, ...hospitals];

  return (
    <div className="relative overflow-hidden md:hidden">
      <div className="flex gap-4 animate-scroll w-max  scroll" >
        {duplicatedHospitals.map((hospital, index) => (
         <div
        key={index}
        className="flex-shrink-0 w-40 p-4 text-center bg-white shadow-md rounded-xl"
      >
        <img
          src={hospital.logo}
          alt={hospital.name}
          className="object-contain w-12 h-12 mx-auto mb-2"
        />
        <h3 className="text-sm font-semibold">{hospital.name}</h3>
        <p className="text-xs text-gray-500">{hospital.location}</p>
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
};

export default MobileHospitalMarquee;