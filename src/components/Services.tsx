import React from "react";
import Link from "next/link";
import {
  Heart,
  Home,
  Stethoscope,
  Pill,
  Users,
  Baby,
  Activity,
  Clock,
  ArrowRight,
  Shield,
  Star,
  CheckCircle,
  Award,
  Zap,
  Syringe,
  Microscope,
  Bed,
  Thermometer,
  Brain,
  Eye,
  Bone,
  UserCheck,
  Monitor,
  Phone,
  MapPin,
  UserCheck2,
  ShieldAlert,
  SyringeIcon,
  HeartIcon,
  StethoscopeIcon,
  ZapIcon,
  Droplets,
 
} from "lucide-react";


const Services: React.FC = () => {
  const services = [
    {
      icon:  <Heart className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Patient Care At Home",
      description:
        "Professional nursing care in the comfort of your home with personalized treatment plans.",
      color: "text-[#1ba3e5]",
      bgColor: "bg-[#1ba3e5]/10",
      link: "/services/patient-care-at-home",
    },
    {
      icon: <Home className="w-6 h-6 text-blue-500" />,
      title: "Male/Female Nurses",
      description:
        "Skilled male and female nurses providing compassionate care tailored to patient preferences.",
      color: "text-[#ee7f1a]",
      bgColor: "bg-[#ee7f1a]/10",
      link: "/services/male-female-nurses",
    },
    {
      icon: <Stethoscope className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Nursing Attendants/ Caregivers",
      description:
        "Professional nursing attendants for daily care, medication management, and health monitoring.",
      color: "text-[#525fe1]",
      bgColor: "bg-[#525fe1]/10",
      link: "/services/male-female-nursing-attendants",
    },
    {
      icon: <Pill className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Elderly Care Services",
      description:
        "Comprehensive care for senior citizens including medication management and daily assistance.",
      color: "text-[#1ba3e5]",
      bgColor: "bg-[#1ba3e5]/10",
      link: "/services/elder-senior-citizens-caretaker",
    },
    {
      icon: <Baby className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Mother & Baby Care Services",
      description:
        "Specialized newborn and infant care with experienced pediatric nursing professionals.",
      color: "text-[#ee7f1a]",
      bgColor: "bg-[#ee7f1a]/10",
      link: "/services/baby-care-newborn",
    },
    {
      icon: <Activity className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Physiotherapy & Rehabilitation Services",
      description:
        "Professional physiotherapy services for rehabilitation and physical therapy needs. Comprehensive rehabilitation programs for recovery and physical therapy needs.",
      color: "text-[#525fe1]",
      bgColor: "bg-[#525fe1]/10",
      link: "/services/physiotherapy",
    },
    {
      icon: <Zap className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Injection/IV Infusion & more on Call Services",
      description:
        "Professional injection and IV infusion services available on call for your convenience.",
      color: "text-[#1ba3e5]",
      bgColor: "bg-[#1ba3e5]/10",
      link: "/services/injection-on-call",
    },
    {
      icon: <Shield className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Lab Tests",
      description:
        "Comprehensive laboratory testing services with home sample collection and quick results.",
      color: "text-[#ee7f1a]",
      bgColor: "bg-[#ee7f1a]/10",
      link: "/services/lab-tests",
    },
    {
      icon: <Award className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Medical Equipments Rent & Sales",
      description:
        "Rental and sales of medical equipment for home healthcare needs with professional support.",
      color: "text-[#525fe1]",
      bgColor: "bg-[#525fe1]/10",
      link: "/services/medical-equipment-rent-sale",
    },
    {
      icon: <Syringe className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Tracheostomy Care Nurses",
      description:
        "Specialized nursing care for tracheostomy patients with experienced healthcare professionals.",
      color: "text-[#1ba3e5]",
      bgColor: "bg-[#1ba3e5]/10",
      link: "/services/tracheostomy-care-nurses",
    },
    {
      icon: <Microscope className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Critical Care",
      description:
        "Intensive care services for critically ill patients with advanced medical monitoring.",
      color: "text-[#ee7f1a]",
      bgColor: "bg-[#ee7f1a]/10",
      link: "/services/critical-care",
    },
    {
      icon: <Bed className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Post Operative Care",
      description:
        "Comprehensive post-surgery care and recovery support in the comfort of your home.",
      color: "text-[#525fe1]",
      bgColor: "bg-[#525fe1]/10",
      link: "/services/post-operative-care",
    },
    {
      icon: <Baby className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Pediatric Care",
      description:
        "Specialized healthcare services for children and adolescents with pediatric expertise.",
      color: "text-[#1ba3e5]",
      bgColor: "bg-[#1ba3e5]/10",
      link: "/services/pediatric-care",
    },   
    {
      icon: <Monitor className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "ICU Setup at Home",
      description:
        "Complete ICU setup and monitoring services for critical care patients at home.",
      color: "text-[#525fe1]",
      bgColor: "bg-[#525fe1]/10",
      link: "/services/icu-setup-at-home",
    },
    {
      icon: <UserCheck2 className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Doctor Consultation",
      description:
        "Professional doctor consultations and medical advice from experienced physicians.",
      color: "text-[#1ba3e5]",
      bgColor: "bg-[#1ba3e5]/10",
      link: "/services/doctor-consultation",
    },









     {
      icon: <Activity className="w-10 h-10" />,
      title: "Blood Tests",
      description:
        "Comprehensive blood analysis including CBC, lipid profile, diabetes screening, and more.",
      color: "text-[#1ba3e5]",
      bgColor: "bg-[#1ba3e5]/10",
      link: "/services/doctor-consultation",
    },
    {
      icon: <Droplets  className="w-10 h-10" />,
      title: "Urine Tests",
      description:
        "Urine analysis for kidney function, diabetes, and urinary tract infections.",
      color: "text-[#1ba3e5]",
      bgColor: "bg-[#1ba3e5]/10",
      link: "/services/doctor-consultation",
    },
    {
      icon: <Heart className="w-10 h-10" />,
      title: "Cardiac Tests",
      description:
        "Heart health screening and monitoring tests for cardiovascular health.",
       color: "text-[#1ba3e5]",
      bgColor: "bg-[#1ba3e5]/10",
      link: "/services/doctor-consultation",
    },
    {
      icon: <Microscope className="w-10 h-10" />,
      title: "Microbiology Tests",
      description:
        "Bacterial and viral infection detection through various diagnostic methods.",
       color: "text-[#1ba3e5]",
      bgColor: "bg-[#1ba3e5]/10",
      link: "/services/doctor-consultation",
    },
    

  {
    title: "Wound & Bed Sore Dressing",
    description:
      "Professional wound care and bed sore treatment by certified nurses. We provide sterile dressing changes, wound assessment, and infection prevention.",
       icon: <ShieldAlert className="w-6 h-6 sm:w-8 sm:h-8" />,
       color: "text-[#ee7f1a]",
       bgColor: "bg-[#ee7f1a]/10",
        link: "/services/on-call-services",
  },
  {
     title: "Injection & Drip Service",
    description:
      "Safe administration of injections, IV drips, and medication delivery at home. Our qualified nurses ensure proper technique and patient comfort.",
      icon: <SyringeIcon className="w-6 h-6 sm:w-8 sm:h-8" />,
       color: "text-[#ee7f1a]",
       bgColor: "bg-[#ee7f1a]/10",
        link: "/services/on-call-services",
   
  },
  {
       title: "Tracheostomy Tube Change",
    description:
      "Expert tracheostomy care including tube changes, cleaning, and maintenance. Our specialized nurses ensure patient safety and comfort.",
    image: "/Images/tracheostomy-care.jpg",
   icon: <HeartIcon className="w-6 h-6 sm:w-8 sm:h-8" />, 
       color: "text-[#ee7f1a]",
       bgColor: "bg-[#ee7f1a]/10",
        link: "/services/on-call-services",
   
  },
  {
    title: "Ryle's Tube Change",
    description:
      "Professional nasogastric tube insertion and replacement services. We ensure proper placement and patient comfort during the procedure.",
    image: "/Images/ryles-tube.jpg",
     icon:  <Stethoscope className="w-6 h-6" />,
       color: "text-[#ee7f1a]",
       bgColor: "bg-[#ee7f1a]/10",
       link: "/services/on-call-services",
   
  },
  {
    title: "Urine Catheter Change",
    description:
      "Sterile urinary catheter insertion and replacement services. Our nurses ensure proper technique and infection prevention.",
      image: "/Images/catheter-change.jpg",
       icon: <Zap className="w-6 h-6" />,
       color: "text-[#ee7f1a]",
       bgColor: "bg-[#ee7f1a]/10",
        link: "/services/on-call-services",
   
  },
  {
    title: "Cannulation Insertion",
    description:
      "Professional IV cannula insertion for medication administration and fluid therapy. We ensure minimal discomfort and proper placement.",
    image: "/Images/cannulation.jpg",
   icon: <Syringe className="w-6 h-6" />,
       color: "text-[#ee7f1a]",
       bgColor: "bg-[#ee7f1a]/10",
        link: "/services/on-call-services",
  
     },

    
  ];


  const specialties = [
    {
      icon: <Award className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: "ISO Certified Care",
      description: "Quality management certified services",
    },
    {
      icon: <Shield className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: "Fully Insured",
      description: "Complete insurance coverage for peace of mind",
    },
    {
      icon: <Star className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: "24/7 Support",
      description: "Round-the-clock emergency response",
    },
    {
      icon: <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: "Licensed Nurses",
      description: "Government certified professionals",
    },
    {
      icon: <Users className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: "Experienced Team",
      description: "Years of healthcare experience",
    },
    {
      icon: <Clock className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: "Quick Response",
      description: "Fast deployment within hours",
    },
  ];

  return (
    <section className="relative py-12 overflow-hidden sm:py-16 lg:py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute w-32 h-32 bg-blue-400 rounded-full top-20 right-10"></div>
        <div className="absolute w-24 h-24 bg-orange-400 rounded-full bottom-40 left-20"></div>
        <div className="absolute w-20 h-20 bg-green-400 rounded-full top-1/2 left-1/4"></div>
      </div>

      <div className="container relative z-10 px-4 mx-auto">
        <div className="mb-12 text-center sm:mb-16">
          <div className="inline-flex items-center px-3 py-2 mb-4 space-x-2 text-xs font-semibold text-gray-700 bg-white border border-gray-200 rounded-full shadow-sm sm:px-4 sm:text-sm sm:mb-6">
            <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-[#ee7f1a]" />
            <span>Our Healthcare Services</span>
          </div>
          <h2 className="mb-4 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl sm:mb-6">
            Professional
            <span className="block text-[#525fe1]">Healthcare Services</span>
          </h2>
          <p className="max-w-3xl mx-auto text-base leading-relaxed text-gray-600 sm:text-lg">
            We provide world-class healthcare services with a focus on quality,
            compassion, and professional excellence across India.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-12 sm:grid-cols-3 lg:grid-cols-6 sm:gap-6 sm:mb-16">
          {specialties.map((specialty, index) => (
            <div key={index} className="text-center group">
              <div className="bg-[#525fe1] w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <div className="text-white">{specialty.icon}</div>
              </div>
              <h3 className="mb-1 text-xs font-bold text-gray-900 sm:mb-2 sm:text-sm">
                {specialty.title}
              </h3>
              <p className="text-xs text-gray-600 line-clamp-3">{specialty.description}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 mb-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 sm:gap-6 sm:mb-12">
          {services.map((service, index) => (
            <Link href={service.link} key={index}>
              <div className="p-4 transition-all duration-300 transform bg-white border border-gray-100 shadow-lg cursor-pointer group rounded-2xl sm:p-6 hover:shadow-xl hover:-translate-y-2 object-cover h-full flex flex-col">
                <div
                  className={`${service.bgColor} w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <div className={service.color}>
  {service.icon
    ? React.isValidElement(service.icon)
      ? service.icon
      : <p>Not Available</p>
    : null}
</div>
                </div>

                <h3 className="mb-2 text-base font-bold text-gray-900 sm:text-lg sm:mb-3 ">
                  {service.title}
                </h3>

                <p className="mb-3 text-xs leading-relaxed text-gray-600 sm:mb-4 sm:text-sm line-clamp-3">
                  {service.description}
                </p>

                <div className="flex items-center text-[#525fe1] font-semibold group-hover:text-[#4248c9] transition-colors text-xs sm:text-sm">
                  <span>Learn More</span>
                  <ArrowRight className="w-3 h-3 ml-1 transition-transform sm:w-4 sm:h-4 sm:ml-2 group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        
        <div className="text-center">
          <Link href="/services">
            <button className="group bg-[#525fe1] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg hover:bg-[#4248c9] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 sm:space-x-3 shadow-lg hover:shadow-xl mx-auto">
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4 transition-transform sm:w-5 sm:h-5 group-hover:translate-x-1" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;
