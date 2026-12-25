import Link from "next/link";
import { MapPin, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <MapPin className="w-12 h-12 text-red-500" />
          </div>
          <h1 className="text-4xl font-black text-slate-900 mb-4">
            City Not Found
          </h1>
          <p className="text-lg text-slate-600 mb-8">
            Sorry, we don't have services available in this city yet. Please
            check our available locations or contact us for more information.
          </p>
        </div>

        <div className="space-y-4">
          <Link
            href="/locations"
            className="inline-flex items-center space-x-2 bg-[#ee7f1a] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#d66a0f] transition-all transform hover:scale-105 shadow-lg"
          >
            <MapPin className="w-5 h-5" />
            <span>View All Locations</span>
          </Link>

          <div className="pt-4">
            <Link
              href="/"
              className="inline-flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>

        <div className="mt-8 p-6 bg-white rounded-2xl shadow-lg border border-slate-200">
          <h3 className="font-bold text-slate-900 mb-2">Need help?</h3>
          <p className="text-sm text-slate-600 mb-4">
            Contact us to see if we can provide services in your area
          </p>
          <a
            href="tel:+918739077780"
            className="text-[#ee7f1a] font-semibold hover:underline"
          >
            +91 8739077780
          </a>
        </div>
      </div>
    </div>
  );
}
