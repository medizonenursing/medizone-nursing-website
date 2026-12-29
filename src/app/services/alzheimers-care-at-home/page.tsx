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
  Lock,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Alzheimer's Care at Home - Medizone Nursing Services",
  description:
    "Alzheimer's care at home with trained caregivers for memory support, medication reminders, home safety, wandering supervision, and daily living assistance.",
  keywords: [
    "Alzheimer's care at home",
    "Alzheimer's caregiver",
    "Alzheimer's patient care",
    "memory care at home",
    "Alzheimer's home nursing",
    "medizone nursing services",
  ],
  openGraph: {
    title: "Alzheimer's Care at Home - Medizone Nursing Services",
    description:
      "Professional Alzheimer's home care for memory support, safety, and daily living.",
    url: "https://medizonenursingservices.com/services/alzheimers-care-at-home",
  },
};

const benefits = [
  "Help with bathing, dressing, grooming, and toileting as memory declines",
  "Medication reminders and supervision so doses are not missed or doubled",
  "Meal support, hydration reminders, and help when swallowing becomes difficult",
  "Calm companionship and simple communication throughout the day",
  "Wandering supervision and night-time monitoring when restlessness increases",
  "Home safety checks: lighting, trip hazards, stove and medicine storage",
  "Observation and reporting of mood, sleep, and behavior changes to the family",
];

const safetyTips = [
  "Improve lighting in halls, bedrooms, and bathrooms, including night-lights",
  "Remove throw rugs and clutter that can cause falls",
  "Lock away medicines, cleaning products, knives, and matches",
  "Use smoke and gas detectors and check batteries regularly",
  "Keep a simple daily routine for meals, rest, and familiar activities",
  "Place clear signs near hot appliances if stove or iron use is a risk",
];

export default function AlzheimersCareAtHomePage() {
  return (
    <>
      <main className="min-h-screen bg-white">
        <Header />

        <PageHero
          icon={<Brain className="w-4 h-4" />}
          badge="Alzheimer's Support"
          title="Alzheimer's Care"
          subtitle="at Home"
          description="Specialized home care for people living with Alzheimer's disease — memory support, safety, medication reminders, and compassionate daily assistance."
          highlightedWords={[
            "Alzheimer's",
            "memory",
            "safety",
            "compassionate",
            "home",
          ]}
        />

        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-12">
                <div>
                  <h2 className="text-3xl font-black text-slate-900 mb-6">
                    Alzheimer&apos;s Patient Care at Home
                  </h2>
                  <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
                    <p>
                      Alzheimer&apos;s disease is a progressive neurological
                      condition that primarily affects memory and cognitive
                      function. Over time, a person may have difficulty
                      remembering familiar information, communicating, managing
                      daily activities, recognizing people, or making decisions.
                    </p>
                    <p>
                      Alzheimer&apos;s is the most common cause of dementia, but
                      it is not the same as the broader term dementia. Because
                      every patient is different, care needs also vary.
                      Professional Alzheimer&apos;s home care helps families
                      provide consistent assistance according to the individual
                      stage of illness.
                    </p>
                    <p>
                      People with Alzheimer&apos;s often need help taking
                      medicines on time. Caregivers can keep a medication list,
                      use reminders, supervise doses, and report unusual
                      symptoms to the family so the treating doctor can be
                      informed. Behavior medicines should only be used as
                      advised by a clinician.
                    </p>
                    <p className="text-base font-medium text-slate-600">
                      Home nursing and caregiving are supportive services. They
                      do not replace diagnosis or treatment from a qualified
                      doctor.{" "}
                      <Link
                        href="/blogs/61"
                        className="text-[#1ba3e5] font-bold hover:underline"
                      >
                        Read our dementia and Alzheimer&apos;s family guide
                      </Link>
                      .
                    </p>
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-3xl shadow-2xl group">
                  <img
                    src="https://images.pexels.com/photos/7551622/pexels-photo-7551622.jpeg?auto=compress&w=900&q=80"
                    alt="Family and caregiver supporting a person with Alzheimer's at home"
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-white/50">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-[#525fe1] rounded-full flex items-center justify-center shadow-lg">
                          <Heart className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">
                            Dignity and Routine
                          </p>
                          <p className="text-sm text-slate-600">
                            Patient-centered Alzheimer&apos;s support
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-slate-50 to-indigo-50/30 rounded-3xl p-8 shadow-xl border border-slate-200/50">
                  <h3 className="text-2xl font-black text-slate-900 mb-6">
                    What Alzheimer&apos;s Home Care Includes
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
                  <h3 className="text-2xl font-black text-slate-900 mb-4">
                    Home Safety for Alzheimer&apos;s Care
                  </h3>
                  <p className="text-slate-600 mb-6">
                    Over time, people with Alzheimer&apos;s may forget to turn
                    off the stove or faucet, or how to use the phone in an
                    emergency. Caregivers help families make the home safer as
                    abilities change.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {safetyTips.map((item) => (
                      <div
                        key={item}
                        className="flex items-start space-x-3 bg-slate-50 rounded-2xl p-4 border border-slate-200/70"
                      >
                        <Lock className="w-5 h-5 text-[#525fe1] mt-0.5 shrink-0" />
                        <span className="text-slate-700 font-medium">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <ServicesSidebar currentServiceId="alzheimers-care-at-home" />

                <div className="bg-gradient-to-br from-[#1ba3e5] to-[#525fe1] rounded-3xl p-8 shadow-xl text-white">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Phone className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-black mb-2">
                      Alzheimer&apos;s Care Enquiry
                    </h3>
                    <p className="text-white/90 font-medium">
                      Tell us the stage of care needed and we will suggest a
                      suitable caregiver plan.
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
                        Memory-care experienced staff
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-[#1ba3e5]" />
                      <span className="text-slate-700 font-medium">
                        24/7 availability
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Home className="w-5 h-5 text-emerald-500" />
                      <span className="text-slate-700 font-medium">
                        Age in place with support
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Shield className="w-5 h-5 text-purple-500" />
                      <span className="text-slate-700 font-medium">
                        Safety-first approach
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Star className="w-5 h-5 text-yellow-500 fill-current" />
                      <span className="text-slate-700 font-medium">
                        Respectful, patient care
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ServiceFAQ
          serviceId="alzheimers-care-at-home"
          serviceName="Alzheimer's Care at Home"
        />

        <ServiceCTA
          title="Need Alzheimer's Care at Home?"
          description="We help families with trained caregivers for memory support, safety supervision, and daily living assistance."
        />

        <Footer />
      </main>
    </>
  );
}
