"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";
import BookConsultationButton from "@/components/BookConsultationButton";
import { homeServices } from "@/data/homeServices";
import { getLocationServiceFaqs } from "@/data/locationFaqs";
import TrustedReviewsSection from "@/components/TrustedReviewsSection";
import type { PublicLocation } from "@/lib/api";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Star,
  CheckCircle,
  Users,
  Heart,
  Activity,
  Shield,
  UserCheck,
  Baby,
  Package,
  Truck,
  Settings,
  Stethoscope,
  Building2,
  Syringe,
  TrendingUp,
  Clock3,
  Home,
  Map,
  Navigation,
  ChevronDown,
  ArrowRight,
  User,
  FlaskConical,
  Wind,
  HeartPulse,
  Scissors,
  Monitor,
  Droplet,
  Droplets,
  Microscope,
  ShieldAlert,
  Zap,
  Brain,
} from "lucide-react";

const serviceIconMap: Record<string, ReactNode> = {
  Home: <Home className="w-6 h-6" />,
  UserCheck: <UserCheck className="w-6 h-6" />,
  Users: <Users className="w-6 h-6" />,
  User: <User className="w-6 h-6" />,
  Baby: <Baby className="w-6 h-6" />,
  Activity: <Activity className="w-6 h-6" />,
  Syringe: <Syringe className="w-6 h-6" />,
  FlaskConical: <FlaskConical className="w-6 h-6" />,
  Package: <Package className="w-6 h-6" />,
  Wind: <Wind className="w-6 h-6" />,
  HeartPulse: <HeartPulse className="w-6 h-6" />,
  Scissors: <Scissors className="w-6 h-6" />,
  Monitor: <Monitor className="w-6 h-6" />,
  Stethoscope: <Stethoscope className="w-6 h-6" />,
  Droplet: <Droplet className="w-6 h-6" />,
  Droplets: <Droplets className="w-6 h-6" />,
  Microscope: <Microscope className="w-6 h-6" />,
  ShieldAlert: <ShieldAlert className="w-6 h-6" />,
  Heart: <Heart className="w-6 h-6" />,
  Zap: <Zap className="w-6 h-6" />,
  Shield: <Shield className="w-6 h-6" />,
  Brain: <Brain className="w-6 h-6" />,
};

const LocationCityView = ({
  location,
  jsonLd,
}: {
  location: PublicLocation;
  jsonLd: object;
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const reviewCount = 1200;
  const rating = 4.7;

  // Same full services list as the home page, for every location
  const services = homeServices.map((service) => ({
    id: service.id,
    name: service.title,
    url: service.url,
    icon: serviceIconMap[service.icon] || <Heart className="w-6 h-6" />,
    description: service.description,
    features: service.features,
  }));

  // Service-name FAQs personalized for this city (at least 5)
  const faqs = getLocationServiceFaqs(location.name);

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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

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
        {/* How can i help section */}
        <section className="py-24 bg-gradient-to-br from-slate-50 to-emerald-50/30">
          <div className="container px-4 mx-auto">
            <div className="grid items-center gap-16 lg:grid-cols-2 mb-8">
              <div>
                <h3 className="mb-6 text-3xl font-black text-slate-900">
                  How Can We Help You in {location.name}?
                </h3>
                <p className="mb-6 text-lg font-medium leading-relaxed text-slate-700">
                  Through unwavering dedication to this objective, Medizone
                  Nursing Services has established itself as a leading home
                  nursing service in {location.name}, earning praise from both
                  previous patients and industry experts.
                </p>
                <p className="mb-6 text-lg font-medium leading-relaxed text-slate-700">
                  With Medizone Nursing Services, you're not just getting a
                  service; you're gaining a partner in your journey to recovery
                  and well-being. We also offer a range of superior healthcare
                  services, including doctor consultations, medical equipment,
                  physiotherapy, and dedicated trained attendants.
                </p>
                <p className="text-lg font-medium leading-relaxed text-slate-700">
                  We also offer services such as nebulization, ICU care,
                  injection, infusion, mental health care, post operative care
                  at home and so on. Rely on us for top-tier healthcare
                  solutions tailored to your requirements in {location.name}.
                </p>
              </div>

              <div className="p-8 border shadow-xl rounded-3xl bg-orange-50/80 border-orange-200">
                <h3 className="mb-6 text-2xl font-black text-orange-900">
                  Quick Contact
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-orange-600" />
                    <span className="font-bold text-orange-900">
                      {location.phone}
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-orange-600" />
                    <span className="font-medium text-orange-800">
                      {location.email}
                    </span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
                    <span className="font-medium text-orange-800">
                      {location.address}
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-orange-600" />
                    <span className="font-medium text-orange-800">
                      24/7 Available for Emergency
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className=" text-center">
              <h2 className="mb-2 text-4xl font-black text-slate-900">
                Why Choose Medizone in {location.name}?
              </h2>
              <p className="max-w-3xl mx-auto text-xl font-medium text-slate-600">
                We are the most trusted home healthcare provider in{" "}
                {location.name}, {location.state}
              </p>
            </div>

            <div className="grid gap-8 mb-16 md:grid-cols-2 lg:grid-cols-3">
              <div className="p-8 transition-all duration-300 border shadow-xl rounded-3xl hover:shadow-2xl bg-blue-50/80 border-blue-200 text-blue-900">
                <div className="flex items-center justify-center w-16 h-16 mb-6 bg-blue-100 text-blue-600 rounded-2xl">
                  <Stethoscope className="w-8 h-8" />
                </div>
                <h3 className="mb-4 text-xl font-black">
                  Certified Professionals
                </h3>
                <p className="font-medium leading-relaxed text-blue-800">
                  All our nurses in {location.name} are certified, experienced,
                  and undergo rigorous background checks for your safety.
                </p>
              </div>

              <div className="p-8 transition-all duration-300 border shadow-xl rounded-3xl hover:shadow-2xl bg-emerald-50/80 border-emerald-200 text-emerald-900">
                <div className="flex items-center justify-center w-16 h-16 mb-6 bg-emerald-100 text-emerald-600 rounded-2xl">
                  <Home className="w-8 h-8" />
                </div>
                <h3 className="mb-4 text-xl font-black">Home Comfort</h3>
                <p className="font-medium leading-relaxed text-emerald-800">
                  Receive hospital-quality care in the comfort of your own home
                  in {location.name}, reducing stress and promoting faster
                  recovery.
                </p>
              </div>

              <div className="p-8 transition-all duration-300 border shadow-xl rounded-3xl hover:shadow-2xl bg-purple-50/80 border-purple-200 text-purple-900">
                <div className="flex items-center justify-center w-16 h-16 mb-6 bg-purple-100 text-purple-600 rounded-2xl">
                  <Clock3 className="w-8 h-8" />
                </div>
                <h3 className="mb-4 text-xl font-black">24/7 Availability</h3>
                <p className="font-medium leading-relaxed text-purple-800">
                  Round-the-clock nursing care available in {location.name} for
                  emergencies and continuous patient monitoring.
                </p>
              </div>

              <div className="p-8 transition-all duration-300 border shadow-xl rounded-3xl hover:shadow-2xl bg-orange-50/80 border-orange-200 text-orange-900">
                <div className="flex items-center justify-center w-16 h-16 mb-6 bg-orange-100 text-orange-600 rounded-2xl">
                  <Shield className="w-8 h-8" />
                </div>
                <h3 className="mb-4 text-xl font-black">Quality Assured</h3>
                <p className="font-medium leading-relaxed text-orange-800">
                  All medical equipment and supplies used in {location.name} are
                  certified, sanitized, and of the highest quality.
                </p>
              </div>

              <div className="p-8 transition-all duration-300 border shadow-xl rounded-3xl hover:shadow-2xl bg-cyan-50/80 border-cyan-200 text-cyan-900">
                <div className="flex items-center justify-center w-16 h-16 mb-6 bg-cyan-100 text-cyan-600 rounded-2xl">
                  <Heart className="w-8 h-8" />
                </div>
                <h3 className="mb-4 text-xl font-black">Compassionate Care</h3>
                <p className="font-medium leading-relaxed text-cyan-800">
                  Our nurses in {location.name} provide not just medical care
                  but also emotional support and companionship.
                </p>
              </div>

              <div className="p-8 transition-all duration-300 border shadow-xl rounded-3xl hover:shadow-2xl bg-indigo-50/80 border-indigo-200 text-indigo-900">
                <div className="flex items-center justify-center w-16 h-16 mb-6 bg-indigo-100 text-indigo-600 rounded-2xl">
                  <TrendingUp className="w-8 h-8" />
                </div>
                <h3 className="mb-4 text-xl font-black">Proven Results</h3>
                <p className="font-medium leading-relaxed text-indigo-800">
                  With {reviewCount}+ satisfied patients in {location.name}, our
                  track record speaks for itself.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Hero Section */}
        <section className="py-10 bg-white">
          <div className="container px-4 mx-auto">
            <div className="grid items-center gap-16 lg:grid-cols-2">
              <div>
                <h1 className="mb-6 text-5xl font-black text-slate-900">
                  Medizone nursing care in {location.name.toLowerCase()}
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
                  <BookConsultationButton
                    className="bg-[#ee7f1a] text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-[#d66a0f] transition-all transform hover:scale-105 inline-flex items-center justify-center space-x-3 shadow-xl"
                    aria-label={`Book appointment in ${location.name}`}
                  >
                    <Phone className="w-5 h-5" />
                    <span>Book Appointment</span>
                  </BookConsultationButton>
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
                    {reviewCount}+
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
                    {rating}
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
              {services.map((service, index) => {
                const theme = [
                  {
                    cardBg: "#d1fae5",
                    borderCol: "#6ee7b7",
                    iconBg: "#a7f3d0",
                    text: "text-emerald-900",
                    iconCol: "text-emerald-600",
                  },
                  {
                    cardBg: "#dbeafe",
                    borderCol: "#93c5fd",
                    iconBg: "#bfdbfe",
                    text: "text-blue-900",
                    iconCol: "text-blue-600",
                  },
                  {
                    cardBg: "#ede9fe",
                    borderCol: "#c4b5fd",
                    iconBg: "#ddd6fe",
                    text: "text-purple-900",
                    iconCol: "text-purple-600",
                  },
                  {
                    cardBg: "#ffedd5",
                    borderCol: "#fdba74",
                    iconBg: "#fed7aa",
                    text: "text-orange-900",
                    iconCol: "text-orange-600",
                  },
                  {
                    cardBg: "#ffe4e6",
                    borderCol: "#fda4af",
                    iconBg: "#fecdd3",
                    text: "text-rose-900",
                    iconCol: "text-rose-600",
                  },
                  {
                    cardBg: "#cffafe",
                    borderCol: "#67e8f9",
                    iconBg: "#a5f3fc",
                    text: "text-cyan-900",
                    iconCol: "text-cyan-600",
                  },
                ][index % 6];

                return (
                  <Link
                    key={service.id}
                    href={service.url}
                    className="p-8 transition-all duration-300 transform border shadow-xl rounded-3xl hover:shadow-2xl hover:-translate-y-2 block group"
                    style={{
                      backgroundColor: theme.cardBg,
                      borderColor: theme.borderCol,
                    }}
                  >
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                      style={{ backgroundColor: theme.iconBg }}
                    >
                      <div className={`${theme.iconCol}`}>{service.icon}</div>
                    </div>

                    <h3 className={`mb-4 text-xl font-black ${theme.text}`}>
                      {service.name}
                    </h3>

                    <p className="mb-6 font-medium leading-relaxed text-slate-700">
                      {service.description}
                    </p>

                    <div className="space-y-2 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          className="flex items-center space-x-2"
                        >
                          <CheckCircle
                            className={`flex-shrink-0 w-4 h-4 ${theme.iconCol}`}
                          />
                          <span className="text-sm font-medium text-slate-700">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div
                      className={`inline-flex items-center space-x-2 text-sm font-bold ${theme.iconCol} group-hover:translate-x-1 transition-transform`}
                    >
                      <span>Learn more</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </Link>
                );
              })}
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

        <section className="py-20 bg-slate-50">
          <div className="container px-4 mx-auto">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                Our Branches in {location.name}
              </h2>
              <p className="text-xl text-slate-600">
                Visit or call a Medizone office near you
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              {(location.branches || []).map((branch) => (
                <article
                  key={branch.slug}
                  className="overflow-hidden bg-white border shadow-lg rounded-3xl"
                >
                  {branch.mapEmbedUrl ? (
                    <iframe
                      title={`${branch.name} map`}
                      src={branch.mapEmbedUrl}
                      className="w-full h-52 border-0"
                      loading="lazy"
                    />
                  ) : null}
                  <div className="p-6 space-y-3">
                    <h3 className="text-2xl font-bold text-slate-900">
                      {branch.name}
                      {branch.isPrimary ? (
                        <span className="ml-2 text-xs font-semibold text-orange-700 bg-orange-100 px-2 py-1 rounded">
                          Primary
                        </span>
                      ) : null}
                    </h3>
                    <p className="text-slate-600">{branch.address}</p>
                    <p className="font-medium">
                      {branch.phone || location.phone}
                    </p>
                    <p className="text-sm text-slate-500">
                      {branch.hours || "24/7 Available"}
                    </p>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <Link
                        href={`/locations/${location.slug}/${branch.slug}`}
                        className="px-4 py-2 font-semibold text-white bg-[#525fe1] rounded-xl"
                      >
                        View details
                      </Link>
                      {branch.mapsUrl ? (
                        <a
                          href={branch.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 font-semibold border rounded-xl"
                        >
                          Get directions
                        </a>
                      ) : null}
                      {branch.gmbUrl ? (
                        <a
                          href={branch.gmbUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 font-semibold border rounded-xl"
                        >
                          Google profile
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Patient Testimonials - same as home page */}
        <TrustedReviewsSection />

        {/* Why Choose Us Section */}

        {/* FAQ Section */}
        <section className="py-24 bg-white">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-black text-slate-900">
                Frequently Asked Questions
              </h2>
              <p className="text-xl font-medium text-slate-600">
                Common questions about our healthcare services available in{" "}
                {location.name}
              </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                const theme = [
                  {
                    bg: "bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200 shadow-emerald-100/50",
                    text: "text-emerald-900",
                    icon: "bg-emerald-100 text-emerald-700",
                    border: "border-emerald-200/50",
                  },
                  {
                    bg: "bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 shadow-blue-100/50",
                    text: "text-blue-900",
                    icon: "bg-blue-100 text-blue-700",
                    border: "border-blue-200/50",
                  },
                  {
                    bg: "bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200 shadow-purple-100/50",
                    text: "text-purple-900",
                    icon: "bg-purple-100 text-purple-700",
                    border: "border-purple-200/50",
                  },
                  {
                    bg: "bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200 shadow-orange-100/50",
                    text: "text-orange-900",
                    icon: "bg-orange-100 text-orange-700",
                    border: "border-orange-200/50",
                  },
                ][index % 4];

                return (
                  <div
                    key={index}
                    className={`relative rounded-2xl overflow-hidden transition-all duration-300 transform border ${
                      isOpen
                        ? `${theme.bg} shadow-md scale-[1.01] z-10`
                        : "bg-white border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300"
                    }`}
                  >
                    <button
                      type="button"
                      className={`w-full relative z-10 flex items-center justify-between gap-4 text-left px-6 py-5 sm:px-8 sm:py-6 transition-colors group ${
                        isOpen
                          ? theme.text
                          : "text-slate-900 hover:text-[#525fe1]"
                      }`}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                    >
                      <span className="text-lg sm:text-xl font-bold pr-2 leading-tight">
                        {faq.question}
                      </span>
                      <div
                        className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isOpen
                            ? `${theme.icon} rotate-180`
                            : "bg-slate-100 text-[#525fe1] group-hover:bg-[#525fe1]/10"
                        }`}
                      >
                        <ChevronDown className="w-5 h-5" />
                      </div>
                    </button>

                    <div
                      className={`relative z-10 grid transition-all duration-300 ease-in-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div
                          className={`px-6 pb-6 sm:px-8 sm:pb-8 text-base sm:text-lg font-medium leading-relaxed ${
                            isOpen
                              ? `text-slate-700 border-t ${theme.border} pt-5`
                              : "text-slate-600"
                          }`}
                        >
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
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
              {serviceFeatures.map((feature, index) => {
                const theme = [
                  {
                    bg: "bg-emerald-50/80 border-emerald-200",
                    iconBg: "bg-emerald-100 text-emerald-600",
                    text: "text-emerald-900",
                  },
                  {
                    bg: "bg-blue-50/80 border-blue-200",
                    iconBg: "bg-blue-100 text-blue-600",
                    text: "text-blue-900",
                  },
                  {
                    bg: "bg-purple-50/80 border-purple-200",
                    iconBg: "bg-purple-100 text-purple-600",
                    text: "text-purple-900",
                  },
                  {
                    bg: "bg-orange-50/80 border-orange-200",
                    iconBg: "bg-orange-100 text-orange-600",
                    text: "text-orange-900",
                  },
                ][index % 4];

                return (
                  <div
                    key={index}
                    className={`p-8 text-center transition-all duration-300 transform border shadow-xl group rounded-3xl hover:shadow-2xl hover:-translate-y-4 ${theme.bg}`}
                  >
                    <div
                      className={`${theme.iconBg} w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl`}
                    >
                      <div className="text-current">{feature.icon}</div>
                    </div>

                    <h3 className={`mb-4 text-xl font-black ${theme.text}`}>
                      {feature.title}
                    </h3>

                    <p className="font-medium leading-relaxed text-slate-700">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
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
                Join {reviewCount}+ satisfied patients who trust Medizone for
                their home healthcare needs in {location.name}, {location.state}
                .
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
                <BookConsultationButton className="bg-[#ee7f1a] text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-[#d66a0f] transition-all transform hover:scale-105 flex items-center justify-center space-x-3 shadow-2xl">
                  <Phone className="w-6 h-6" />
                  <span>Book Appointment Now</span>
                </BookConsultationButton>
                <BookConsultationButton className="flex items-center justify-center px-8 py-4 space-x-3 text-lg font-bold text-white transition-all transform border-2 border-white rounded-2xl hover:bg-white hover:text-slate-900 hover:scale-105">
                  <Mail className="w-6 h-6" />
                  <span>Get Free Consultation</span>
                </BookConsultationButton>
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

        {/* Contact Section (same UI as Home page with city-specific data) */}
        <Contact
          cityName={location.name}
          source={`Location Page - ${location.name}`}
        />

        <Footer />
      </main>
    </>
  );
};

export default LocationCityView;
