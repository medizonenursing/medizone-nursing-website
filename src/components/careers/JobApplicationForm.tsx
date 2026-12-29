"use client";

import { useState } from "react";
import { MessageCircleCode } from "lucide-react";

export default function JobApplicationForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    position: "",
    experience: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `*New Job Application*\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Position:* ${formData.position}\n*Experience:* ${formData.experience}\n*Message:* ${formData.message}`;
    const encodedMessage = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/918739077780?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-5 sm:p-10 shadow-2xl min-w-0">
      <h3 className="text-2xl font-black text-slate-900 mb-2">Submit Your Application</h3>
      <p className="text-slate-500 font-medium mb-8">Send your details directly to our HR team via WhatsApp.</p>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-1.5">Full Name <span className="text-red-500">*</span></label>
          <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#ee7f1a] focus:border-transparent text-slate-900 font-medium placeholder-slate-400 bg-slate-50 focus:bg-white transition-colors" placeholder="e.g. John Doe" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-1.5">Phone Number <span className="text-red-500">*</span></label>
          <input required type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#ee7f1a] focus:border-transparent text-slate-900 font-medium placeholder-slate-400 bg-slate-50 focus:bg-white transition-colors" placeholder="+91 xxxxx xxxxx" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Position <span className="text-red-500">*</span></label>
            <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#ee7f1a] focus:border-transparent text-slate-900 font-medium placeholder-slate-400 bg-slate-50 focus:bg-white transition-colors" placeholder="e.g. Registered Nurse" value={formData.position} onChange={(e) => setFormData({ ...formData, position: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Experience <span className="text-red-500">*</span></label>
            <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#ee7f1a] focus:border-transparent text-slate-900 font-medium placeholder-slate-400 bg-slate-50 focus:bg-white transition-colors" placeholder="e.g. 2 Years" value={formData.experience} onChange={(e) => setFormData({ ...formData, experience: e.target.value })} />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-1.5">Short Message</label>
          <textarea className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#ee7f1a] focus:border-transparent text-slate-900 font-medium placeholder-slate-400 bg-slate-50 focus:bg-white transition-colors resize-none" rows={3} placeholder="Tell us about yourself or your previous experience..." value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}></textarea>
        </div>

        <button type="submit" className="w-full bg-[#25D366] hover:bg-[#1ea952] text-white px-6 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 mt-2 text-lg">
          <MessageCircleCode className="w-6 h-6" />
          Send Application on WhatsApp
        </button>
      </div>
    </form>
  );
}
