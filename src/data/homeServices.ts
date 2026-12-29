/**
 * Full services list shown on the home page.
 * Location detail pages reuse this so every city shows the same services.
 */
export interface HomeService {
  id: string;
  title: string;
  description: string;
  url: string;
  icon: string;
  features: string[];
}

export const homeServices: HomeService[] = [
  {
    id: "patient-care-at-home",
    title: "Patient Care At Home",
    description:
      "Professional nursing care in the comfort of your home with personalized treatment plans.",
    url: "/services/patient-care-at-home",
    icon: "Home",
    features: ["Personalized Care", "Skilled Nursing", "24/7 Monitoring"],
  },
  {
    id: "male-female-nurses",
    title: "Male/Female Nurses",
    description:
      "Skilled male and female nurses providing compassionate care tailored to patient preferences.",
    url: "/services/male-female-nurses",
    icon: "UserCheck",
    features: ["Certified Staff", "Personalized Care", "Wound Care"],
  },
  {
    id: "nursing-attendants-caregivers",
    title: "Nursing Attendants / Caregivers",
    description:
      "Professional nursing attendants for daily care, medication management, and health monitoring.",
    url: "/services/male-female-nursing-attendants",
    icon: "Users",
    features: ["Daily Living Support", "Medication Reminders", "Companionship"],
  },
  {
    id: "elderly-care-services",
    title: "Elderly Care Services",
    description:
      "Comprehensive care for senior citizens including medication management and daily assistance.",
    url: "/services/elder-senior-citizens-caretaker",
    icon: "User",
    features: ["Medication Management", "Personal Care", "Safety Monitoring"],
  },
  {
    id: "dementia-care-at-home",
    title: "Dementia Care at Home",
    description:
      "Trained caregivers for personal care, safety supervision, daily routines, and companionship for people living with dementia.",
    url: "/services/dementia-care-at-home",
    icon: "Brain",
    features: ["Safety Supervision", "Daily Routines", "Personal Care"],
  },
  {
    id: "alzheimers-care-at-home",
    title: "Alzheimer's Care at Home",
    description:
      "Specialized Alzheimer's home care with memory support, medication reminders, and a safer home environment.",
    url: "/services/alzheimers-care-at-home",
    icon: "Brain",
    features: ["Memory Support", "Home Safety", "Medication Reminders"],
  },
  {
    id: "parkinsons-care-at-home",
    title: "Parkinson's Disease Care at Home",
    description:
      "Mobility support, on-time medicines, fall prevention, and daily living assistance for Parkinson's disease at home.",
    url: "/services/parkinsons-care-at-home",
    icon: "Activity",
    features: ["On-time Medicines", "Mobility Help", "Fall Prevention"],
  },
  {
    id: "mother-baby-care",
    title: "Mother & Baby Care Services",
    description:
      "Specialized newborn and infant care with experienced pediatric nursing professionals.",
    url: "/services/baby-care-newborn",
    icon: "Baby",
    features: ["Newborn Care", "Postpartum Support", "Lactation Support"],
  },
  {
    id: "physiotherapy-rehabilitation",
    title: "Physiotherapy & Rehabilitation Services",
    description:
      "Professional physiotherapy services for rehabilitation and physical therapy needs. Comprehensive rehabilitation programs for recovery and physical therapy needs.",
    url: "/services/physiotherapy",
    icon: "Activity",
    features: ["Pain Management", "Improved Mobility", "Recovery Support"],
  },
  {
    id: "injection-iv-on-call",
    title: "Injection/IV Infusion & On-Call Services",
    description:
      "Professional injection and IV infusion services available on call for your convenience.",
    url: "/services/injection-on-call",
    icon: "Syringe",
    features: ["IV Infusion", "Vaccinations", "Professional Care"],
  },
  {
    id: "lab-tests",
    title: "Lab Tests",
    description:
      "Comprehensive laboratory testing services with home sample collection and quick results.",
    url: "/services/lab-tests",
    icon: "FlaskConical",
    features: ["Home Sample Collection", "Accurate Results", "Quick Turnaround"],
  },
  {
    id: "medical-equipment-rent-sales",
    title: "Medical Equipment Rent & Sales",
    description:
      "Rental and sales of medical equipment for home healthcare needs with professional support.",
    url: "/services/medical-equipment-rent-sale",
    icon: "Package",
    features: ["Hospital Beds", "Oxygen Equipment", "Professional Support"],
  },
  {
    id: "tracheostomy-care-nurses",
    title: "Tracheostomy Care Nurses",
    description:
      "Specialized nursing care for tracheostomy patients with experienced healthcare professionals.",
    url: "/services/tracheostomy-care-nurses",
    icon: "Wind",
    features: ["Tube Changes", "Suctioning", "Emergency Care"],
  },
  {
    id: "critical-care",
    title: "Critical Care",
    description:
      "Intensive care services for critically ill patients with advanced medical monitoring.",
    url: "/services/critical-care",
    icon: "HeartPulse",
    features: ["24/7 Monitoring", "Expert Care Team", "Emergency Response"],
  },
  {
    id: "post-operative-care",
    title: "Post Operative Care",
    description:
      "Comprehensive post-surgery care and recovery support in the comfort of your home.",
    url: "/services/post-operative-care",
    icon: "Scissors",
    features: ["Wound Care", "Recovery Monitoring", "Pain Management"],
  },
  {
    id: "pediatric-care",
    title: "Pediatric Care",
    description:
      "Specialized healthcare services for children and adolescents with pediatric expertise.",
    url: "/services/pediatric-care",
    icon: "Baby",
    features: ["Child-Friendly Care", "Growth Monitoring", "Parent Education"],
  },
  {
    id: "icu-setup-at-home",
    title: "ICU Setup at Home",
    description:
      "Complete ICU setup and monitoring services for critical care patients at home.",
    url: "/services/icu-setup-at-home",
    icon: "Monitor",
    features: ["Advanced Monitoring", "Ventilator Support", "24/7 Nursing"],
  },
  {
    id: "doctor-consultation",
    title: "Doctor Consultation",
    description:
      "Professional doctor consultations and medical advice from experienced physicians.",
    url: "/services/doctor-consultation",
    icon: "Stethoscope",
    features: ["Expert Diagnosis", "Treatment Plans", "Follow-up Care"],
  },
  {
    id: "blood-tests",
    title: "Blood Tests",
    description:
      "Comprehensive blood analysis including CBC, lipid profile, diabetes screening, and more.",
    url: "/services/lab-tests",
    icon: "Droplet",
    features: ["CBC & Profiles", "Home Collection", "Fast Reports"],
  },
  {
    id: "urine-tests",
    title: "Urine Tests",
    description:
      "Urine analysis for kidney function, diabetes, and urinary tract infections.",
    url: "/services/lab-tests",
    icon: "Droplets",
    features: ["Kidney Function", "UTI Screening", "Home Collection"],
  },
  {
    id: "cardiac-tests",
    title: "Cardiac Tests",
    description:
      "Heart health screening and monitoring tests for cardiovascular health.",
    url: "/services/lab-tests",
    icon: "HeartPulse",
    features: ["Heart Screening", "Monitoring Tests", "Expert Review"],
  },
  {
    id: "microbiology-tests",
    title: "Microbiology Tests",
    description:
      "Bacterial and viral infection detection through various diagnostic methods.",
    url: "/services/lab-tests",
    icon: "Microscope",
    features: ["Infection Detection", "Accurate Results", "Home Collection"],
  },
  {
    id: "wound-bed-sore-dressing",
    title: "Wound & Bed Sore Dressing",
    description:
      "Professional wound care and bed sore treatment by certified nurses. We provide sterile dressing changes, wound assessment, and infection prevention.",
    url: "/services/on-call-services",
    icon: "ShieldAlert",
    features: ["Sterile Dressing", "Wound Assessment", "Infection Prevention"],
  },
  {
    id: "injection-drip-service",
    title: "Injection & Drip Service",
    description:
      "Safe administration of injections, IV drips, and medication delivery at home. Our qualified nurses ensure proper technique and patient comfort.",
    url: "/services/on-call-services",
    icon: "Syringe",
    features: ["IV Drips", "Safe Technique", "At-Home Care"],
  },
  {
    id: "tracheostomy-tube-change",
    title: "Tracheostomy Tube Change",
    description:
      "Expert tracheostomy care including tube changes, cleaning, and maintenance. Our specialized nurses ensure patient safety and comfort.",
    url: "/services/on-call-services",
    icon: "Heart",
    features: ["Tube Changes", "Cleaning", "Patient Safety"],
  },
  {
    id: "ryles-tube-change",
    title: "Ryle's Tube Change",
    description:
      "Professional nasogastric tube insertion and replacement services. We ensure proper placement and patient comfort during the procedure.",
    url: "/services/on-call-services",
    icon: "Stethoscope",
    features: ["Proper Placement", "Replacement", "Patient Comfort"],
  },
  {
    id: "urine-catheter-change",
    title: "Urine Catheter Change",
    description:
      "Sterile urinary catheter insertion and replacement services. Our nurses ensure proper technique and infection prevention.",
    url: "/services/on-call-services",
    icon: "Zap",
    features: ["Sterile Technique", "Replacement", "Infection Prevention"],
  },
  {
    id: "cannulation-insertion",
    title: "Cannulation Insertion",
    description:
      "Professional IV cannula insertion for medication administration and fluid therapy. We ensure minimal discomfort and proper placement.",
    url: "/services/on-call-services",
    icon: "Syringe",
    features: ["IV Cannula", "Fluid Therapy", "Minimal Discomfort"],
  },
];
