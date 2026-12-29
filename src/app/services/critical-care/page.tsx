import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import PageSections from "@/components/PageSections";
import ServiceCTA from "@/components/ServiceCTA";
import ServiceFAQ from "@/components/ServiceFAQ";
import {
  Shield,
  CheckCircle,
  Clock,
  MapPin,
  Star,
  Users,
  Award,
  Phone,
  Calendar,
  ArrowRight,
  Activity,
  Heart,
  Zap,
  AlertTriangle,
  Monitor,
} from "lucide-react";

export const metadata: Metadata = {
  title:
    "Critical Care at Home - Medizone Nursing Services | Intensive Care Services",
  description:
    "Specialized critical care services with experienced healthcare professionals providing intensive care support for patients with serious medical conditions.",
  keywords: [
    "critical care at home",
    "intensive care services",
    "home critical care",
    "ICU at home",
    "serious medical conditions",
    "24/7 monitoring",
    "emergency care",
    "specialized healthcare",
  ],
  openGraph: {
    title: "Critical Care at Home - Medizone Nursing Services",
    description:
      "Specialized critical care services with experienced healthcare professionals providing intensive care support.",
    url: "https://medizonenursingservices.com/services/critical-care",
  },
};

const CriticalCarePage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Critical Care at Home",
    description:
      "Specialized critical care services with experienced healthcare professionals providing intensive care support for patients with serious medical conditions.",
    url: "https://medizonenursingservices.com/services/critical-care",
    provider: {
      "@type": "MedicalBusiness",
      name: "Medizone Nursing Services",
      areaServed: "Uttar Pradesh",
    },
    serviceType: "Critical Care",
    areaServed: "Uttar Pradesh",
  };

  const serviceFeatures = [
    {
      icon: <Award className="w-10 h-10" />,
      title: "Certified Professionals",
      description:
        "All our nurses are certified and licensed healthcare professionals",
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

  const criticalCareServices = [
    "24/7 Patient Monitoring",
    "Ventilator Management",
    "IV Therapy & Medication",
    "Emergency Response",
    "Vital Signs Monitoring",
    "Wound Care & Dressing",
    "Tracheostomy Care",
    "Feeding Tube Management",
    "Pain Management",
    "Family Support & Education",
    "Medical Equipment Setup",
    "Coordination with Doctors",
  ];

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
          icon={<Shield className="w-4 h-4" />}
          badge="Critical Care"
          title="Specialized"
          subtitle="Intensive Care"
          description="Specialized critical care services with experienced healthcare professionals providing intensive care support for patients with serious medical conditions."
          highlightedWords={[
            "Specialized",
            "critical",
            "care",
            "experienced",
            "healthcare",
          ]}
        />

        {/* Service Overview */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-black text-slate-900 mb-6">
                  Professional Critical Care at Home
                </h2>
                <p className="text-xl text-slate-600 font-medium leading-relaxed mb-8">
                  Our specialized critical care services bring intensive care
                  unit level monitoring and support to the comfort of your home.
                  With experienced healthcare professionals and advanced medical
                  equipment, we ensure the highest level of care for patients
                  with serious medical conditions.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-emerald-500" />
                    <span className="text-slate-700 font-medium">
                      24/7 monitoring by experienced critical care nurses
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-emerald-500" />
                    <span className="text-slate-700 font-medium">
                      Advanced medical equipment and monitoring devices
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-emerald-500" />
                    <span className="text-slate-700 font-medium">
                      Emergency response and immediate medical intervention
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-emerald-500" />
                    <span className="text-slate-700 font-medium">
                      Comprehensive family support and education
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-3xl p-8 shadow-xl border border-red-200/50">
                  <div className="bg-red-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-4">
                    Critical Care Services
                  </h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    {criticalCareServices.slice(0, 8).map((service, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                        <span className="text-slate-600 font-medium">
                          {service}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-slate-500 text-sm mt-4">
                    And many more specialized critical care services...
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Service Features */}
        <section className="py-24 bg-gradient-to-br from-slate-50 to-emerald-50/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black text-slate-900 mb-4">
                Why Choose Our Critical Care Services?
              </h2>
              <p className="text-xl text-slate-600 font-medium">
                Quality healthcare delivered with care and professionalism
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {serviceFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="text-center group bg-white rounded-3xl p-8 shadow-xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-4 border border-slate-200/50"
                >
                  <div className="bg-[#ee7f1a] w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                    <div className="text-white">{feature.icon}</div>
                  </div>

                  <h3 className="text-xl font-black text-slate-900 mb-4">
                    {feature.title}
                  </h3>

                  <p className="text-slate-600 font-medium leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Equipment Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black text-slate-900 mb-4">
                Advanced Medical Equipment
              </h2>
              <p className="text-xl text-slate-600 font-medium">
                State-of-the-art equipment for comprehensive monitoring
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 shadow-xl border border-blue-200/50">
                <div className="bg-blue-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <Monitor className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-4">
                  Patient Monitors
                </h3>
                <ul className="space-y-2 text-slate-600 font-medium">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-blue-500" />
                    <span>Vital Signs Monitoring</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-blue-500" />
                    <span>ECG Monitoring</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-blue-500" />
                    <span>Oxygen Saturation</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-blue-500" />
                    <span>Blood Pressure</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 shadow-xl border border-green-200/50">
                <div className="bg-green-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <Activity className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-4">
                  Ventilators & Oxygen
                </h3>
                <ul className="space-y-2 text-slate-600 font-medium">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Ventilator Support</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Oxygen Concentrators</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Oxygen Cylinders</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>CPAP/BiPAP Machines</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-3xl p-8 shadow-xl border border-purple-200/50">
                <div className="bg-purple-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-4">
                  Emergency Equipment
                </h3>
                <ul className="space-y-2 text-slate-600 font-medium">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-purple-500" />
                    <span>Defibrillators</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-purple-500" />
                    <span>Suction Machines</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-purple-500" />
                    <span>Infusion Pumps</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-purple-500" />
                    <span>Emergency Kits</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Service Locations */}
        <section className="py-24 bg-gradient-to-br from-slate-50 to-emerald-50/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black text-slate-900 mb-4">
                Our Service Locations
              </h2>
              <p className="text-xl text-slate-600 font-medium">
                We provide our services across major cities in India. Find your
                nearest location.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {serviceLocations.map((location, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-slate-200/50 text-center"
                >
                  <div className="bg-[#ee7f1a] w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-black text-slate-900 text-sm">
                    {location}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <ServiceFAQ
          serviceId="critical-care"
          serviceName="Critical Care"
        />

        {/* CTA Section */}
        <ServiceCTA
          title="Need Critical Care Support?"
          description="Contact us today to discuss your critical care needs and get professional intensive care support at home."
        />

        <PageSections />
        <Footer />
      </main>
    </>
  );
};

export default CriticalCarePage;
