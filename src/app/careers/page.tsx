import type { Metadata } from "next";
import { apiUrl } from "@/lib/api";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CareerButtons, { CareerCTAButtons } from "@/components/CareerButtons";
import CareerJobCard from "@/components/careers/CareerJobCard";
import JobApplicationForm from "@/components/careers/JobApplicationForm";
import TeamReviewsSlider from "@/components/careers/TeamReviewsSlider";
import type { CareerJobItem } from "@/types/careers";
import {
  Briefcase,
  Users,
  Award,
  Shield,
  Target,
  Heart,
  Star,
  CheckCircle,
  Zap,
  Globe,
  Trophy,
  Phone,
  Mail,
  Calendar,
  ArrowRight,
  TrendingUp,
  GraduationCap,
  Home,
  Clock4,
  IndianRupee,
} from "lucide-react";
// Removed react-icons import - using Lucide React instead

export const metadata: Metadata = {
  title: "Careers - Medizone Nursing Services | Join Our Healthcare Team",
  description:
    "Join Medizone Nursing Services team. We offer exciting career opportunities for nurses, healthcare professionals, and support staff across Uttar Pradesh. Grow with us!",
  keywords: [
    "nursing careers",
    "healthcare jobs",
    "nursing jobs Uttar Pradesh",
    "medical careers",
    "healthcare employment",
    "nursing opportunities",
    "medical jobs",
    "healthcare recruitment",
  ],
  openGraph: {
    title: "Careers - Medizone Nursing Services",
    description:
      "Join our healthcare team. Exciting career opportunities for nurses and healthcare professionals across Uttar Pradesh.",
    url: "https://medizonenursingservices.com/careers",
  },
};

const CareersPage = async () => {
  let jobList: CareerJobItem[] = [];
  try {
    const res = await fetch(apiUrl("api/careers"), { cache: "no-store" });
    const data = await res.json();
    if (data?.success && Array.isArray(data?.data?.jobs)) {
      jobList = data.data.jobs as CareerJobItem[];
    }
  } catch {
    // use empty list on error
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Careers - Medizone Nursing Services",
    description: "Healthcare career opportunities",
    url: "https://medizonenursingservices.com/careers",
    mainEntity: {
      "@type": "MedicalBusiness",
      name: "Medizone Nursing Services",
      description: "Healthcare career opportunities",
    },
  };

  const benefits = [
    {
      icon: <IndianRupee className="w-8 h-8" />,
      title: "Competitive Salary",
      description:
        "Attractive compensation packages with performance-based incentives and regular appraisals.",
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Health Benefits",
      description:
        "Comprehensive health insurance coverage for you and your family members.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: "Professional Growth",
      description:
        "Continuous learning opportunities, certifications, and career advancement pathways.",
      color: "from-purple-500 to-violet-500",
    },
    {
      icon: <Home className="w-8 h-8" />,
      title: "Work-Life Balance",
      description:
        "Flexible working hours, paid time off, and family-friendly policies.",
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: <Clock4 className="w-8 h-8" />,
      title: "Flexible Schedules",
      description:
        "Choose shifts that work best for your lifestyle and personal commitments.",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Recognition & Rewards",
      description:
        "Employee recognition programs, performance bonuses, and achievement awards.",
      color: "from-indigo-500 to-purple-500",
    },
  ];

  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Compassion",
      description:
        "We care deeply about our patients and each other, creating a supportive work environment.",
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Excellence",
      description:
        "We strive for the highest standards in everything we do, from patient care to professional development.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Teamwork",
      description:
        "We believe in the power of collaboration and support each other to achieve common goals.",
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Innovation",
      description:
        "We embrace new ideas and technologies to improve healthcare delivery and patient outcomes.",
      color: "from-purple-500 to-violet-500",
    },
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
          icon={<Briefcase className="w-4 h-4" />}
          badge="Career Opportunities"
          title="Join Our"
          subtitle="Team"
          description="Be part of a team that's making a difference in healthcare. Join Medizone Nursing Services and grow your career while helping others. We offer competitive benefits, professional development, and a supportive work environment."
          highlightedWords={["difference", "grow", "competitive", "supportive"]}
        />

        {/* Main Content */}
        <section className="relative py-24 overflow-hidden bg-white">
          <div className="container relative z-10 px-4 mx-auto">
            {/* Why Work With Us */}
            <div className="mb-20">
              <div className="mb-12 text-center">
                <h2 className="mb-4 text-4xl font-black text-slate-900">
                  Why Work With Us?
                </h2>
                <p className="text-xl font-medium text-slate-600">
                  Discover the benefits of joining our healthcare family
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="p-8 text-center transition-all duration-300 transform bg-white border shadow-xl group rounded-3xl hover:shadow-3xl hover:-translate-y-4 border-slate-200/50"
                  >
                    <div
                      className={`bg-gradient-to-br ${benefit.color} w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl`}
                    >
                      <div className="text-white">{benefit.icon}</div>
                    </div>
                    <h3 className="mb-4 text-xl font-black text-slate-900">
                      {benefit.title}
                    </h3>
                    <p className="font-medium leading-relaxed text-slate-600">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Current Openings */}
            <div className="mb-20">
              <div className="mb-12 text-center">
                <h2 className="mb-4 text-4xl font-black text-slate-900">
                  Current Openings
                </h2>
                <p className="text-xl font-medium text-slate-600">
                  We're always looking for talented healthcare professionals
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {jobList.length === 0 ? (
                  <div className="col-span-full py-16 text-center">
                    <Briefcase className="w-16 h-16 mx-auto mb-4 text-slate-300" />
                    <h3 className="mb-2 text-xl font-bold text-slate-900">
                      No open positions at the moment
                    </h3>
                    <p className="mb-6 text-slate-600 max-w-md mx-auto">
                      We&apos;re always looking for talented people. Check back soon or reach out to us to express your interest.
                    </p>
                    <CareerCTAButtons />
                  </div>
                ) : (
                  jobList.map((job) => (
                    <CareerJobCard key={job.id} job={job} />
                  ))
                )}
              </div>
            </div>

            {/* Our Values */}
            <div className="mb-20">
              <div className="p-12 border shadow-xl bg-gradient-to-br from-slate-50 to-emerald-50/30 rounded-3xl border-slate-200/50">
                <div className="mb-12 text-center">
                  <h2 className="mb-4 text-4xl font-black text-slate-900">
                    Our Workplace Values
                  </h2>
                  <p className="text-xl font-medium text-slate-600">
                    The principles that guide our team culture
                  </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                  {values.map((value, index) => (
                    <div
                      key={index}
                      className="p-6 text-center transition-all bg-white shadow-lg group rounded-2xl hover:shadow-xl"
                    >
                      <div
                        className={`bg-gradient-to-br ${value.color} w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                      >
                        <div className="text-white">{value.icon}</div>
                      </div>
                      <h4 className="mb-2 font-black text-slate-900">
                        {value.title}
                      </h4>
                      <p className="text-sm font-medium text-slate-600">
                        {value.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* Application Process */}
            <div className="mb-20">
              <div className="mb-12 text-center">
                <h2 className="mb-4 text-4xl font-black text-slate-900">
                  How to Apply
                </h2>
                <p className="text-xl font-medium text-slate-600">
                  Simple steps to join our healthcare team
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-4">
                <div className="text-center group">
                  <div className="bg-[#525fe1] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <span className="text-lg font-bold text-white">1</span>
                  </div>
                  <h4 className="mb-2 font-black text-slate-900">
                    Submit Application
                  </h4>
                  <p className="text-sm font-medium text-slate-600">
                    Fill out our online application form with your details and
                    experience
                  </p>
                </div>
                <div className="text-center group">
                  <div className="bg-[#ee7f1a] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <span className="text-lg font-bold text-white">2</span>
                  </div>
                  <h4 className="mb-2 font-black text-slate-900">
                    Screening Process
                  </h4>
                  <p className="text-sm font-medium text-slate-600">
                    Our HR team reviews your application and credentials
                  </p>
                </div>
                <div className="text-center group">
                  <div className="bg-[#1ba3e5] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <span className="text-lg font-bold text-white">3</span>
                  </div>
                  <h4 className="mb-2 font-black text-slate-900">Interview</h4>
                  <p className="text-sm font-medium text-slate-600">
                    Meet with our team for technical and cultural fit assessment
                  </p>
                </div>
                <div className="text-center group">
                  <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 transition-transform duration-300 rounded-full shadow-lg bg-emerald-600 group-hover:scale-110">
                    <span className="text-lg font-bold text-white">4</span>
                  </div>
                  <h4 className="mb-2 font-black text-slate-900">
                    Join Our Team
                  </h4>
                  <p className="text-sm font-medium text-slate-600">
                    Welcome aboard! Start your journey with comprehensive
                    onboarding
                  </p>
                </div>
              </div>
            </div>
            {/* Employee Testimonials */}
            <div className="mb-20">
              <div className="mb-8 sm:mb-12 text-center px-1">
                <h2 className="mb-4 text-3xl sm:text-4xl font-black text-slate-900">
                  What Our Team Says
                </h2>
                <p className="text-base sm:text-xl font-medium text-slate-600 mb-8">
                  Hear from our healthcare professionals
                </p>
              </div>

              <TeamReviewsSlider />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-br from-[#1ba3e5] via-[#525fe1] to-[#0e176b] relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="container relative z-10 px-4 mx-auto max-w-full">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div className="text-white lg:pr-8 min-w-0">
                <h2 className="mb-6 text-3xl sm:text-4xl font-black lg:text-5xl leading-tight">
                  Ready to Join Our Team?
                </h2>
                <p className="mb-10 text-base sm:text-xl font-medium opacity-90 leading-relaxed text-blue-50">
                  Start your healthcare career with us and be part of a team
                  that's making a real difference in people's lives. Apply directly using the form, or reach out to us.
                </p>

                <div className="space-y-4 sm:space-y-8 mb-12">
                  <div className="flex items-center gap-3 sm:gap-5 bg-white/10 p-4 sm:p-5 rounded-2xl backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-colors min-w-0">
                    <div className="bg-[#ee7f1a] p-3 sm:p-3.5 rounded-xl shrink-0">
                      <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-blue-200 font-bold uppercase tracking-widest mb-1">Call HR Directly</p>
                      <a href="tel:+918739077780" className="block text-xl sm:text-2xl font-black hover:text-[#ee7f1a] transition-colors break-words">+91 87390 77780</a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 sm:gap-5 bg-white/10 p-4 sm:p-5 rounded-2xl backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-colors min-w-0">
                    <div className="bg-[#ee7f1a] p-3 sm:p-3.5 rounded-xl shrink-0">
                      <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-blue-200 font-bold uppercase tracking-widest mb-1">Email Resume</p>
                      <a href="mailto:info@medizonenursingservices.com" className="block text-sm sm:text-lg font-bold hover:text-[#ee7f1a] transition-colors break-all">info@medizonenursingservices.com</a>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <CareerCTAButtons />
                </div>
              </div>

              <div className="w-full max-w-lg mx-auto lg:mx-0 lg:ml-auto min-w-0">
                <JobApplicationForm />
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default CareersPage;
