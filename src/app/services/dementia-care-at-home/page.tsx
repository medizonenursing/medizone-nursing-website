import type { Metadata } from "next";
import Link from "next/link";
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
  Brain,
  Home,
  Eye,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Dementia Care at Home - Medizone Nursing Services",
  description:
    "Professional dementia care at home with trained caregivers for personal care, medication reminders, safety supervision, companionship, and daily routines across India.",
  keywords: [
    "dementia care at home",
    "dementia caregiver",
    "memory care at home",
    "elderly dementia nursing",
    "home healthcare dementia",
    "medizone nursing services",
  ],
  openGraph: {
    title: "Dementia Care at Home - Medizone Nursing Services",
    description:
      "Compassionate dementia care at home with trained caregivers for safety, daily living, and family support.",
    url: "https://medizonenursingservices.com/services/dementia-care-at-home",
  },
};

const benefits = [
  "Personal care: bathing, grooming, dressing, and toileting support",
  "Medication reminders as prescribed by the treating doctor",
  "Meal and hydration support with regular eating routines",
  "Mobility assistance for walking, transfers, and moving around the home",
  "Companionship and calm emotional support to reduce anxiety and loneliness",
  "Safety supervision, including support when wandering or restlessness occurs",
  "A predictable daily routine for meals, sleep, bathing, and activities",
];

const signs = [
  "Memory loss that affects daily activities",
  "Difficulty communicating or finding the right words",
  "Confusion about time or location",
  "Difficulty recognizing familiar people or places",
  "Changes in mood or behavior",
  "Difficulty performing familiar tasks",
  "Problems with judgment and decision-making",
  "Wandering or restlessness",
];

const familyTips = [
  {
    title: "Maintain a routine",
    description:
      "Keep regular times for meals, sleep, bathing, and daily activities so the day feels predictable.",
  },
  {
    title: "Communicate calmly",
    description:
      "Use simple sentences and give enough time to respond. Avoid arguments or confrontation.",
  },
  {
    title: "Create a safer home",
    description:
      "Reduce fall hazards, improve lighting, and add safety measures if wandering is a concern.",
  },
  {
    title: "Encourage independence",
    description:
      "Allow your loved one to do tasks they can still manage safely, with supervision as needed.",
  },
];

export default function DementiaCareAtHomePage() {
  return (
    <>
      <main className="min-h-screen bg-white">
        <Header />

        <PageHero
          icon={<Brain className="w-4 h-4" />}
          badge="Memory Care"
          title="Dementia Care"
          subtitle="at Home"
          description="Trained caregivers help families with personal care, safety supervision, daily routines, and companionship so your loved one can stay in a familiar home environment."
          highlightedWords={[
            "Dementia",
            "caregivers",
            "safety",
            "familiar",
            "home",
          ]}
        />

        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-12">
                <div>
                  <h2 className="text-3xl font-black text-slate-900 mb-6">
                    Compassionate Dementia Care at Home
                  </h2>
                  <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
                    <p>
                      Dementia can affect memory, communication, behavior,
                      mobility, and the ability to perform everyday activities.
                      As the condition progresses, patients may need consistent
                      supervision, personal assistance, emotional support, and
                      professional care.
                    </p>
                    <p>
                      Dementia is a general term for a decline in cognitive
                      abilities that interferes with everyday life. It is not a
                      normal part of aging. Different conditions can cause
                      dementia, with Alzheimer&apos;s disease being the most
                      common cause.
                    </p>
                    <p>
                      For many families, dementia care at home provides a
                      comfortable, familiar environment while helping patients
                      maintain dignity and independence for as long as possible.
                      At Medizone Nursing Services, our caregivers support
                      day-to-day needs with patience, compassion, and
                      dependable routines.
                    </p>
                    <p className="text-base font-medium text-slate-600">
                      Professional caregiving does not replace medical
                      treatment. Diagnosis, medication changes, and clinical
                      decisions should always be handled by qualified healthcare
                      professionals.{" "}
                      <Link
                        href="/blogs/61"
                        className="text-[#1ba3e5] font-bold hover:underline"
                      >
                        Read our complete family guide
                      </Link>
                      .
                    </p>
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-3xl shadow-2xl group">
                  <img
                    src="https://images.pexels.com/photos/7551617/pexels-photo-7551617.jpeg?auto=compress&w=900&q=80"
                    alt="Caregiver supporting an elderly person with dementia at home"
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-white/50">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-[#1ba3e5] rounded-full flex items-center justify-center shadow-lg">
                          <Brain className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">
                            Familiar Home Environment
                          </p>
                          <p className="text-sm text-slate-600">
                            Supportive care without leaving home
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-slate-50 to-emerald-50/30 rounded-3xl p-8 shadow-xl border border-slate-200/50">
                  <h3 className="text-2xl font-black text-slate-900 mb-6">
                    What Our Dementia Caregivers Help With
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

                <div>
                  <h3 className="text-2xl font-black text-slate-900 mb-6">
                    Common Signs Families Notice
                  </h3>
                  <p className="text-slate-600 mb-6">
                    If you notice significant or worsening changes in memory or
                    behavior, consult a qualified healthcare professional for
                    evaluation and diagnosis.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {signs.map((item) => (
                      <div
                        key={item}
                        className="flex items-start space-x-3 bg-slate-50 rounded-2xl p-4 border border-slate-200/70"
                      >
                        <Eye className="w-5 h-5 text-[#ee7f1a] mt-0.5 shrink-0" />
                        <span className="text-slate-700 font-medium">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-black text-slate-900 mb-8">
                    Tips for Families
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    {familyTips.map((tip) => (
                      <div
                        key={tip.title}
                        className="bg-white rounded-3xl p-6 shadow-xl border border-slate-200/50"
                      >
                        <h4 className="text-lg font-black text-slate-900 mb-2">
                          {tip.title}
                        </h4>
                        <p className="text-slate-600 font-medium leading-relaxed">
                          {tip.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <ServicesSidebar currentServiceId="dementia-care-at-home" />

                <div className="bg-gradient-to-br from-[#1ba3e5] to-[#525fe1] rounded-3xl p-8 shadow-xl text-white">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Phone className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-black mb-2">Need Dementia Care?</h3>
                    <p className="text-white/90 font-medium">
                      Call us to match a trained caregiver to your loved one&apos;s
                      needs.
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
                        Trained dementia caregivers
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-[#1ba3e5]" />
                      <span className="text-slate-700 font-medium">
                        Day, night, and 24/7 shifts
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Home className="w-5 h-5 text-emerald-500" />
                      <span className="text-slate-700 font-medium">
                        Care in a familiar home
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Heart className="w-5 h-5 text-rose-500" />
                      <span className="text-slate-700 font-medium">
                        Patient, respectful support
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Shield className="w-5 h-5 text-purple-500" />
                      <span className="text-slate-700 font-medium">
                        Background-verified staff
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Star className="w-5 h-5 text-yellow-500 fill-current" />
                      <span className="text-slate-700 font-medium">
                        Family-centered care plans
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ServiceFAQ
          serviceId="dementia-care-at-home"
          serviceName="Dementia Care at Home"
        />

        <ServiceCTA
          title="Looking for Dementia Care at Home?"
          description="Share your loved one's needs and we will match a trained caregiver for personal care, safety, and daily support."
        />

        <Footer />
      </main>
    </>
  );
}
