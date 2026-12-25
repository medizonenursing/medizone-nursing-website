"use client";

import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  testName: string;
  testType?: string;
  className?: string;
  children?: React.ReactNode;
}

export default function WhatsAppButton({
  testName,
  testType = "lab test",
  className = "",
  children,
}: WhatsAppButtonProps) {
  const handleWhatsAppContact = () => {
    const message = `Hi! I want to know more about this ${testType}: ${testName}. Could you please provide me with more details, pricing, and availability?`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/918739077780?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <button
      onClick={handleWhatsAppContact}
      className={`w-full bg-green-500 hover:bg-green-600 text-white px-3 py-2 sm:px-4 sm:py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center space-x-1 sm:space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 text-sm sm:text-base ${className}`}
    >
      <MessageCircle className="w-4 h-4 flex-shrink-0" />
      <span className="hidden sm:inline">
        {children || "Contact on WhatsApp"}
      </span>
      <span className="sm:hidden">{children || "WhatsApp"}</span>
    </button>
  );
}
