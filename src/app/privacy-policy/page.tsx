import type { Metadata } from "next";
import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Shield, Eye, Lock, FileText, Users, Database } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy - Medizone Nursing Services",
  description:
    "Learn about how Medizone Nursing Services protects your personal information and maintains privacy of your data. Our comprehensive privacy policy covers data collection, usage, and security practices.",
  keywords: [
    "privacy policy",
    "data protection",
    "personal information",
    "medical data privacy",
    "healthcare privacy",
    "Medizone Nursing Services",
  ],
  openGraph: {
    title: "Privacy Policy - Medizone Nursing Services",
    description:
      "Learn about how Medizone Nursing Services protects your personal information and maintains privacy of your data.",
    url: "https://medizonenursingservices.com/privacy-policy",
  },
};

const PrivacyPolicy = () => {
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
                  <Shield className="w-8 h-8 text-blue-600" />
                </div>
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Privacy Policy
              </h1>
              <p className="text-lg text-gray-600">
                We at Medizone Nursing Services are committed to protecting our
                customers' personal information and maintaining the privacy of
                your data.
              </p>
            </div>

            {/* Content */}
            <div className="bg-white rounded-lg shadow-lg p-8 space-y-8">
              {/* Introduction */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
                  <FileText className="w-6 h-6 text-blue-600 mr-3" />
                  Introduction
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  We at Medizone Nursing Services (hereinafter referred to as
                  "Medizone") are committed to protecting our customers'
                  personal information and/or sensitive personal data and strive
                  to maintain the privacy of your personal information.
                </p>
                <p className="text-gray-700 leading-relaxed mt-4">
                  For your information, "Personal information" is any
                  information that can be used by itself to uniquely identify,
                  contact, or locate a person, or can be used with information
                  available from other sources to uniquely identify an
                  individual. For the purpose of this policy, sensitive personal
                  data or information, such as medical history, has been
                  considered as a part of personal information.
                </p>
              </section>

              {/* Collection of Information */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
                  <Database className="w-6 h-6 text-blue-600 mr-3" />
                  Collection of Personally Identifiable Information
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Medizone and its authorized third parties will collect
                  information pertaining to your identity, demographics, medical
                  history, and related evidentiary documentation.
                </p>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Personal information collected may include:
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Name, father's name, mother's name, spouse's name
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Date of birth, current and previous addresses
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Telephone number, mobile phone number, email address
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Occupation and information from identity documents
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Medical history for better service recommendations
                    </li>
                  </ul>
                </div>
              </section>

              {/* Purposes of Collection */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
                  <Users className="w-6 h-6 text-blue-600 mr-3" />
                  Purposes of Information Collection
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Medizone collects your personal information for a variety of
                  regulatory and business purposes, including:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Service Delivery
                    </h3>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Verify your identity</li>
                      <li>• Complete transactions effectively</li>
                      <li>• Respond to service requests</li>
                      <li>• Provide and improve our services</li>
                    </ul>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Business Operations
                    </h3>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Market analysis and research</li>
                      <li>• Anticipate and resolve issues</li>
                      <li>• Promote relevant services</li>
                      <li>• Ensure legal compliance</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Security Practices */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
                  <Lock className="w-6 h-6 text-blue-600 mr-3" />
                  Security Practices and Procedures
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We adopt reasonable security practices and procedures,
                  including technical, operational, managerial, and physical
                  security controls, to protect your personal information from
                  unauthorized access or disclosure.
                </p>
                <div className="bg-yellow-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Our Security Measures Include:
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Limited access to personal information on a need-only
                      basis
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Employee Code of Conduct and Confidentiality Policies
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Regular security assessments and updates
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Secure data transmission and storage protocols
                    </li>
                  </ul>
                </div>
              </section>

              {/* Communications */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
                  <Eye className="w-6 h-6 text-blue-600 mr-3" />
                  Communications
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Medizone will communicate with you through the email and
                  mobile number you have specified. Your email address is never
                  shared with anybody within or outside Medizone.
                </p>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Types of Communications:
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Transactional information about services taken (payment
                      info, appointments, clinician details)
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Promotional information about additional services that may
                      interest you
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Occasional announcements about policy changes or new
                      promotions
                    </li>
                  </ul>
                </div>
              </section>

              {/* Contact Information */}
              <section className="bg-blue-50 p-6 rounded-lg">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  Feedback and Concerns
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We are committed to safeguarding your personal information. In
                  case of any feedback or concern regarding the protection of
                  your personal information, delivery of products/services, and
                  payment issues, you can contact us at:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Phone Numbers:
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
              </section>

              {/* Policy Updates */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  Policy Updates
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  Medizone reserves the right to amend or modify this Privacy
                  Policy at any time, as and when the need arises. We request
                  you to visit our website periodically for contemporary
                  information and changes.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default PrivacyPolicy;
