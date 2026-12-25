"use client";

import { Mail } from "lucide-react";

export default function ApplyNowButton() {
  const handleClick = () => {
    window.location.href = "mailto:info@medizonenursingservices.com";
  };

  return (
    <button
      onClick={handleClick}
      className="flex items-center justify-center px-6 py-3 space-x-3 text-lg font-bold transition-all transform bg-slate-200 text-slate-900 rounded-2xl hover:bg-slate-100 hover:scale-105"
    >
      <Mail className="w-6 h-6" />
      <span>Apply Now</span>
    </button>
  );
}
