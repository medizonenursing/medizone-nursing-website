import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import PageSections from "@/components/PageSections";
import BookConsultationButton from "@/components/BookConsultationButton";
import {
  Stethoscope,
  Users,
  Heart,
  Shield,
  Clock,
  MapPin,
  Star,
  CheckCircle,
  Phone,
  Calendar,
  ArrowRight,
  Award,
  Zap,
  Target,
  Package,
  Truck,
  Settings,
  Activity,
  Eye,
  Brain,
  Baby,
  UserCheck,
  Scissors,
  Pill,
  Bed,
  Thermometer,
  Syringe,
  Bone,
  Microscope,
  Stethoscope as StethoscopeIcon,
  Home,
  User,
  Wrench,
  Monitor,
  Droplets,
  Activity as ActivityIcon,
} from "lucide-react";

export const metadata: Metadata = {
  title:
    "Our Services - Medizone Nursing Services | Home Healthcare & Medical Equipment",
  description:
    "Professional home healthcare services with certified nurses and medical equipment for your complete care needs.",
  keywords: [
    "home healthcare services",
    "nursing care at home",
    "patient care services",
    "medical equipment rental",
    "elderly care services",
    "male female nurses",
    "24/7 nursing care",
    "healthcare equipment",
    "medical supplies",
    "home nursing services",
  ],
  openGraph: {
    title: "Our Services - Medizone Nursing Services",
    description:
      "Professional home healthcare services with certified nurses and medical equipment for your complete care needs.",
    url: "https://medizonenursingservices.com/services",
  },
};

import { services } from "@/data/services";

const ServicesPage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Medizone Nursing Services",
    description:
      "Professional home healthcare services with certified nurses and medical equipment for your complete care needs",
    url: "https://medizonenursingservices.com/services",
    provider: {
      "@type": "MedicalBusiness",
      name: "Medizone Nursing Services",
      areaServed: "Uttar Pradesh",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Healthcare Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "24/7 Nursing Care",
            description: "Round-the-clock nursing care at home",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Patient Care at Home",
            description: "Comprehensive patient care services",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Medical Equipment Rental",
            description: "Rental of medical equipment and supplies",
          },
        },
      ],
    },
  };

  // Updated services array with all required services from the images
  const updatedServices = [
    {
      icon: <Users className="w-12 h-12" />,
      title: "Patient Care At Home",
      description:
        "Patient care at home is an increasingly popular option for individuals who require medical attention but prefer the comfort and familiarity of their own home.",
      features: [
        "Personalized Care",
        "Medication Management",
        "Skilled Nursing Care",
        "Rehabilitation & Therapy",
        "Palliative Care",
      ],
      color: "bg-emerald-500",
      popular: true,
      url: "/services/patient-care-at-home",
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Male/Female Nurses",
      description:
        "Male and female nurses are specially trained, playing a vital role in providing comprehensive care to patients. They possess a unique skill and compassionate approach, supporting the recovery process.",
      features: [
        "Continuity of Care",
        "Personalized Care Plans",
        "Medication Management",
        "Wound Care",
        "IV Therapy",
      ],
      color: "bg-blue-500",
      url: "/services/male-female-nurses",
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Male/Female Nursing Attendants",
      description:
        "Male and female nursing attendants provide essential care and support to individuals in need. They offer a wide range of services, ensuring patient comfort, safety, and well-being.",
      features: [
        "Personal Care",
        "Mobility Assistance",
        "Medication Reminders",
        "Companionship",
        "Light Housekeeping",
      ],
      color: "bg-purple-500",
      url: "/services/male-female-nursing-attendants",
    },
    {
      icon: <User className="w-12 h-12" />,
      title: "Elder/Old & Senior Citizens Caretaker Services",
      description:
        "Elder caretaker services provide vital support to older adults, ensuring their well-being and comfort. These services encompass personal care, medication management, and emotional support.",
      features: [
        "Medication Management",
        "Nutritional Support",
        "Monitoring Health",
        "Companionship",
        "Personal Care",
      ],
      color: "bg-orange-500",
      url: "/services/elder-senior-citizens-caretaker",
    },
    {
      icon: <Brain className="w-12 h-12" />,
      title: "Dementia Care at Home",
      description:
        "Trained caregivers support people living with dementia with personal care, safety supervision, daily routines, and companionship in a familiar home.",
      features: [
        "Personal Care",
        "Safety Supervision",
        "Daily Routines",
        "Medication Reminders",
        "Companionship",
      ],
      color: "bg-indigo-500",
      url: "/services/dementia-care-at-home",
    },
    {
      icon: <Brain className="w-12 h-12" />,
      title: "Alzheimer's Care at Home",
      description:
        "Specialized Alzheimer's home care for memory support, medication reminders, wandering supervision, and a safer home environment.",
      features: [
        "Memory Support",
        "Medication Reminders",
        "Home Safety",
        "Wandering Supervision",
        "Personal Care",
      ],
      color: "bg-violet-600",
      url: "/services/alzheimers-care-at-home",
    },
    {
      icon: <Activity className="w-12 h-12" />,
      title: "Parkinson's Disease Care at Home",
      description:
        "Home nursing and caregiver support for Parkinson's disease, including on-time medicines, mobility help, fall prevention, and daily living assistance.",
      features: [
        "On-time Medicines",
        "Mobility Assistance",
        "Fall Prevention",
        "Personal Care",
        "Physiotherapy Support",
      ],
      color: "bg-amber-600",
      url: "/services/parkinsons-care-at-home",
    },
    {
      icon: <ActivityIcon className="w-12 h-12" />,
      title: "Physiotherapy Services",
      description:
        "Physiotherapy services are vital for individuals seeking to improve their physical function, reduce pain, and enhance overall mobility. They include a wide range of exercises, manual therapy, and education.",
      features: [
        "Improved Mobility",
        "Pain Management",
        "Chronic Pain Management",
        "Post-Surgical Rehab",
        "Sports Injury Rehab",
      ],
      color: "bg-green-500",
      url: "/services/physiotherapy",
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Ayahs for Baby/Elder Care",
      description:
        "Ayahs, also known as nannies or caregivers, provide essential care and support for both babies and elderly individuals. They offer a wide range of services, ensuring optimal care, safety, and companionship.",
      features: [
        "Personalized Care",
        "Feeding & Diapering",
        "Improved Well-Being",
        "Safety & Supervision",
        "Companionship",
      ],
      color: "bg-pink-500",
      url: "/services/ayahs-baby-elder-care",
    },
    {
      icon: <Baby className="w-12 h-12" />,
      title: "Mother Care & New Born Baby Care",
      description:
        "Mother care and newborn baby care services provide essential support to new mothers and their infants. These services ensure the well-being of both, including feeding, bathing, and monitoring their health and safety.",
      features: [
        "Newborn Baby Care",
        "Feeding & Diapering",
        "Quality Sleep for Parents",
        "Postpartum Support",
        "Lactation Support",
      ],
      color: "bg-red-500",
      url: "/services/baby-care-newborn",
    },
    {
      icon: <User className="w-12 h-12" />,
      title: "Tracheostomy Care Nurses",
      description:
        "Tracheostomy care nurses are highly skilled medical professionals specializing in the care of patients with tracheostomies. They provide comprehensive support, ensuring patient comfort and safety.",
      features: [
        "Tracheostomy Tube Changes",
        "Wound Care",
        "Suctioning",
        "Ventilator Management",
        "Emergency Care",
      ],
      color: "bg-orange-500",
      url: "/services/tracheostomy-care-nurses",
    },
    {
      icon: <Syringe className="w-12 h-12" />,
      title: "Injections/ IV Infusion & more on Call Services",
      description:
        "Ryle's Tube Replacement, Tracheostomy tube change, Urine catheterization, Cannulation insertion, Wound Dressing at home with trained medical professionals.",
      features: [
        "Intramuscular Injections",
        "Subcutaneous Injections",
        "Intravenous Injections",
        "Vaccinations",
        "Insulin Injections",
      ],
      color: "bg-blue-500",
      url: "/services/injection-on-call",
    },
    {
      icon: <Package className="w-12 h-12" />,
      title: "Medical Equipment on Rent & Sale",
      description:
        "Comprehensive medical equipment rental and sale services providing access to quality healthcare devices for home use with professional support and maintenance.",
      features: [
        "Hospital Beds",
        "Wheelchairs",
        "Oxygen Equipment",
        "Monitoring Devices",
        "Home Care Supplies",
      ],
      color: "bg-teal-500",
      url: "/services/medical-equipment-rent-sale",
    },
    {
      icon: <Microscope className="w-12 h-12" />,
      title: "Lab Tests",
      description:
        "Professional laboratory testing services at home with accurate sample collection and timely results for comprehensive health monitoring.",
      features: [
        "Home Sample Collection",
        "Wide Test Range",
        "Accurate Results",
        "Quick Turnaround",
        "Online Reports",
      ],
      color: "bg-yellow-500",
      url: "/services/lab-tests",
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Critical Care",
      description:
        "Specialized critical care services with experienced healthcare professionals providing intensive care support for patients with serious medical conditions.",
      features: [
        "24/7 Monitoring",
        "Specialized Equipment",
        "Expert Care Team",
        "Emergency Response",
        "Family Support",
      ],
      color: "bg-red-600",
      url: "/services/critical-care",
    },
    {
      icon: <UserCheck className="w-12 h-12" />,
      title: "Post Operative Care",
      description:
        "Comprehensive post-operative care services ensuring proper recovery, wound management, and rehabilitation support after surgical procedures.",
      features: [
        "Wound Care",
        "Recovery Monitoring",
        "Medication Management",
        "Physical Therapy",
        "Pain Management",
      ],
      color: "bg-violet-500",
      url: "/services/post-operative-care",
    },
    {
      icon: <Baby className="w-12 h-12" />,
      title: "Pediatric Care",
      description:
        "Specialized pediatric care services for children of all ages, providing age-appropriate medical care and support in the comfort of home.",
      features: [
        "Child-Friendly Care",
        "Growth Monitoring",
        "Vaccination Support",
        "Parent Education",
        "Emergency Care",
      ],
      color: "bg-cyan-500",
      url: "/services/pediatric-care",
    },
   
    {
      icon: <Home className="w-12 h-12" />,
      title: "ICU Setup at Home",
      description:
        "Professional ICU setup services at home providing intensive care unit level monitoring and support for patients requiring critical care.",
      features: [
        "Advanced Monitoring",
        "Ventilator Support",
        "24/7 Nursing",
        "Emergency Equipment",
        "Family Training",
      ],
      color: "bg-purple-600",
      url: "/services/icu-setup-at-home",
    },
    {
      icon: <StethoscopeIcon className="w-12 h-12" />,
      title: "Doctor Consultation",
      description:
        "Professional doctor consultation services at home providing expert medical advice, diagnosis, and treatment plans for various health conditions.",
      features: [
        "Expert Diagnosis",
        "Treatment Plans",
        "Health Monitoring",
        "Prescription Management",
        "Follow-up Care",
      ],
      color: "bg-indigo-500",
      url: "/services/doctor-consultation",
    },
  ];

  // Updated service features based on the fourth image
  const serviceFeatures = [
    {
      icon: <Award className="w-10 h-10" />,
      title: "Certified Professionals",
      description:
        "All our medical staff, nurses, caretakers, Ayahs, doctors are certified and licensed healthcare professionals",
    },
    {
      icon: <Clock className="w-10 h-10" />,
      title: "24/7 Availability",
      description: "Emergency services available round the clock",
    },
    {
      icon: <MapPin className="w-10 h-10" />,
      title: "Home Service",
      description: "All services provided at your home for maximum comfort",
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: "Quality Assured",
      description: "ISO certified and NABH accredited services",
    },
  ];

  // Updated equipment list based on the third image
  const availableEquipment = [
    "Hospital Bed",
    "Wheelchair",
    "Oxygen Concentrator",
    "Infusion Pumps",
    "Oxygen Cylinder",
    "ICU Monitor",
    "Suction Machine",
    "C-Pap/Bi-Pap Machine",
    "BP Monitors",
    "Wound Care Supplies",
    "3 paira & 5 Paira monitors",
     "Ventilator",
      "Suction Machine",
  ];

  // Updated service locations based on the sixth image
  const serviceLocations = [
    "Lucknow",
    "Gorakhpur",
    "Kanpur",
    "Prayagraj (Allahabad)",
    "Varanasi (Banaras)",
    "Noida",
    "Delhi",
    "Greater Noida",
    "Delhi-NCR",
    "Faridabad",
    "Ghaziabad",
    "Gurgaon",
    "Agra",
    "Bengaluru/Bangalore",
    "Mumbai",
    "Kolkata",
    "Pune",
    "Chennai",
    "Hyderabad",
    "Jaipur-Rajasthan",
    "Chandigarh",
    "Indore",
    "Ludhiana-Punjab",
    "Bihar",
    "Nagpur",
    "Surat-Gujarat",
    "Ahmedabad-Gujarat",
    "Meerut",
    "Patna-Bihar",
    "Nashik-Maharashtra",
    "Raipur-Chhattisgarh",
    "Jodhpur-Rajasthan",
    "Kota-Rajasthan",
    "Gwalior-Madhya Pradesh",
    "Ranchi-Jharkhand",
    "Amritsar-Punjab",
    "Jamshedpur-Jharkhand",
    "Jabalpur-Madhya Pradesh",
    "Rajkot-Gujarat",
    "Vijayawada-Andhra Pradesh",
    "Dhanbad-Jharkhand",
    "Bhopal-Madhya Pradesh",
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main className="min-h-screen bg-white" role="main">
        <Header />

        <PageHero
          icon={<Stethoscope className="w-4 h-4" />}
          badge="Our Services"
          title="Comprehensive"
          subtitle="Healthcare"
          description="Professional Home healthcare services with certified Medical Staff, Nurses, Caretakers/Caregivers and Medical equipments for your complete care needs."
          highlightedWords={[
            "certified",
            "Nurses",
            "medical",
            "Staff",
            "equipment",
            "Caretakers/Caregivers",
          ]}
        />

        {/* Main Services */}
        <section className="bg-white py-14">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                Our Core Services
              </h2>
              <p className="text-xl font-medium text-slate-600">
                Professional healthcare services tailored for your needs
              </p>
            </div>

            <div className="grid gap-8 mb-10 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {updatedServices.map((service, index) => (
                <div
                  key={index}
                  className={`relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-4 border border-slate-200/50 ${
                    service.popular ? "ring-2 ring-[#ee7f1a]" : ""
                  }`}
                >
                  {service.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#ee7f1a] text-white px-6 py-2 rounded-full text-sm font-bold">
                      Most Popular
                    </div>
                  )}

                  <div
                    className={`${service.color} w-20 h-20 rounded-3xl flex items-center justify-center mb-6 shadow-xl`}
                  >
                    <div className="text-white">{service.icon}</div>
                  </div>

                  <h3 className="mb-4 text-xl font-black text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mb-6 text-sm font-medium leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  <div className="mb-4 space-y-2">
                    {service.features.slice(0, 3).map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <CheckCircle className="flex-shrink-0 w-4 h-4 text-emerald-500" />
                        <span className="text-sm font-medium text-slate-600">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  <a
                    href={service.url}
                    className="text-[#ee7f1a] font-bold hover:text-[#525fe1] transition-colors flex items-center space-x-2 group"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Medical Equipment */}
        <section className="py-14 bg-gradient-to-br from-slate-50 to-emerald-50/30">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <div className="inline-flex items-center space-x-3 text-[#334155] px-4 py-2 rounded-full text-sm font-bold mb-4 border border-[#1ba3e5]/40 shadow-lg">
                <Package className="w-4 h-4" />
                <span>Medical Equipment</span>
                <Star className="w-3 h-3 text-yellow-500 fill-current" />
              </div>
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                Medical Equipment & Supplies
              </h2>
              <p className="max-w-3xl mx-auto text-xl font-medium text-slate-600">
                Comprehensive medical equipment and supplies for home healthcare
                needs with professional delivery, installation, and 24/7 support
              </p>
            </div>

            <div className="grid items-stretch gap-12 lg:grid-cols-2">
              {/* Left Side - Content */}
              <div className="flex flex-col justify-between space-y-8">
                <div className="space-y-8">
                  <div>
                    <h3 className="mb-4 text-2xl font-black text-slate-900">
                      Professional Medical Equipment Solutions
                    </h3>
                    <p className="mb-6 font-medium leading-relaxed text-slate-600">
                      Medical equipment rental and sale services enable
                      cost-effective access to needed equipment on a short-term
                      basis, avoiding high upfront expenses while ensuring
                      quality healthcare delivery.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="p-6 bg-white border shadow-lg rounded-2xl border-slate-200/50">
                      <div className="bg-[#1ba3e5] w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                        <Shield className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="mb-2 font-black text-slate-900">
                        Quality Assured
                      </h4>
                      <p className="text-sm font-medium text-slate-600">
                        All equipment is certified and regularly maintained
                      </p>
                    </div>
                    <div className="p-6 bg-white border shadow-lg rounded-2xl border-slate-200/50">
                      <div className="bg-[#ee7f1a] w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                        <Truck className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="mb-2 font-black text-slate-900">
                        Home Delivery
                      </h4>
                      <p className="text-sm font-medium text-slate-600">
                        Professional delivery and setup at your location
                      </p>
                    </div>
                    <div className="p-6 bg-white border shadow-lg rounded-2xl border-slate-200/50">
                      <div className="flex items-center justify-center w-12 h-12 mb-4 bg-emerald-500 rounded-xl">
                        <Clock className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="mb-2 font-black text-slate-900">
                        24/7 Support
                      </h4>
                      <p className="text-sm font-medium text-slate-600">
                        Technical support and maintenance available
                      </p>
                    </div>
                    <div className="p-6 bg-white border shadow-lg rounded-2xl border-slate-200/50">
                      <div className="flex items-center justify-center w-12 h-12 mb-4 bg-purple-500 rounded-xl">
                        <Settings className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="mb-2 font-black text-slate-900">
                        Flexible Terms
                      </h4>
                      <p className="text-sm font-medium text-slate-600">
                        Short-term and long-term rental options
                      </p>
                    </div>
                  </div>

                  <div className="p-6 bg-white border shadow-xl rounded-3xl border-slate-200/50">
                    <h4 className="mb-4 text-lg font-black text-slate-900">
                      Available Equipment
                    </h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      {availableEquipment.map((equipment, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-2"
                        >
                          <CheckCircle className="w-4 h-4 text-emerald-500" />
                          <span className="font-medium text-slate-600">
                            {equipment}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side - Image and CTA */}
              <div className="flex flex-col justify-between h-full space-y-6">
                <div className="relative flex-1 overflow-hidden shadow-2xl rounded-3xl group">
                  <img
                    src="https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=900"
                    alt="Medical Equipment and Devices"
                    className="object-cover w-full transition-transform duration-700 h-36 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="p-4 border shadow-xl bg-white/90 backdrop-blur-sm rounded-2xl border-white/50">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-[#1ba3e5] rounded-full flex items-center justify-center shadow-lg">
                          <Package className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">
                            Professional Equipment
                          </p>
                          <p className="text-sm text-slate-600">
                            Certified and maintained medical devices
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-8 text-center border shadow-xl bg-gradient-to-br from-slate-50 to-emerald-50/30 rounded-3xl border-slate-200/50">
                  <div className="bg-[#1ba3e5] w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <Package className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="mb-4 text-2xl font-black text-slate-900">
                    Get Equipment Details
                  </h4>
                  <p className="mb-8 font-medium leading-relaxed text-slate-600">
                    Contact us for pricing, availability, and rental terms. Our
                    team is ready to assist you with all your medical equipment
                    needs.
                  </p>
                  <div className="space-y-4">
                    <button className="w-full bg-[#1ba3e5] text-white px-8 py-4 rounded-2xl font-bold hover:bg-[#525fe1] transition-all transform hover:scale-105 flex items-center justify-center space-x-3 shadow-lg">
                      <Phone className="w-5 h-5" />
                      <span>Call Now</span>
                    </button>
                    <button className="w-full border-2 border-[#1ba3e5] text-[#1ba3e5] px-8 py-4 rounded-2xl font-bold hover:bg-[#1ba3e5] hover:text-white transition-all flex items-center justify-center space-x-3 bg-white">
                      <Calendar className="w-5 h-5" />
                      <span>Request Quote</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Service Features */}
        <section className="py-14 bg-gradient-to-br from-slate-50 to-emerald-50/30">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                Why Choose Our Services?
              </h2>
              <p className="text-xl font-medium text-slate-600">
                Quality healthcare delivered with care and professionalism
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {serviceFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="p-8 text-center transition-all duration-300 transform bg-white border shadow-xl group rounded-3xl hover:shadow-3xl hover:-translate-y-4 border-slate-200/50 "
                >
                  <div className="bg-[#ee7f1a] w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                    <div className="text-white">{feature.icon}</div>
                  </div>

                  <h3 className="mb-4 text-xl font-black text-nowrap text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="text-base font-medium leading-relaxed text-slate-600 ">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        

        {/* CTA Section */}
        <section className="relative py-12 overflow-hidden sm:py-16 lg:py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50">
          <div className="container relative z-10 px-4 mx-auto">
            <div className="mb-8 text-center sm:mb-12">
              <h2 className="mb-4 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl text-slate-900 sm:mb-6">
                Ready to Get Started?
              </h2>
              <p className="max-w-3xl mx-auto text-base font-medium leading-relaxed sm:text-lg lg:text-xl text-slate-600">
                Contact us today to discuss your healthcare needs and get a
                personalized care plan.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <a
                href="tel:+918739077780"
                className="group bg-[#ee7f1a] text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base lg:text-lg hover:bg-[#d66a0f] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 sm:space-x-3 shadow-lg hover:shadow-xl w-full sm:w-auto"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                <span>Call Now</span>
              </a>

              <BookConsultationButton className="group bg-[#525fe1] text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base lg:text-lg hover:bg-[#4248c9] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 sm:space-x-3 shadow-lg hover:shadow-xl w-full sm:w-auto">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                <span>Book Consultation</span>
                <ArrowRight className="w-4 h-4 transition-transform sm:w-5 sm:h-5 lg:w-6 lg:h-6 group-hover:translate-x-1" />
              </BookConsultationButton>
            </div>

            <div className="mt-6 text-center sm:mt-8">
              <p className="text-xs sm:text-sm text-slate-500">
                <strong>Emergency?</strong> Call us directly at{" "}
                <span className="text-[#ee7f1a] font-bold">+91 8739077780</span>
              </p>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
};

export default ServicesPage;
