import React from "react";
import {
  Award,
  Users,
  MapPin,
  Clock,
  TrendingUp,
  Shield,
  Target,
  Heart,
  Star,
  CheckCircle,
  Zap,
  Globe,
  Trophy,
} from "lucide-react";

const About: React.FC = () => {
  const stats = [
    {
      icon: <Users className="w-10 h-10" />,
      number: "15,000+",
      label: "Happy Patients",
      color: "from-emerald-500 to-teal-500",
      description: "Families trust us",
      growth: "+25% this year",
    },
    {
      icon: <Award className="w-10 h-10" />,
      number: "20,000+",
      label: "Expert Nurses & Caregivers",
      color: "from-blue-500 to-cyan-500",
      description: "Certified professionals",
      growth: "All licensed",
    },
    {
      icon: <MapPin className="w-10 h-10" />,
      number: "40+",
      label: "Cities Covered",
      color: "from-purple-500 to-violet-500",
      description: "Across India",
      growth: "Expanding daily",
    },
    {
      icon: <Clock className="w-10 h-10" />,
      number: "24/7",
      label: "Available",
      color: "from-orange-500 to-red-500",
      description: "Emergency ready",
      growth: "Always on",
    },
  ];

  const achievements = [
    {
      icon: <Star className="w-6 h-6" />,
      title: "ISO 9001:2015 Certified",
      description: "Quality management system certification",
      year: "2020",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "NABH Accredited",
      description: "National Accreditation Board for Hospitals",
      year: "2021",
    },
    {
      icon: <Trophy className="w-6 h-6" />,
      title: "Best Healthcare Provider 2023",
      description: "Healthcare Excellence Awards",
      year: "2023",
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "98% Patient Satisfaction",
      description: "Based on 10,000+ reviews",
      year: "2024",
    },
  ];

  const milestones = [
    {
      year: "2023",
      event: "Founded with a vision",
      description: "Began from Gorakhpur with a small dedicated team.",
    },
    {
      year: "2024",
      event: "Expanded to 5 cities",
      description: "Now serving families in Lucknow and 4 other cities.",
    },
    {
      year: "2020",
      event: "ISO Certification",
      description: "Achieved international quality standards",
    },
    {
      year: "2024",
      event: "5000+ Patients",
      description: "Serving families across 25+ cities",
    },
  ];

  return (
    <section id="about" className="relative py-10 overflow-hidden bg-white">
      <div className="container relative z-10 px-4 mx-auto">
        <div className="grid items-center gap-20 mb-20 lg:grid-cols-2">
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center space-x-3 text-[#334155] px-6 rounded-full text-sm font-bold mb-8 border border-[#ee7f1a]/40 shadow-lg">
                <TrendingUp className="w-5 h-5" />
                <span>About Our Journey</span>
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
              </div>
              <h2 className="mb-8 text-5xl font-black leading-tight text-slate-900">
                Caring For The Health & Well Being Of Family.
                <span className="block bg-[#ee7f1a] bg-clip-text text-transparent">
                  Delivery Since 2018
                </span>
              </h2>
              <div className="space-y-6 text-lg font-medium leading-relaxed text-slate-600">
                <p>
                  With over{" "}
                  <span className="font-bold text-[#ee7f1a]">
                    7+ years of excellence
                  </span>{" "}
                  Medizone Nursing Services, a prominent nursing agency in
                  India, has been serving since its inception in 2018, with an
                  extensive presence  across Lucknow, Gorakhpur, Kanpur, Prayagraj, Noida, Delhi, Mumbai, Bangaluru, Kolkata, Rajasthan, Gujarat, etc... We take pride in offering top-quality personnel
                  who provide a wide range of the best home care services and
                  medical equipment suppliers to our valued clients.
                </p>
                <p>
                  Our team of{" "}
                  <span className="font-bold text-[#ee7f1a]">
                    25,000+ certified healthcare professionals
                  </span>{" "}
                  Our dedication to customer satisfaction remains steadfast, and
                  we are constantly working to elevate the quality of our
                  services to align with the ever-evolving needs of our clients.
                  Through our exceptional level of care, we have established a
                  distinct presence in the market, garnering the trust and
                  gratitude of those we have the privilege to serve.
                </p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="p-8 transition-all duration-300 border shadow-lg bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl border-emerald-200/50 hover:shadow-xl group">
                <Shield className="w-10 h-10 mb-6 transition-transform text-emerald-600 group-hover:scale-110" />
                <h3 className="mb-4 text-xl font-black text-slate-900">
                  Our Mission
                </h3>
                <p className="font-medium leading-relaxed text-slate-600">
                  To provide accessible, high-quality healthcare services that
                  empower patients to heal in the comfort of their homes with
                  dignity and compassion.
                </p>
              </div>
              <div className="p-8 transition-all duration-300 border shadow-lg bg-gradient-to-br from-cyan-50 to-blue-50 rounded-3xl border-cyan-200/50 hover:shadow-xl group">
                <Target className="w-10 h-10 mb-6 transition-transform text-cyan-600 group-hover:scale-110" />
                <h3 className="mb-4 text-xl font-black text-slate-900">
                  Our Vision
                </h3>
                <p className="font-medium leading-relaxed text-slate-600">
                  To be India's leading provider of home healthcare services,
                  setting new standards for patient care, innovation, and
                  satisfaction nationwide.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="relative overflow-hidden shadow-2xl rounded-3xl group">
                  <img
                   src="/Images/First.jpg"
                    alt="Healthcare professional"
                    className="object-cover w-full h-64 transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/40 to-transparent"></div>
                </div>
                <div className="relative overflow-hidden shadow-2xl rounded-3xl group">
                  <img
                    src="/Images/Second.jpg"
                     alt="Healthcare professional"
                    className="object-cover w-full h-48 transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-900/40 to-transparent"></div>
                </div>
              </div>
              <div className="pt-12 space-y-6">
                <div className="relative overflow-hidden shadow-2xl rounded-3xl group">
                  <img
                   src="/Images/Third.jpg"
                    alt="Patient care"
                    className="object-cover w-full h-48 transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/40 to-transparent"></div>
                </div>
                <div className="relative overflow-hidden shadow-2xl rounded-3xl group">
                  <img
                    src="/Images/Fourth.jpg"
                    alt="Healthcare team"
                    className="object-cover w-full h-64 transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent"></div>
                </div>
              </div>
            </div>

            <div className="absolute p-8 transition-shadow transform -translate-x-1/2 -translate-y-1/2 bg-white border top-1/2 left-1/2 rounded-3xl shadow-3xl border-slate-200/50 hover:shadow-3xl">
              <div className="text-center">
                <div className="text-4xl font-black text-[#ee7f1a] mb-3">
                  99%
                </div>
                <div className="text-sm font-bold text-slate-600">
                  Patient Satisfaction
                </div>
                <div className="flex justify-center mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <div className="mt-2 text-xs font-medium text-slate-500">
                  10000+ Reviews
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-16 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="p-8 text-center transition-all duration-300 transform bg-white border shadow-xl group rounded-3xl hover:shadow-3xl hover:-translate-y-2 border-slate-200/50"
            >
              <div
                className={`bg-gradient-to-br ${stat.color} w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl`}
              >
                <div className="text-white">{stat.icon}</div>
              </div>
              <div className="mb-3 text-2xl font-black text-slate-900">
                {stat.number}
              </div>
              <div className="mb-2 text-lg font-bold text-slate-900">
                {stat.label}
              </div>
              <div className="mb-2 text-sm font-medium text-slate-600">
                {stat.description}
              </div>
              <div className="inline-block px-3 py-1 text-xs font-bold rounded-full text-emerald-600 bg-emerald-50">
                {stat.growth}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
