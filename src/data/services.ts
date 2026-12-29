export interface Service {
  id: string;
  title: string;
  url: string;
  description: string;
  icon: string;
  color: string;
  popular?: boolean;
  features: string[];
}

export const services: Service[] = [
  {
    id: "patient-care-at-home",
    title: "Patient Care At Home",
    url: "/services/patient-care-at-home",
    description:
      "Patient care at home is an increasingly popular option for individuals who require medical attention but prefer the comfort and familiarity of their own home.",
    icon: "Users",
    color: "bg-emerald-500",
    popular: true,
    features: [
      "Personalized Care",
      "Medication Management",
      "Skilled Nursing Care",
      "Rehabilitation & Therapy",
      "Palliative Care",
      "24/7 Monitoring",
    ],
  },
  {
    id: "male-female-nurses",
    title: "Male/Female Nurses",
    url: "/services/male-female-nurses",
    description:
      "Male and female nurses are specially trained, playing a vital role in providing comprehensive care to patients. They possess a unique skill and compassionate approach, supporting the recovery process.",
    icon: "Heart",
    color: "bg-blue-500",
    features: [
      "Continuity of Care",
      "Personalized Care Plans",
      "Medication Management",
      "Wound Care",
      "IV Therapy",
      "Certified Staff",
    ],
  },
  {
    id: "male-female-nursing-attendants",
    title: "Male/Female Nursing Attendants",
    url: "/services/male-female-nursing-attendants",
    description:
      "Male and female nursing attendants provide essential care and support to individuals in need. They offer a wide range of services, ensuring patient comfort, safety, and well-being.",
    icon: "Shield",
    color: "bg-purple-500",
    features: [
      "Personal Care",
      "Mobility Assistance",
      "Medication Reminders",
      "Companionship",
      "Light Housekeeping",
      "Daily Living Support",
    ],
  },
  {
    id: "elder-senior-citizens-caretaker",
    title: "Elder/Old & Senior Citizens Caretaker Services",
    url: "/services/elder-senior-citizens-caretaker",
    description:
      "Elder caretaker services provide vital support to older adults, ensuring their well-being and comfort. These services encompass personal care, medication management, and emotional support.",
    icon: "UserCheck",
    color: "bg-orange-500",
    features: [
      "Medication Management",
      "Nutritional Support",
      "Monitoring Health",
      "Personal Care",
      "Companionship",
      "Safety Monitoring",
    ],
  },
  {
    id: "dementia-care-at-home",
    title: "Dementia Care at Home",
    url: "/services/dementia-care-at-home",
    description:
      "Trained caregivers support people living with dementia with personal care, safety supervision, daily routines, and companionship at home.",
    icon: "Brain",
    color: "bg-indigo-500",
    features: [
      "Personal Care",
      "Safety Supervision",
      "Daily Routines",
      "Medication Reminders",
      "Companionship",
      "Mobility Support",
    ],
  },
  {
    id: "alzheimers-care-at-home",
    title: "Alzheimer's Care at Home",
    url: "/services/alzheimers-care-at-home",
    description:
      "Specialized Alzheimer's home care for memory support, medication reminders, wandering supervision, and a safer home environment.",
    icon: "Brain",
    color: "bg-violet-600",
    features: [
      "Memory Support",
      "Medication Reminders",
      "Home Safety",
      "Wandering Supervision",
      "Personal Care",
      "Family Guidance",
    ],
  },
  {
    id: "parkinsons-care-at-home",
    title: "Parkinson's Disease Care at Home",
    url: "/services/parkinsons-care-at-home",
    description:
      "Home nursing and caregiver support for Parkinson's disease, including on-time medicines, mobility help, fall prevention, and daily living assistance.",
    icon: "Activity",
    color: "bg-amber-600",
    features: [
      "On-time Medicines",
      "Mobility Assistance",
      "Fall Prevention",
      "Personal Care",
      "Physiotherapy Support",
      "Meal Assistance",
    ],
  },
  {
    id: "physiotherapy",
    title: "Physiotherapy Services",
    url: "/services/physiotherapy",
    description:
      "Physiotherapy services are vital for individuals seeking to improve their physical function, reduce pain, and enhance overall mobility. They include a wide range of exercises, manual therapy, and education.",
    icon: "Activity",
    color: "bg-green-500",
    features: [
      "Improved Mobility",
      "Pain Management",
      "Chronic Pain Management",
      "Post-Surgical Rehab",
      "Sports Injury Rehab",
      "Recovery Support",
    ],
  },
  {
    id: "ayahs-baby-elder-care",
    title: "Ayahs for Baby/Elder Care",
    url: "/services/ayahs-baby-elder-care",
    description:
      "Ayahs, also known as nannies or caregivers, provide essential care and support for both babies and elderly individuals. They offer a wide range of services, ensuring optimal care, safety, and companionship.",
    icon: "Heart",
    color: "bg-pink-500",
    features: [
      "Personalized Care",
      "Feeding & Diapering",
      "Improved Well-Being",
      "Safety & Supervision",
      "Companionship",
      "Child & Elder Care",
    ],
  },
  {
    id: "baby-care-newborn",
    title: "Mother Care & New Born Baby Care",
    url: "/services/baby-care-newborn",
    description:
      "Mother care and newborn baby care services provide essential support to new mothers and their infants. These services ensure the well-being of both, including feeding, bathing, and monitoring their health and safety.",
    icon: "Baby",
    color: "bg-red-500",
    features: [
      "Newborn Baby Care",
      "Feeding & Diapering",
      "Quality Sleep for Parents",
      "Postpartum Support",
      "Lactation Support",
      "Development Monitoring",
    ],
  },
  {
    id: "tracheostomy-care-nurses",
    title: "Tracheostomy Care Nurses",
    url: "/services/tracheostomy-care-nurses",
    description:
      "Tracheostomy care nurses are highly skilled medical professionals specializing in the care of patients with tracheostomies. They provide comprehensive support, ensuring patient comfort and safety.",
    icon: "Users",
    color: "bg-orange-500",
    features: [
      "Tracheostomy Tube Changes",
      "Wound Care",
      "Suctioning",
      "Ventilator Management",
      "Emergency Care",
      "Family Education",
    ],
  },
  {
    id: "injection-on-call",
    title: "Injection on Call",
    url: "/services/injection-on-call",
    description:
      "Injection on call is a convenient healthcare service where trained medical professionals administer injections at your home or preferred location. This service ensures timely and safe administration for individuals requiring various types of injections.",
    icon: "Syringe",
    color: "bg-blue-500",
    features: [
      "Intramuscular Injections",
      "Subcutaneous Injections",
      "Intravenous Injections",
      "Vaccinations",
      "Insulin Injections",
      "Professional Care",
    ],
  },
  {
    id: "medical-equipment-rent-sale",
    title: "Medical Equipment on Rent & Sale",
    url: "/services/medical-equipment-rent-sale",
    description:
      "Comprehensive medical equipment rental and sale services providing access to quality healthcare devices for home use with professional support and maintenance.",
    icon: "Package",
    color: "bg-teal-500",
    features: [
      "Hospital Beds",
      "Wheelchairs",
      "Oxygen Equipment",
      "Monitoring Devices",
      "Home Care Supplies",
      "Professional Support",
    ],
  },
  {
    id: "lab-tests",
    title: "Lab Tests",
    url: "/services/lab-tests",
    description:
      "Professional laboratory testing services at home with accurate sample collection and timely results for comprehensive health monitoring.",
    icon: "Activity",
    color: "bg-yellow-500",
    features: [
      "Home Sample Collection",
      "Wide Test Range",
      "Accurate Results",
      "Quick Turnaround",
      "Online Reports",
      "Professional Staff",
    ],
  },
  {
    id: "critical-care",
    title: "Critical Care",
    url: "/services/critical-care",
    description:
      "Specialized critical care services with experienced healthcare professionals providing intensive care support for patients with serious medical conditions.",
    icon: "Shield",
    color: "bg-red-600",
    features: [
      "24/7 Monitoring",
      "Specialized Equipment",
      "Expert Care Team",
      "Emergency Response",
      "Family Support",
      "Intensive Care",
    ],
  },
  {
    id: "post-operative-care",
    title: "Post Operative Care",
    url: "/services/post-operative-care",
    description:
      "Comprehensive post-operative care services ensuring proper recovery, wound management, and rehabilitation support after surgical procedures.",
    icon: "Users",
    color: "bg-violet-500",
    features: [
      "Wound Care",
      "Recovery Monitoring",
      "Medication Management",
      "Physical Therapy",
      "Pain Management",
      "Family Education",
    ],
  },
  {
    id: "pediatric-care",
    title: "Pediatric Care",
    url: "/services/pediatric-care",
    description:
      "Specialized pediatric care services for children of all ages, providing age-appropriate medical care and support in the comfort of home.",
    icon: "Baby",
    color: "bg-cyan-500",
    features: [
      "Child-Friendly Care",
      "Growth Monitoring",
      "Vaccination Support",
      "Parent Education",
      "Emergency Care",
      "Development Support",
    ],
  },
  {
    id: "rehabilitation-services",
    title: "Rehabilitation Services",
    url: "/services/rehabilitation-services",
    description:
      "Comprehensive rehabilitation services including physical therapy, occupational therapy, and speech therapy to help patients regain independence.",
    icon: "Activity",
    color: "bg-emerald-600",
    features: [
      "Physical Therapy",
      "Occupational Therapy",
      "Speech Therapy",
      "Mobility Training",
      "Home Modifications",
      "Independence Support",
    ],
  },
  {
    id: "icu-setup-at-home",
    title: "ICU Setup at Home",
    url: "/services/icu-setup-at-home",
    description:
      "Professional ICU setup services at home providing intensive care unit level monitoring and support for patients requiring critical care.",
    icon: "Home",
    color: "bg-purple-600",
    features: [
      "Advanced Monitoring",
      "Ventilator Support",
      "24/7 Nursing",
      "Emergency Equipment",
      "Family Training",
      "Critical Care",
    ],
  },
  {
    id: "doctor-consultation",
    title: "Doctor Consultation",
    url: "/services/doctor-consultation",
    description:
      "Professional doctor consultation services at home providing expert medical advice, diagnosis, and treatment plans for various health conditions.",
    icon: "Stethoscope",
    color: "bg-indigo-500",
    features: [
      "Expert Diagnosis",
      "Treatment Plans",
      "Health Monitoring",
      "Prescription Management",
      "Follow-up Care",
      "Medical Advice",
    ],
  },
];

// Helper function to get service by ID
export const getServiceById = (id: string): Service | undefined => {
  return services.find((service) => service.id === id);
};

// Helper function to get service by URL
export const getServiceByUrl = (url: string): Service | undefined => {
  return services.find((service) => service.url === url);
};

// Helper function to get current service from pathname
export const getCurrentService = (pathname: string): Service | undefined => {
  return services.find((service) => pathname.startsWith(service.url));
};
