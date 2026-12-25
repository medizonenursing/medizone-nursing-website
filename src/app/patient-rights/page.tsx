import type { Metadata } from "next";
import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Heart,
  Shield,
  Users,
  FileText,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Patient Rights & Responsibilities - Medizone Nursing Services",
  description:
    "Learn about your rights and responsibilities as a patient with Medizone Nursing Services. Understand our commitment to quality healthcare, privacy, dignity, and your role in the care process.",
  keywords: [
    "patient rights",
    "patient responsibilities",
    "healthcare rights",
    "medical care rights",
    "patient dignity",
    "Medizone Nursing Services",
  ],
  openGraph: {
    title: "Patient Rights & Responsibilities - Medizone Nursing Services",
    description:
      "Learn about your rights and responsibilities as a patient with Medizone Nursing Services.",
    url: "https://medizonenursingservices.com/patient-rights",
  },
};

const PatientRights = () => {
  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="flex items-center justify-center mb-4">
                <div className="p-3 bg-blue-100 rounded-full">
                  <Heart className="w-8 h-8 text-blue-600" />
                </div>
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Patient Rights & Responsibilities
              </h1>
              <p className="text-lg text-gray-600">
                At Medizone Nursing Services, we prioritize the health and
                well-being of our patients and their healthcare team, ensuring
                exceptional care and support.
              </p>
            </div>

            {/* Content */}
            <div className="bg-white rounded-lg shadow-lg p-8 space-y-8">
              {/* Patient Rights */}
              <section>
                <h2 className="text-3xl font-semibold text-gray-900 mb-6 flex items-center">
                  <Shield className="w-8 h-8 text-green-600 mr-3" />
                  Patient Rights
                </h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  As a patient of Medizone Nursing Services, you have the
                  following rights:
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                      <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                        <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                        Privacy & Dignity
                      </h3>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Privacy while receiving care</li>
                        <li>• Dignity and respect while receiving care</li>
                        <li>• Confidentiality of information</li>
                        <li>• Personal safety and security</li>
                      </ul>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                      <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                        <FileText className="w-5 h-5 text-blue-600 mr-2" />
                        Information & Consent
                      </h3>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Informed consent</li>
                        <li>• Access to medical records</li>
                        <li>• Right to information about treatment</li>
                        <li>• Right to complain and seek fair solution</li>
                      </ul>
                    </div>

                    <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
                      <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                        <Users className="w-5 h-5 text-purple-600 mr-2" />
                        Care & Treatment
                      </h3>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Receive care from qualified providers</li>
                        <li>• Right to choose a care provider</li>
                        <li>
                          • Right to terminate service upon dissatisfaction
                        </li>
                        <li>• Right to respect special preferences</li>
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
                      <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                        <AlertCircle className="w-5 h-5 text-yellow-600 mr-2" />
                        Treatment Rights
                      </h3>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Refusal of treatment (after consultation)</li>
                        <li>• Right to information about healthcare needs</li>
                        <li>• Right to respect spiritual and cultural needs</li>
                        <li>• Right to choose treatment options</li>
                      </ul>
                    </div>

                    <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                      <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                        <Heart className="w-5 h-5 text-red-600 mr-2" />
                        Special Considerations
                      </h3>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Right to complain and seek resolution</li>
                        <li>• Right to fair treatment</li>
                        <li>• Right to quality healthcare</li>
                        <li>• Right to family involvement in care</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              {/* Patient Responsibilities */}
              <section>
                <h2 className="text-3xl font-semibold text-gray-900 mb-6 flex items-center">
                  <Users className="w-8 h-8 text-orange-600 mr-3" />
                  Patient Responsibilities
                </h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  As a patient, you also have important responsibilities to
                  ensure the best possible care:
                </p>

                <div className="space-y-6">
                  <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-500">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                      <FileText className="w-5 h-5 text-orange-600 mr-2" />
                      Information Sharing
                    </h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        Provide accurate and complete information about present
                        complaints, past illnesses, hospitalizations,
                        medications, and current health status
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        Communicate personal and physical needs clearly
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        Inform about any changes in health or service
                        requirements
                      </li>
                    </ul>
                  </div>

                  <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                      <Shield className="w-5 h-5 text-blue-600 mr-2" />
                      Respect & Safety
                    </h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        Provide respect, privacy, and safety to those providing
                        care
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        Take care of personal belongings
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        Maintain a safe and clean environment for care
                      </li>
                    </ul>
                  </div>

                  <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                      Treatment Compliance
                    </h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        Follow the prescribed and agreed treatment plan and
                        instructions from the medical team
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        Take medications as prescribed and report any side
                        effects
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        Attend scheduled appointments and follow-up visits
                      </li>
                    </ul>
                  </div>

                  <div className="bg-purple-50 p-6 rounded-lg border-l-4 border-purple-500">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                      <Heart className="w-5 h-5 text-purple-600 mr-2" />
                      Financial & Support
                    </h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        Assure that financial obligations of care are fulfilled
                        as promptly as possible
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        Ensure continuous availability of drugs/consumables
                        required for treatment at home
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        Provide necessary support and cooperation to the care
                        team
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Contact Information */}
              <section className="bg-blue-50 p-6 rounded-lg">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  Questions or Concerns?
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If you have any questions about your rights and
                  responsibilities as a patient, or if you need to discuss any
                  concerns about your care, please don't hesitate to contact us:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Contact Numbers:
                    </h3>
                    <p className="text-gray-700">+91 95805 94899</p>
                    <p className="text-gray-700">+91 87390 77780</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Email:</h3>
                    <p className="text-gray-700">
                      info@medizonenursingservices.com
                    </p>
                  </div>
                </div>
                <div className="mt-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Address:</h3>
                  <p className="text-gray-700">
                    C-04, Gayatri Nagar, Indira Nagar
                  </p>
                  <p className="text-gray-700">
                    Lucknow-226016, Uttar Pradesh, India
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default PatientRights;
