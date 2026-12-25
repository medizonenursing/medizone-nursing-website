"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { notFound } from "next/navigation";
import Head from "next/head";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import QueryForm from "@/components/QueryForm";
import { getLocationById, LocationData } from "@/data/locations";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  Star,
  CheckCircle,
  Users,
  Heart,
  Activity,
  Shield,
  Award,
  ChevronLeft,
  ChevronRight,
  UserCheck,
  Baby,
  Scissors,
  Package,
  Truck,
  Settings,
  Calendar,
  Stethoscope,
  Building2,
  Ambulance,
  Pill,
  Syringe,
  Thermometer,
  Badge,
  Microscope,
  Zap,
  Target,
  Globe,
  TrendingUp,
  ThumbsUp,
  Clock3,
  Home,
  Map,
  Navigation,
} from "lucide-react";

const DynamicLocationPage = () => {
  const params = useParams();
  const cityId = params.city as string;
  const [currentReview, setCurrentReview] = useState(0);

  // Get location data
  const location: LocationData | undefined = getLocationById(cityId);

  // If location not found, show 404
  if (!location) {
    notFound();
  }

  // Icon mapping for services
  const serviceIconMap = {
    "Patient Care At Home": <Heart className="w-6 h-6" />,
    "Male/Female Nurses": <UserCheck className="w-6 h-6" />,
    "Male/Female Nursing Attendants": <Users className="w-6 h-6" />,
    "Elder/Old & Senior Citizen Takecare": <Heart className="w-6 h-6" />,
    "Physiotherapy Service": <Activity className="w-6 h-6" />,
    "Ayahs for Baby/Elder Care": <Baby className="w-6 h-6" />,
    "Baby Care/New Born Baby Care": <Baby className="w-6 h-6" />,
    "Tracheostomy Care": <Scissors className="w-6 h-6" />,
    "Injection On Call": <Activity className="w-6 h-6" />,
    "Medical Equipments on Rent/Sale": <Shield className="w-6 h-6" />,
  };

  // Convert services to the format expected by the component
  const services = location.services.map((serviceName) => ({
    name: serviceName,
    icon: serviceIconMap[serviceName as keyof typeof serviceIconMap] || (
      <Heart className="w-6 h-6" />
    ),
    description: `Professional ${serviceName.toLowerCase()} services in ${
      location.name
    }`,
    features: ["24/7 Care", "Certified Staff", "Professional Service"],
  }));

  const serviceFeatures = [
    {
      icon: <Truck className="w-10 h-10" />,
      title: "Fast Delivery",
      description: `Professional delivery and setup at your home in ${location.name}`,
    },
    {
      icon: <Settings className="w-10 h-10" />,
      title: "Installation & Training",
      description: "Complete setup and training for proper usage",
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: "Quality Assured",
      description: "All equipment is certified and sanitized",
    },
    {
      icon: <Clock className="w-10 h-10" />,
      title: "24/7 Support",
      description: `Round-the-clock technical support in ${location.name}`,
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % location.clientReviews.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [location.clientReviews.length]);

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % location.clientReviews.length);
  };

  const prevReview = () => {
    setCurrentReview(
      (prev) =>
        (prev - 1 + location.clientReviews.length) %
        location.clientReviews.length
    );
  };

  // Generate SEO metadata
  const pageTitle = `Nursing Care Services in ${location.name} | Medizone Nursing Services`;
  const pageDescription = `Professional nursing care services in ${location.name}, ${location.state}. 24/7 home healthcare with certified nurses, patient care, physiotherapy, and medical equipment. Call ${location.phone} for immediate assistance.`;
  const pageKeywords = `nursing care ${location.name}, home healthcare ${location.name}, patient care ${location.name}, certified nurses ${location.name}, physiotherapy ${location.name}, medical equipment ${location.name}, 24/7 nursing ${location.name}, ${location.state} nursing services`;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={pageKeywords} />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content={`https://medizonenursingservices.com/locations/${location.id}`}
        />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={location.image} />
        <meta property="og:site_name" content="Medizone Nursing Services" />
        <meta property="og:locale" content="en_IN" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta
          property="twitter:url"
          content={`https://medizonenursingservices.com/locations/${location.id}`}
        />
        <meta property="twitter:title" content={pageTitle} />
        <meta property="twitter:description" content={pageDescription} />
        <meta property="twitter:image" content={location.image} />

        {/* Additional SEO */}
        <meta
          name="geo.region"
          content={`IN-${location.state.replace(" ", "-")}`}
        />
        <meta name="geo.placename" content={location.name} />
        <meta name="geo.position" content="26.8467;80.9462" />
        <meta name="ICBM" content="26.8467, 80.9462" />

        {/* Canonical URL */}
        <link
          rel="canonical"
          href={`https://medizonenursingservices.com/locations/${location.id}`}
        />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(location.structuredData),
          }}
        />
      </Head>

      <main className="min-h-screen bg-white" role="main">
        <Header />

        <PageHero
          icon={<MapPin className="w-4 h-4" />}
          badge={`Nursing Care in ${location.name}`}
          title="Home Healthcare"
          subtitle="Services"
          description={location.description}
          highlightedWords={[
            "professional",
            "nursing",
            "certified",
            "24/7",
            location.name,
          ]}
        />

        {/* Hero Section */}
        <section className="py-10 bg-white">
          <div className="container px-4 mx-auto">
            <div className="grid items-center gap-16 lg:grid-cols-2">
              <div>
                <h1 className="mb-6 text-5xl font-black text-slate-900">
                  nursing care in {location.name.toLowerCase()}
                </h1>

                <div className="space-y-8">
                  <div className="p-8 border bg-gradient-to-r from-emerald-50 to-teal-50 rounded-3xl border-emerald-200/50">
                    <h2 className="mb-4 text-2xl font-black text-slate-900">
                      Skilled Nursing, Right at Your Doorstep
                    </h2>
                    <p className="font-medium leading-relaxed text-slate-700">
                      Our certified nurses provide professional medical care in
                      the comfort of your home in {location.name}, ensuring you
                      receive hospital-quality treatment without the stress of
                      travel.
                    </p>
                  </div>

                  <div className="p-8 border bg-gradient-to-r from-blue-50 to-cyan-50 rounded-3xl border-blue-200/50">
                    <h2 className="mb-4 text-2xl font-black text-slate-900">
                      Comprehensive Care Plans
                    </h2>
                    <p className="font-medium leading-relaxed text-slate-700">
                      From post-operative care to chronic condition management,
                      our nursing services in {location.name} are tailored to
                      meet your specific health needs, promoting faster recovery
                      and better outcomes.
                    </p>
                  </div>

                  <div className="p-8 border bg-gradient-to-r from-purple-50 to-violet-50 rounded-3xl border-purple-200/50">
                    <h2 className="mb-4 text-2xl font-black text-slate-900">
                      Trusted Professionals, Compassionate Support
                    </h2>
                    <p className="font-medium leading-relaxed text-slate-700">
                      With rigorous training and background checks, our nurses
                      in {location.name} are not only skilled but also
                      empathetic, offering both medical expertise and emotional
                      support.
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <button className="bg-[#ee7f1a] text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-[#d66a0f] transition-all transform hover:scale-105 flex items-center justify-center space-x-3 shadow-xl">
                    <Phone className="w-5 h-5" />
                    <span>Book Appointment</span>
                  </button>
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-[#ee7f1a] to-orange-500 rounded-3xl p-8 text-white">
                  <h3 className="mb-6 text-2xl font-black">
                    Contact Information
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5" />
                      <span className="font-bold">{location.phone}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5" />
                      <span className="font-medium">{location.email}</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <MapPin className="flex-shrink-0 w-5 h-5 mt-1" />
                      <span className="font-medium">{location.address}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5" />
                      <span className="font-medium">24/7 Available</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-16 bg-gradient-to-r from-[#ee7f1a] to-orange-500">
          <div className="container px-4 mx-auto">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-black text-white">
                Trusted Healthcare in {location.name}
              </h2>
              <p className="text-xl font-medium text-orange-100">
                Numbers that speak for our commitment to excellence
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <div className="text-center">
                <div className="p-6 bg-white/20 backdrop-blur-sm rounded-2xl">
                  <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-full bg-white/30">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <div className="mb-2 text-3xl font-black text-white">
                    {location.reviews}+
                  </div>
                  <div className="font-semibold text-orange-100">
                    Happy Patients
                  </div>
                </div>
              </div>

              <div className="text-center">
                <div className="p-6 bg-white/20 backdrop-blur-sm rounded-2xl">
                  <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-full bg-white/30">
                    <Star className="w-8 h-8 text-white" />
                  </div>
                  <div className="mb-2 text-3xl font-black text-white">
                    {location.rating}
                  </div>
                  <div className="font-semibold text-orange-100">
                    Average Rating
                  </div>
                </div>
              </div>

              <div className="text-center">
                <div className="p-6 bg-white/20 backdrop-blur-sm rounded-2xl">
                  <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-full bg-white/30">
                    <Clock className="w-8 h-8 text-white" />
                  </div>
                  <div className="mb-2 text-3xl font-black text-white">
                    24/7
                  </div>
                  <div className="font-semibold text-orange-100">Available</div>
                </div>
              </div>

              <div className="text-center">
                <div className="p-6 bg-white/20 backdrop-blur-sm rounded-2xl">
                  <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-full bg-white/30">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <div className="mb-2 text-3xl font-black text-white">
                    100%
                  </div>
                  <div className="font-semibold text-orange-100">
                    Certified Staff
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-24 bg-gradient-to-br from-slate-50 to-emerald-50/30">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                Our Nursing Services in {location.name}
              </h2>
              <p className="text-xl font-medium text-slate-600">
                Comprehensive healthcare solutions tailored for {location.name}{" "}
                residents
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="p-8 transition-all duration-300 transform bg-white border shadow-xl rounded-3xl hover:shadow-3xl hover:-translate-y-2 border-slate-200/50"
                >
                  <div className="bg-[#ee7f1a] w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                    <div className="text-white">{service.icon}</div>
                  </div>

                  <h3 className="mb-4 text-xl font-black text-slate-900">
                    {service.name}
                  </h3>

                  <p className="mb-6 font-medium leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="flex items-center space-x-2"
                      >
                        <CheckCircle className="flex-shrink-0 w-4 h-4 text-emerald-500" />
                        <span className="text-sm font-medium text-slate-700">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Areas Coverage */}
        <section className="py-24 bg-white">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                Service Areas in {location.name}
              </h2>
              <p className="text-xl font-medium text-slate-600">
                We provide comprehensive nursing care across all major areas of{" "}
                {location.name}
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="p-6 border bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl border-blue-200/50">
                <div className="flex items-center mb-4">
                  <Map className="w-8 h-8 mr-3 text-blue-600" />
                  <h3 className="text-xl font-bold text-slate-900">
                    Central {location.name}
                  </h3>
                </div>
                <p className="font-medium text-slate-600">
                  Complete nursing services in the heart of {location.name},
                  covering all major residential and commercial areas.
                </p>
              </div>

              <div className="p-6 border bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border-green-200/50">
                <div className="flex items-center mb-4">
                  <Building2 className="w-8 h-8 mr-3 text-green-600" />
                  <h3 className="text-xl font-bold text-slate-900">
                    Residential Areas
                  </h3>
                </div>
                <p className="font-medium text-slate-600">
                  Home-based care services for all residential colonies and
                  housing societies in {location.name}.
                </p>
              </div>

              <div className="p-6 border bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl border-purple-200/50">
                <div className="flex items-center mb-4">
                  <Building2 className="w-8 h-8 mr-3 text-purple-600" />
                  <h3 className="text-xl font-bold text-slate-900">
                    Hospital Vicinity
                  </h3>
                </div>
                <p className="font-medium text-slate-600">
                  Post-discharge care and follow-up services near major
                  hospitals in {location.name}.
                </p>
              </div>
            </div>

            <div className="mt-12 text-center">
              <div className="inline-flex items-center space-x-2 bg-[#ee7f1a] text-white px-6 py-3 rounded-xl font-semibold">
                <Navigation className="w-5 h-5" />
                <span>Service Available in All Areas of {location.name}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Patient Testimonials */}
        <section className="py-24 bg-white">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                Patient Testimonials
              </h2>
              <p className="text-xl font-medium text-slate-600">
                What our patients in {location.name} say about our nursing
                services
              </p>
            </div>

            <div className="relative max-w-4xl mx-auto">
              <div className="relative overflow-hidden bg-white border shadow-xl rounded-3xl border-slate-200/50">
                <div
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentReview * 100}%)` }}
                >
                  {location.clientReviews.map((review, index) => (
                    <div key={index} className="flex-shrink-0 w-full p-8">
                      <div className="flex items-center mb-6 space-x-4">
                        <div className="w-16 h-16 overflow-hidden rounded-full">
                          <img
                            src={review.photo}
                            alt={review.name}
                            className="object-cover w-full h-full"
                          />
                        </div>
                        <div>
                          <div className="flex items-center mb-2 space-x-1">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star
                                key={i}
                                className="w-5 h-5 text-yellow-400 fill-current"
                              />
                            ))}
                          </div>
                          <div className="font-bold text-slate-900">
                            {review.name}
                          </div>
                          <div className="text-sm text-slate-500">
                            {review.location}
                          </div>
                        </div>
                      </div>

                      <p className="text-lg italic font-medium leading-relaxed text-slate-600">
                        "{review.review}"
                      </p>
                    </div>
                  ))}
                </div>

                <button
                  onClick={prevReview}
                  className="absolute z-10 flex items-center justify-center w-12 h-12 transition-all transform -translate-y-1/2 rounded-full shadow-lg left-4 top-1/2 bg-white/90 hover:bg-white text-slate-900 hover:shadow-xl"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <button
                  onClick={nextReview}
                  className="absolute z-10 flex items-center justify-center w-12 h-12 transition-all transform -translate-y-1/2 rounded-full shadow-lg right-4 top-1/2 bg-white/90 hover:bg-white text-slate-900 hover:shadow-xl"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                <div className="absolute flex space-x-2 transform -translate-x-1/2 bottom-4 left-1/2">
                  {location.clientReviews.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentReview(index)}
                      className={`w-3 h-3 rounded-full transition-all ${
                        index === currentReview
                          ? "bg-[#ee7f1a] scale-125"
                          : "bg-slate-300 hover:bg-slate-400"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-24 bg-gradient-to-br from-slate-50 to-emerald-50/30">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                Why Choose Medizone in {location.name}?
              </h2>
              <p className="max-w-3xl mx-auto text-xl font-medium text-slate-600">
                We are the most trusted home healthcare provider in{" "}
                {location.name}, {location.state}
              </p>
            </div>

            <div className="grid gap-8 mb-16 md:grid-cols-2 lg:grid-cols-3">
              <div className="p-8 transition-all duration-300 bg-white border shadow-xl rounded-3xl border-slate-200/50 hover:shadow-2xl">
                <div className="flex items-center justify-center w-16 h-16 mb-6 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl">
                  <Stethoscope className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-4 text-xl font-black text-slate-900">
                  Certified Professionals
                </h3>
                <p className="font-medium leading-relaxed text-slate-600">
                  All our nurses in {location.name} are certified, experienced,
                  and undergo rigorous background checks for your safety.
                </p>
              </div>

              <div className="p-8 transition-all duration-300 bg-white border shadow-xl rounded-3xl border-slate-200/50 hover:shadow-2xl">
                <div className="flex items-center justify-center w-16 h-16 mb-6 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl">
                  <Home className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-4 text-xl font-black text-slate-900">
                  Home Comfort
                </h3>
                <p className="font-medium leading-relaxed text-slate-600">
                  Receive hospital-quality care in the comfort of your own home
                  in {location.name}, reducing stress and promoting faster
                  recovery.
                </p>
              </div>

              <div className="p-8 transition-all duration-300 bg-white border shadow-xl rounded-3xl border-slate-200/50 hover:shadow-2xl">
                <div className="flex items-center justify-center w-16 h-16 mb-6 bg-gradient-to-br from-purple-500 to-violet-500 rounded-2xl">
                  <Clock3 className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-4 text-xl font-black text-slate-900">
                  24/7 Availability
                </h3>
                <p className="font-medium leading-relaxed text-slate-600">
                  Round-the-clock nursing care available in {location.name} for
                  emergencies and continuous patient monitoring.
                </p>
              </div>

              <div className="p-8 transition-all duration-300 bg-white border shadow-xl rounded-3xl border-slate-200/50 hover:shadow-2xl">
                <div className="flex items-center justify-center w-16 h-16 mb-6 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-4 text-xl font-black text-slate-900">
                  Quality Assured
                </h3>
                <p className="font-medium leading-relaxed text-slate-600">
                  All medical equipment and supplies used in {location.name} are
                  certified, sanitized, and of the highest quality.
                </p>
              </div>

              <div className="p-8 transition-all duration-300 bg-white border shadow-xl rounded-3xl border-slate-200/50 hover:shadow-2xl">
                <div className="flex items-center justify-center w-16 h-16 mb-6 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-4 text-xl font-black text-slate-900">
                  Compassionate Care
                </h3>
                <p className="font-medium leading-relaxed text-slate-600">
                  Our nurses in {location.name} provide not just medical care
                  but also emotional support and companionship.
                </p>
              </div>

              <div className="p-8 transition-all duration-300 bg-white border shadow-xl rounded-3xl border-slate-200/50 hover:shadow-2xl">
                <div className="flex items-center justify-center w-16 h-16 mb-6 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-4 text-xl font-black text-slate-900">
                  Proven Results
                </h3>
                <p className="font-medium leading-relaxed text-slate-600">
                  With {location.reviews}+ satisfied patients in {location.name}
                  , our track record speaks for itself.
                </p>
              </div>
            </div>

            <div className="grid items-center gap-16 lg:grid-cols-2">
              <div>
                <h3 className="mb-6 text-3xl font-black text-slate-900">
                  How Can We Help You in {location.name}?
                </h3>
                <p className="mb-6 text-lg font-medium leading-relaxed text-slate-700">
                  Through unwavering dedication to this objective, Medizone has
                  established itself as a leading home nursing service in
                  {location.name}, earning praise from both previous patients
                  and industry experts.
                </p>
                <p className="mb-6 text-lg font-medium leading-relaxed text-slate-700">
                  With Medizone, you're not just getting a service; you're
                  gaining a partner in your journey to recovery and well-being.
                  We also offer a range of superior healthcare services,
                  including doctor consultations, medical equipment,
                  physiotherapy, and dedicated trained attendants.
                </p>
                <p className="text-lg font-medium leading-relaxed text-slate-700">
                  We also offer services such as nebulization, ICU care,
                  injection, infusion, mental health care, post operative care
                  at home and so on. Rely on us for top-tier healthcare
                  solutions tailored to your requirements in {location.name}.
                </p>
              </div>

              <div className="p-8 bg-white border shadow-xl rounded-3xl border-slate-200/50">
                <h3 className="mb-6 text-2xl font-black text-slate-900">
                  Quick Contact
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-[#ee7f1a]" />
                    <span className="font-bold text-slate-900">
                      {location.phone}
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-[#ee7f1a]" />
                    <span className="font-medium text-slate-700">
                      {location.email}
                    </span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-[#ee7f1a] mt-1 flex-shrink-0" />
                    <span className="font-medium text-slate-700">
                      {location.address}
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-[#ee7f1a]" />
                    <span className="font-medium text-slate-700">
                      24/7 Available for Emergency
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-white">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                Frequently Asked Questions
              </h2>
              <p className="text-xl font-medium text-slate-600">
                Quick answers to common questions about nursing services in{" "}
                {location.name}
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              {location.faqs.map((faq, index) => (
                <div
                  key={index}
                  className="p-6 transition-all duration-300 bg-white border shadow-xl rounded-3xl border-slate-200/50 hover:shadow-2xl"
                >
                  <h3 className="mb-3 text-lg font-black text-slate-900">
                    {faq.question}
                  </h3>
                  <p className="font-medium leading-relaxed text-slate-600">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <div className="p-8 bg-gradient-to-r from-[#ee7f1a] to-orange-500 rounded-3xl text-white">
                <h3 className="mb-4 text-2xl font-black">
                  Still Have Questions?
                </h3>
                <p className="mb-6 font-medium text-orange-100">
                  Our team in {location.name} is here to help you with any
                  questions about our nursing services.
                </p>
                <div className="flex flex-col justify-center gap-4 sm:flex-row">
                  <a
                    href={`tel:${location.phone}`}
                    className="bg-white text-[#ee7f1a] px-6 py-3 rounded-xl font-bold hover:bg-orange-50 transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
                  >
                    <Phone className="w-5 h-5" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={`mailto:${location.email}`}
                    className="border-2 border-white text-white px-6 py-3 rounded-xl font-bold hover:bg-white hover:text-[#ee7f1a] transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
                  >
                    <Mail className="w-5 h-5" />
                    <span>Email Us</span>
                  </a>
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
                Why Choose Our Services
              </h2>
              <p className="text-xl font-medium text-slate-600">
                Professional services with quality assurance in {location.name}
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

        {/* Final CTA Section */}
        <section className="relative py-24 overflow-hidden bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="container relative z-10 px-4 mx-auto">
            <div className="mb-12 text-center">
              <h2 className="mb-6 text-4xl font-black text-white">
                Ready to Get Professional Nursing Care in {location.name}?
              </h2>
              <p className="max-w-3xl mx-auto text-xl font-medium text-blue-100">
                Join {location.reviews}+ satisfied patients who trust Medizone
                for their home healthcare needs in {location.name},{" "}
                {location.state}.
              </p>
            </div>

            <div className="grid gap-8 mb-12 md:grid-cols-3">
              <div className="text-center">
                <div className="flex items-center justify-center w-20 h-20 mx-auto mb-4 rounded-full bg-white/20 backdrop-blur-sm">
                  <Phone className="w-10 h-10 text-white" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-white">Call Now</h3>
                <p className="font-medium text-blue-100">{location.phone}</p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center w-20 h-20 mx-auto mb-4 rounded-full bg-white/20 backdrop-blur-sm">
                  <Mail className="w-10 h-10 text-white" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-white">Email Us</h3>
                <p className="font-medium text-blue-100">{location.email}</p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center w-20 h-20 mx-auto mb-4 rounded-full bg-white/20 backdrop-blur-sm">
                  <MapPin className="w-10 h-10 text-white" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-white">Visit Us</h3>
                <p className="font-medium text-blue-100">{location.address}</p>
              </div>
            </div>

            <div className="text-center">
              <div className="inline-flex flex-col gap-4 sm:flex-row">
                <a
                  href={`tel:${location.phone}`}
                  className="bg-[#ee7f1a] text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-[#d66a0f] transition-all transform hover:scale-105 flex items-center justify-center space-x-3 shadow-2xl"
                >
                  <Phone className="w-6 h-6" />
                  <span>Book Appointment Now</span>
                </a>
                <a
                  href={`mailto:${location.email}`}
                  className="flex items-center justify-center px-8 py-4 space-x-3 text-lg font-bold text-white transition-all transform border-2 border-white rounded-2xl hover:bg-white hover:text-slate-900 hover:scale-105"
                >
                  <Mail className="w-6 h-6" />
                  <span>Get Free Consultation</span>
                </a>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-2 text-xs sm:space-x-3 lg:space-x-4 text-slate-400">
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="w-3 h-3 text-emerald-500" />
                    <span>Free Consultation</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="w-3 h-3 text-emerald-500" />
                    <span>24/7 Support</span>
                  </div>
                </div>
          </div>
        </section>

        {/* Query Form Section */}
        <QueryForm
          cityName={location.name}
          phoneNumber={location.phone}
          email={location.email}
          address={location.address}
        />

        <Footer />
      </main>
    </>
  );
};

export default DynamicLocationPage;
