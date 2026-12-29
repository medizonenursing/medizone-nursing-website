import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import PageSections from "@/components/PageSections";
import ServiceCTA from "@/components/ServiceCTA";
import ServiceFAQ from "@/components/ServiceFAQ";
import {
  Baby,
  CheckCircle,
  Clock,
  MapPin,
  Star,
  Users,
  Shield,
  Award,
  Phone,
  Calendar,
  ArrowRight,
  Heart,
  Activity,
  User,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Pediatric Care at Home - Medizone Nursing Services | Child Healthcare Services",
  description: "Specialized pediatric care services for children of all ages, providing age-appropriate medical care and support in the comfort of home.",
  keywords: [
    "pediatric care at home",
    "child healthcare services",
    "baby care",
    "children's health",
    "home pediatric care",
    "child nursing",
    "pediatric nursing",
    "child medical care",
  ],
  openGraph: {
    title: "Pediatric Care at Home - Medizone Nursing Services",
    description: "Specialized pediatric care services for children of all ages, providing age-appropriate medical care and support.",
    url: "https://medizonenursingservices.com/services/pediatric-care",
  },
};

const PediatricCarePage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Pediatric Care at Home",
    description: "Specialized pediatric care services for children of all ages, providing age-appropriate medical care and support in the comfort of home.",
    url: "https://medizonenursingservices.com/services/pediatric-care",
    provider: {
      "@type": "MedicalBusiness",
      name: "Medizone Nursing Services",
      areaServed: "Uttar Pradesh",
    },
    serviceType: "Pediatric Care",
    areaServed: "Uttar Pradesh",
  };

  const serviceFeatures = [
    {
      icon: <Award className="w-10 h-10" />,
      title: "Certified Professionals",
      description: "All our nurses are certified and licensed healthcare professionals",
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

  const pediatricServices = [
    "Child-Friendly Care",
    "Growth Monitoring",
    "Vaccination Support",
    "Parent Education",
    "Emergency Care",
    "Development Support",
    "Nutrition Guidance",
    "Behavioral Support",
    "Chronic Condition Management",
    "Medication Administration",
    "Health Assessments",
    "Family Counseling",
  ];

  const serviceLocations = [
    "Lucknow", "Gorakhpur", "Kanpur", "Prayagraj (Allahabad)", "Varanasi (Banaras)",
    "Noida", "Delhi", "Greater Noida", "Delhi-NCR", "Faridabad", "Ghaziabad", "Gurgaon",
    "Agra", "Bengaluru/Bangalore", "Mumbai", "Kolkata", "Pune", "Chennai", "Hyderabad",
    "Jaipur-Rajasthan", "Chandigarh", "Indore", "Ludhiana-Punjab", "Bihar", "Nagpur",
    "Surat-Gujarat", "Ahmedabad-Gujarat", "Meerut", "Patna-Bihar", "Nashik-Maharashtra",
    "Raipur-Chhattisgarh", "Jodhpur-Rajasthan", "Kota-Rajasthan", "Gwalior-Madhya Pradesh",
    "Ranchi-Jharkhand", "Amritsar-Punjab", "Jamshedpur-Jharkhand", "Jabalpur-Madhya Pradesh",
    "Rajkot-Gujarat", "Vijayawada-Andhra Pradesh", "Dhanbad-Jharkhand", "Bhopal-Madhya Pradesh"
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
          icon={<Baby className="w-4 h-4" />}
          badge="Pediatric Care"
          title="Specialized"
          subtitle="Child Healthcare"
          description="Specialized pediatric care services for children of all ages, providing age-appropriate medical care and support in the comfort of home."
          highlightedWords={["Specialized", "pediatric", "care", "children", "medical"]}
        />

        {/* Service Overview */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-black text-slate-900 mb-6">
                  Professional Pediatric Care at Home
                </h2>
                <p className="text-xl text-slate-600 font-medium leading-relaxed mb-8">
                  Our specialized pediatric care services provide comprehensive healthcare for children of all ages in the comfort of their home. With experienced pediatric nurses and child-friendly approaches, we ensure the best care for your little ones.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-emerald-500" />
                    <span className="text-slate-700 font-medium">Child-friendly care by experienced pediatric nurses</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-emerald-500" />
                    <span className="text-slate-700 font-medium">Age-appropriate medical care and monitoring</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-emerald-500" />
                    <span className="text-slate-700 font-medium">Growth and development tracking</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-emerald-500" />
                    <span className="text-slate-700 font-medium">Parent education and family support</span>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-3xl p-8 shadow-xl border border-cyan-200/50">
                  <div className="bg-cyan-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                    <Baby className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-4">
                    Pediatric Services
                  </h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    {pediatricServices.slice(0, 8).map((service, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                        <span className="text-slate-600 font-medium">{service}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-slate-500 text-sm mt-4">
                    And many more specialized pediatric services...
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
                Why Choose Our Pediatric Care Services?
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

        {/* Age Groups Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black text-slate-900 mb-4">
                Care for All Age Groups
              </h2>
              <p className="text-xl text-slate-600 font-medium">
                Specialized care tailored to different developmental stages
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-3xl p-8 shadow-xl border border-pink-200/50">
                <div className="bg-pink-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <Baby className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-4">
                  Infants (0-12 months)
                </h3>
                <ul className="space-y-2 text-slate-600 font-medium">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-pink-500" />
                    <span>Newborn Care</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-pink-500" />
                    <span>Feeding Support</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-pink-500" />
                    <span>Growth Monitoring</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-pink-500" />
                    <span>Vaccination Schedule</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 shadow-xl border border-blue-200/50">
                <div className="bg-blue-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <User className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-4">
                  Toddlers (1-3 years)
                </h3>
                <ul className="space-y-2 text-slate-600 font-medium">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-blue-500" />
                    <span>Development Tracking</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-blue-500" />
                    <span>Nutrition Guidance</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-blue-500" />
                    <span>Behavioral Support</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-blue-500" />
                    <span>Safety Education</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 shadow-xl border border-green-200/50">
                <div className="bg-green-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <Activity className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-4">
                  Children (4-12 years)
                </h3>
                <ul className="space-y-2 text-slate-600 font-medium">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Health Assessments</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Chronic Condition Care</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Medication Management</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>School Health Support</span>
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
                We provide our services across major cities in India. Find your nearest location.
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
          serviceId="pediatric-care"
          serviceName="Pediatric Care"
        />

        {/* CTA Section */}
        <ServiceCTA 
          title="Need Pediatric Care for Your Child?"
          description="Contact us today to discuss your child's healthcare needs and get specialized pediatric care at home."
        />

        <PageSections />
        <Footer />
      </main>
    </>
  );
};

export default PediatricCarePage; 