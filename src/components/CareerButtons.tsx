"use client";

import { useRouter } from "next/navigation";
import { Contact, Mail, MessageCircleCode } from "lucide-react";

export default function CareerButtons() {
  const router = useRouter();

  const handleClick = () => {
    router.push("/job/application-form");
  };

  return (
    <>
      <button
        className="bg-[#525fe1] text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-[#ee7f1a] transition-all transform hover:scale-105 flex items-center justify-center space-x-3"
        onClick={handleClick}
      >
        <Mail className="w-5 h-5" />
        <span>Send Resume</span>
      </button>
      <button className="border-2 border-[#525fe1] text-[#525fe1] px-8 py-4 rounded-2xl font-bold text-lg hover:bg-[#525fe1] hover:text-white transition-all flex items-center justify-center space-x-3">
        <Mail className="w-5 h-5" />
        <span>Contact HR</span>
      </button>
    </>
  );
}

export function CareerCTAButtons() {
  const router = useRouter();

  const handleClick = () => {
    router.push("/contact#contact-form");
  };

  return (
    <>
      <button
        className="flex items-center justify-center px-10 py-5 space-x-3 text-lg font-bold transition-all transform bg-white text-slate-900 rounded-2xl hover:bg-slate-100 hover:scale-105"
        onClick={handleClick}
      >
        <Contact className="w-6 h-6" />
        <span>Connect With Us</span>
      </button>
      <button className="flex items-center justify-center px-10 py-5 space-x-3 text-lg font-bold text-white transition-all border-2 border-white rounded-2xl hover:bg-white hover:text-slate-900">
        <MessageCircleCode className="w-6 h-6" />
        <span>Contact On Whatsapp</span>
      </button>
    </>
  );
}
