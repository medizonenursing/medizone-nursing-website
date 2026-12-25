import type { Metadata } from "next";
import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  FileText,
  Scale,
  Shield,
  AlertTriangle,
  CreditCard,
  MapPin,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions - Medizone Nursing Services",
  description:
    "Read the terms and conditions for using Medizone Nursing Services website and availing our healthcare services. Learn about our refund policy, user responsibilities, and legal terms.",
  keywords: [
    "terms and conditions",
    "refund policy",
    "user agreement",
    "legal terms",
    "healthcare terms",
    "Medizone Nursing Services",
  ],
  openGraph: {
    title: "Terms & Conditions - Medizone Nursing Services",
    description:
      "Read the terms and conditions for using Medizone Nursing Services website and availing our healthcare services.",
    url: "https://medizonenursingservices.com/terms-conditions",
  },
};

const TermsConditions = () => {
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
                  <FileText className="w-8 h-8 text-blue-600" />
                </div>
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Terms & Conditions
              </h1>
              <p className="text-lg text-gray-600">
                Welcome to our website. By continuing to browse and use this
                website, you are agreeing to comply with and be bound by the
                following terms and conditions.
              </p>
            </div>

            {/* Content */}
            <div className="bg-white rounded-lg shadow-lg p-8 space-y-8">
              {/* Introduction */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
                  <Scale className="w-6 h-6 text-blue-600 mr-3" />
                  Introduction
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  Welcome to our website. If you continue to browse and use this
                  website, you are agreeing to comply with and be bound by the
                  following terms and conditions of use, which together with our
                  privacy policy govern Medizone Nursing Services' relationship
                  with you in relation to this website.
                </p>
                <p className="text-gray-700 leading-relaxed mt-4">
                  The term <strong>Medizone Nursing Services</strong> or 'us' or
                  'we' refers to the owner of the website whose registered
                  office is C-04, Gayatri Nagar, Indira Nagar, Lucknow-226016,
                  Uttar Pradesh, India.
                </p>
              </section>

              {/* Terms of Use */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
                  <Shield className="w-6 h-6 text-blue-600 mr-3" />
                  Terms of Use
                </h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  The use of this website is subject to the following terms of
                  use:
                </p>

                <div className="space-y-6">
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      Website Content
                    </h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        The content of the pages of this website is for your
                        general information and use only. It is subject to
                        change without notice.
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        This website is designed to store your medical and
                        demographic data.
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        Neither we nor any third parties provide any warranty or
                        guarantee as to the accuracy, timeliness, performance,
                        completeness, or suitability of the information and
                        materials found or offered on this website for any
                        particular purpose.
                      </li>
                    </ul>
                  </div>

                  <div className="bg-yellow-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                      <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2" />
                      User Responsibility
                    </h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        Your use of any information or materials on this website
                        is entirely at your own risk, for which we shall not be
                        liable.
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        It shall be your own responsibility to ensure that any
                        products, services, or information available through
                        this website meet your specific requirements.
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        You acknowledge that such information and materials may
                        contain inaccuracies or errors, and we expressly exclude
                        liability for any such inaccuracies or errors to the
                        fullest extent permitted by law.
                      </li>
                    </ul>
                  </div>

                  <div className="bg-blue-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      Intellectual Property
                    </h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        This website contains material which is owned by or
                        licensed to us. This material includes, but is not
                        limited to, the design, layout, look, appearance, and
                        graphics.
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        Reproduction is prohibited other than in accordance with
                        the copyright notice, which forms part of these terms
                        and conditions.
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        All trademarks reproduced in this website, which are not
                        the property of, or licensed to the operator, are
                        acknowledged on the website.
                      </li>
                    </ul>
                  </div>

                  <div className="bg-red-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      Unauthorized Use
                    </h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        Unauthorised use of this website may give rise to a
                        claim for damages and/or be a criminal offence.
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        From time to time, this website may also include links
                        to other websites. These links are provided for your
                        convenience to provide further information.
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        They do not signify that we endorse the website(s). We
                        have no responsibility for the content of the linked
                        website(s).
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Refund Policy */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
                  <CreditCard className="w-6 h-6 text-blue-600 mr-3" />
                  Refund Policy
                </h2>
                <div className="bg-green-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Our Refund Policy
                  </h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Refunds are issued through the payment method used at the
                      time of purchase, except for cash payments.
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      There won't be refunds for any payments made using Portea
                      vouchers.
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Refunds are not done towards third-party accounts.
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      The time frame for different payment modes is usually
                      between 10-15 business days post the cancellation request
                      has been received and verified by our customer support.
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      For NEFT transactions, we will need you to update the
                      following information to enable us to process a refund to
                      your account: Bank Account number, IFSC code, Account
                      holder's name, and Branch name.
                    </li>
                  </ul>
                  <div className="mt-4 p-4 bg-yellow-100 rounded-lg">
                    <p className="text-sm text-gray-700">
                      <strong>Note:</strong> Medizone Nursing Services will not
                      be liable for any wrong inputs shared from your end.
                    </p>
                  </div>
                </div>
              </section>

              {/* Governing Law */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
                  <MapPin className="w-6 h-6 text-blue-600 mr-3" />
                  Governing Law
                </h2>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <p className="text-gray-700 leading-relaxed">
                    Your use of this website and any dispute arising out of such
                    use of the website is subject to the laws of the Republic of
                    India.
                  </p>
                </div>
              </section>

              {/* Contact Information */}
              <section className="bg-blue-50 p-6 rounded-lg">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  Contact Information
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If you have any questions about these Terms and Conditions,
                  please contact us:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Registered Office:
                    </h3>
                    <p className="text-gray-700">
                      C-04, Gayatri Nagar, Indira Nagar
                    </p>
                    <p className="text-gray-700">
                      Lucknow-226016, Uttar Pradesh, India
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Contact Numbers:
                    </h3>
                    <p className="text-gray-700">+91 95805 94899</p>
                    <p className="text-gray-700">+91 87390 77780</p>
                  </div>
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

export default TermsConditions;
