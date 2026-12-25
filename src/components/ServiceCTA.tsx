"use client";

import { Phone, Mail, Calendar } from "lucide-react";
import { useRouter } from "next/navigation";

interface ServiceCTAProps {
  title?: string;
  description?: string;
  phoneNumber?: string;
  email?: string;
  showBookConsultation?: boolean;
  showBookNow?: boolean;
  bookNowLink?: string;
  className?: string;
}

export default function ServiceCTA({
  title = "Ready to Get Started?",
  description = "Contact us today to discuss your healthcare needs and get a personalized care plan.",
  phoneNumber = "918739077780",
  email = "info@medizonenursingservices.com",
  showBookConsultation = true,
  showBookNow = false,
  bookNowLink = "/contact",
  className = "",
}: ServiceCTAProps) {
  const router = useRouter();

  const handleCallNow = () => {
    window.open(`tel:${phoneNumber}`, "_self");
  };

  const handleBookConsultation = () => {
    if (showBookNow && bookNowLink) {
      router.push(bookNowLink);
    } else {
      window.open(`mailto:${email}?subject=Book Consultation`, "_self");
    }
  };

  return (
    <section
      className={`py-20 bg-gradient-to-br from-[#ee7f1a] to-[#ff9500] relative overflow-hidden ${className}`}
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center text-white">
          <h2 className="text-4xl lg:text-5xl font-black mb-8">{title}</h2>
          <p className="text-xl opacity-90 mb-10 max-w-3xl mx-auto font-medium">
            {description}
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={handleCallNow}
              className="bg-white text-slate-900 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-slate-100 transition-all transform hover:scale-105 flex items-center justify-center space-x-3 shadow-xl"
            >
              <Phone className="w-6 h-6" />
              <span>Call Now</span>
            </button>
            <button
              onClick={handleBookConsultation}
              className="border-2 border-white text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white hover:text-slate-900 transition-all flex items-center justify-center space-x-3"
            >
              {showBookConsultation ? (
                <>
                  <Mail className="w-6 h-6" />
                  <span>Book Consultation</span>
                </>
              ) : (
                <>
                  <Calendar className="w-6 h-6" />
                  <span>Book Now</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
