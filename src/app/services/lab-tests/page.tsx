import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import PageSections from "@/components/PageSections";
import ServiceCTA from "@/components/ServiceCTA";
import ServiceFAQ from "@/components/ServiceFAQ";
import {
  Activity,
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
  Microscope,
  FileText,
  Zap,
  Heart,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Lab Tests at Home - Medizone Nursing Services | Professional Laboratory Testing",
  description: "Professional laboratory testing services at home with accurate sample collection and timely results for comprehensive health monitoring.",
  keywords: [
    "lab tests at home",
    "home sample collection",
    "laboratory testing",
    "blood tests",
    "urine tests",
    "health monitoring",
    "medical tests",
    "diagnostic services",
  ],
  openGraph: {
    title: "Lab Tests at Home - Medizone Nursing Services",
    description: "Professional laboratory testing services at home with accurate sample collection and timely results.",
    url: "https://medizonenursingservices.com/services/lab-tests",
  },
};

const LabTestsPage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Lab Tests at Home",
    description: "Professional laboratory testing services at home with accurate sample collection and timely results for comprehensive health monitoring.",
    url: "https://medizonenursingservices.com/services/lab-tests",
    provider: {
      "@type": "MedicalBusiness",
      name: "Medizone Nursing Services",
      areaServed: "Uttar Pradesh",
    },
    serviceType: "Laboratory Testing",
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

  const availableTests = [
    "Complete Blood Count (CBC)",
    "Blood Sugar Tests",
    "Lipid Profile",
    "Liver Function Tests",
    "Kidney Function Tests",
    "Thyroid Function Tests",
    "Urine Analysis",
    "Stool Tests",
    "Hormone Tests",
    "Vitamin D Tests",
    "Cardiac Markers",
    "Tumor Markers",
    "Infectious Disease Tests",
    "Allergy Tests",
    "Pregnancy Tests",
    "Genetic Tests",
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
          icon={<Activity className="w-4 h-4" />}
          badge="Lab Tests"
          title="Professional"
          subtitle="Laboratory Testing"
          description="Professional laboratory testing services at home with accurate sample collection and timely results for comprehensive health monitoring."
          highlightedWords={["Professional", "laboratory", "testing", "accurate", "timely"]}
        />

        {/* Service Overview */}
        <section className="py-24 bg-white">
          <div className="container px-4 mx-auto">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <h2 className="mb-6 text-4xl font-black text-slate-900">
                  Comprehensive Lab Testing at Home
                </h2>
                <p className="mb-8 text-xl font-medium leading-relaxed text-slate-600">
                  Our professional laboratory testing services bring the convenience of comprehensive health monitoring right to your doorstep. With certified phlebotomists and state-of-the-art collection methods, we ensure accurate results and timely delivery.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-emerald-500" />
                    <span className="font-medium text-slate-700">Professional sample collection by certified staff</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-emerald-500" />
                    <span className="font-medium text-slate-700">Wide range of diagnostic tests available</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-emerald-500" />
                    <span className="font-medium text-slate-700">Quick turnaround time with online reports</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-emerald-500" />
                    <span className="font-medium text-slate-700">Home comfort and privacy maintained</span>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="p-8 border shadow-xl bg-gradient-to-br from-yellow-50 to-orange-50 rounded-3xl border-yellow-200/50">
                  <div className="flex items-center justify-center w-16 h-16 mb-6 bg-yellow-500 rounded-2xl">
                    <Microscope className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="mb-4 text-2xl font-black text-slate-900">
                    Available Tests
                  </h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    {availableTests.slice(0, 8).map((test, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                        <span className="font-medium text-slate-600">{test}</span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-sm text-slate-500">
                    And many more specialized tests available...
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Service Features */}
        <section className="py-24 bg-gradient-to-br from-slate-50 to-emerald-50/30">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                Why Choose Our Lab Testing Services?
              </h2>
              <p className="text-xl font-medium text-slate-600">
                Quality healthcare delivered with care and professionalism
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {serviceFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="p-8 text-center transition-all duration-300 transform bg-white border shadow-xl group rounded-3xl hover:shadow-3xl hover:-translate-y-4 border-slate-200/50"
                >
                  <div className="bg-[#ee7f1a] w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                    <div className="text-white">{feature.icon}</div>
                  </div>

                  <h3 className="mb-4 text-xl font-black text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="font-medium leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-24 bg-white">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                How It Works
              </h2>
              <p className="text-xl font-medium text-slate-600">
                Simple and convenient lab testing process
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <div className="text-center">
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 bg-yellow-500 rounded-2xl">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-4 text-xl font-black text-slate-900">
                  Book Appointment
                </h3>
                <p className="font-medium text-slate-600">
                  Call us or book online to schedule your lab test appointment
                </p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 bg-blue-500 rounded-2xl">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-4 text-xl font-black text-slate-900">
                  Home Visit
                </h3>
                <p className="font-medium text-slate-600">
                  Our certified phlebotomist visits your home at scheduled time
                </p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 bg-emerald-500 rounded-2xl">
                  <Microscope className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-4 text-xl font-black text-slate-900">
                  Sample Collection
                </h3>
                <p className="font-medium text-slate-600">
                  Professional sample collection with proper safety protocols
                </p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 bg-purple-500 rounded-2xl">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-4 text-xl font-black text-slate-900">
                  Get Results
                </h3>
                <p className="font-medium text-slate-600">
                  Receive accurate results online within 24-48 hours
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Service Locations */}
        <section className="py-24 bg-gradient-to-br from-slate-50 to-emerald-50/30">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                Our Service Locations
              </h2>
              <p className="text-xl font-medium text-slate-600">
                We provide our services across major cities in India. Find your nearest location.
              </p>
            </div>
          </div>
        </section>

                {/* FAQ Section */}
        <ServiceFAQ
          serviceId="lab-tests"
          serviceName="Lab Tests"
        />

        {/* CTA Section */}
        <ServiceCTA 
          title="Ready to Book Your Lab Test?"
          description="Contact us today to schedule your lab test appointment and get comprehensive health monitoring at home."
        />

        <PageSections />
        <Footer />
      </main>
    </>
  );
};

export default LabTestsPage; 