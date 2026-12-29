import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ServicesSidebar from "@/components/ServicesSidebar";
import ServiceCTA from "@/components/ServiceCTA";
import ServiceFAQ from "@/components/ServiceFAQ";
import {
  CheckCircle,
  Heart,
  Shield,
  Phone,
  Mail,
  Clock,
  Award,
  Star,
  Activity,
  Home,
  Footprints,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Parkinson's Disease Care at Home - Medizone Nursing Services",
  description:
    "Parkinson's disease care at home with trained nurses and caregivers for mobility, fall prevention, on-time medication, personal care, and physiotherapy support.",
  keywords: [
    "Parkinson's care at home",
    "Parkinson's disease caregiver",
    "Parkinson's nursing at home",
    "mobility care Parkinson's",
    "home physiotherapy Parkinson's",
    "medizone nursing services",
  ],
  openGraph: {
    title: "Parkinson's Disease Care at Home - Medizone Nursing Services",
    description:
      "Home nursing and caregiver support for Parkinson's disease — mobility, medicines, fall prevention, and daily living.",
    url: "https://medizonenursingservices.com/services/parkinsons-care-at-home",
  },
};

const benefits = [
  "On-time medication support — Parkinson's medicines work best when given on schedule",
  "Help with dressing, bathing, and getting out of a chair when movement is slow or stiff",
  "Mobility assistance, walking support, and transfer help to reduce fall risk",
  "Fall-prevention habits: no rushing, clear walkways, night-lights, and no throw rugs",
  "Meal support and extra time for eating if chewing or swallowing is slower",
  "Coordination with home physiotherapy for balance, stretching, and gait practice",
  "Observation of tremor, stiffness, sleep, mood, and 'off' periods to share with family",
];

const symptoms = [
  "Tremor, often starting in one hand, foot, or jaw",
  "Slowed movement (bradykinesia) that makes simple tasks take longer",
  "Muscle stiffness and a stooped posture",
  "Balance problems and a shuffling walk",
  "Softer speech or reduced facial expression",
  "Sleep issues, constipation, or low mood",
];

export default function ParkinsonsCareAtHomePage() {
  return (
    <>
      <main className="min-h-screen bg-white">
        <Header />

        <PageHero
          icon={<Activity className="w-4 h-4" />}
          badge="Movement Disorder Care"
          title="Parkinson's Disease"
          subtitle="Care at Home"
          description="Trained caregivers and nurses support mobility, timely medicines, fall prevention, and daily living so people with Parkinson's can stay safer at home."
          highlightedWords={[
            "Parkinson's",
            "mobility",
            "medicines",
            "safer",
            "home",
          ]}
        />

        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-12">
                <div>
                  <h2 className="text-3xl font-black text-slate-900 mb-6">
                    Parkinson&apos;s Care in a Familiar Home
                  </h2>
                  <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
                    <p>
                      Parkinson&apos;s disease is a progressive neurological
                      condition. Symptoms often start slowly — a slight tremor,
                      stiffness, or slower movement — and can later affect
                      walking, balance, speech, sleep, and everyday tasks such
                      as dressing or getting out of a chair.
                    </p>
                    <p>
                      There is no cure, but medicines, exercise, and supportive
                      home care can help people manage symptoms. Timing of
                      Parkinson&apos;s medication matters. Delayed doses can
                      make movement more difficult and raise fall risk.
                      Caregivers follow the at-home schedule given by the
                      treating doctor and never stop medicines on their own.
                    </p>
                    <p>
                      Medizone Nursing Services provides trained attendants and
                      nurses for personal care, mobility support, meal
                      assistance, and supervision. We can also arrange home
                      physiotherapy to work on balance, stretching, and walking
                      techniques recommended for Parkinson&apos;s.
                    </p>
                    <p className="text-base font-medium text-slate-600">
                      Home care supports the treatment plan. It does not replace
                      a neurologist or other qualified medical advice.
                    </p>
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-3xl shadow-2xl group">
                  <img
                    src="https://images.pexels.com/photos/7551673/pexels-photo-7551673.jpeg?auto=compress&w=900&q=80"
                    alt="Caregiver helping a person with Parkinson's disease walk at home"
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-white/50">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-[#ee7f1a] rounded-full flex items-center justify-center shadow-lg">
                          <Footprints className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">
                            Mobility and Fall Prevention
                          </p>
                          <p className="text-sm text-slate-600">
                            Steady support for walking and transfers
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-black text-slate-900 mb-6">
                    Symptoms Home Care Can Support
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {symptoms.map((item) => (
                      <div
                        key={item}
                        className="flex items-start space-x-3 bg-slate-50 rounded-2xl p-4 border border-slate-200/70"
                      >
                        <Activity className="w-5 h-5 text-[#ee7f1a] mt-0.5 shrink-0" />
                        <span className="text-slate-700 font-medium">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-slate-50 to-orange-50/30 rounded-3xl p-8 shadow-xl border border-slate-200/50">
                  <h3 className="text-2xl font-black text-slate-900 mb-6">
                    How Our Parkinson&apos;s Home Care Helps
                  </h3>
                  <div className="space-y-4">
                    {benefits.map((item) => (
                      <div key={item} className="flex items-start space-x-4">
                        <CheckCircle className="w-6 h-6 text-emerald-500 mt-1 flex-shrink-0" />
                        <span className="text-slate-700 font-medium">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <ServicesSidebar currentServiceId="parkinsons-care-at-home" />

                <div className="bg-gradient-to-br from-[#1ba3e5] to-[#525fe1] rounded-3xl p-8 shadow-xl text-white">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Phone className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-black mb-2">
                      Book Parkinson&apos;s Care
                    </h3>
                    <p className="text-white/90 font-medium">
                      Share mobility and medication needs and we will suggest a
                      suitable home care plan.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <a
                      href="tel:+918739077780"
                      className="flex items-center justify-center space-x-3 bg-white text-[#1ba3e5] px-6 py-4 rounded-2xl font-bold hover:bg-slate-100 transition-colors"
                    >
                      <Phone className="w-5 h-5" />
                      <span>8739077780</span>
                    </a>
                    <a
                      href="mailto:info@medizonenursingservices.com"
                      className="flex items-center justify-center space-x-3 border-2 border-white/30 text-white px-6 py-4 rounded-2xl font-bold hover:bg-white/10 transition-colors"
                    >
                      <Mail className="w-5 h-5" />
                      <span>Email Us</span>
                    </a>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-slate-50 to-emerald-50/30 rounded-3xl p-8 shadow-xl border border-slate-200/50">
                  <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center space-x-3">
                    <Award className="w-6 h-6 text-[#ee7f1a]" />
                    <span>Why Choose Us</span>
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Users className="w-5 h-5 text-[#1ba3e5]" />
                      <span className="text-slate-700 font-medium">
                        Trained home caregivers
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-[#1ba3e5]" />
                      <span className="text-slate-700 font-medium">
                        On-time medicine support
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Home className="w-5 h-5 text-emerald-500" />
                      <span className="text-slate-700 font-medium">
                        Care in your home
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Heart className="w-5 h-5 text-rose-500" />
                      <span className="text-slate-700 font-medium">
                        Physiotherapy coordination
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Shield className="w-5 h-5 text-purple-500" />
                      <span className="text-slate-700 font-medium">
                        Fall-prevention focus
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Star className="w-5 h-5 text-yellow-500 fill-current" />
                      <span className="text-slate-700 font-medium">
                        Family updates on changes
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ServiceFAQ
          serviceId="parkinsons-care-at-home"
          serviceName="Parkinson's Disease Care at Home"
        />

        <ServiceCTA
          title="Need Parkinson's Care at Home?"
          description="Get trained support for mobility, medicines, personal care, and safer daily living at home."
        />

        <Footer />
      </main>
    </>
  );
}
