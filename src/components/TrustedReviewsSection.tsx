import Review from "@/app/review/page";
import { Star, Award, Shield, CheckCircle } from "lucide-react";
import { useEffect, useState } from "react";

export default function TrustedReviewsSection() {
  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
      {/* Background Pattern (optional) */}
      {/* <div className="absolute inset-0 opacity-10">
        <div className="absolute bg-yellow-400 rounded-full w-96 h-96 -top-48 -right-48"></div>
        <div className="absolute bg-orange-400 rounded-full w-80 h-80 -bottom-40 -left-40"></div>
        <div className="absolute w-64 h-64 bg-green-400 rounded-full top-1/2 left-1/3"></div>
      </div> */}

      <div className="container relative px-4 mx-auto">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center px-4 mb-8 space-x-2 text-sm font-bold text-yellow-400 border rounded-full py- bg-yellow-400/10 border-yellow-400/20 backdrop-blur-sm">
            <Star className="w-4 h-4" />
            <span>Trusted & Verified</span>
          </div>
          <h2 className="pb-8 mb-2 text-4xl font-black text-white sm:text-5xl lg:text-6xl">
            Highly Rated by
            <span className=" block text-transparent bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text leading-[1.4]">
              Google & Justdial
            </span>
          </h2>
          <p className="z-30 max-w-4xl mx-auto text-xl font-medium text-slate-300">
            Trusted by thousands of patients across India with excellent ratings
            and reviews from the most trusted platforms
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-8 mb-16 lg:grid-cols-3">
          {/* Google Reviews */}
          <div className="relative p-8 transition-all duration-500 border group bg-white/5 backdrop-blur-sm border-white/10 rounded-3xl hover:bg-white/10 hover:scale-105">
            <div className="absolute inset-0 transition-opacity duration-500 opacity-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-3xl group-hover:opacity-100"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center justify-center w-16 h-16 bg-white rounded-lg">
                  <img
                    src="/Images/g-logo.png"
                    alt="Google"
                    className="rounded-sm h-9 w-9"
                  />
                </div>
                <div className="text-right">
                  <div className="text-3xl font-black text-white">4.9</div>
                  <div className="text-sm font-medium text-slate-300">
                    Out of 5.0
                  </div>
                </div>
              </div>
              <h3 className="mb-4 text-2xl font-bold text-white">
                Google Reviews
              </h3>
              <div className="flex items-center mb-4 space-x-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <span className="text-lg font-semibold text-white">4.9/5</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-300">5 stars</span>
                  <div className="w-32 h-2 overflow-hidden rounded-full bg-slate-700">
                    <div className="w-full h-full rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500"></div>
                  </div>
                  <span className="text-slate-300">89%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-300">4 stars</span>
                  <div className="w-32 h-2 overflow-hidden rounded-full bg-slate-700">
                    <div className="w-3/4 h-full rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500"></div>
                  </div>
                  <span className="text-slate-300">8%</span>
                </div>
              </div>
              <div className="mt-4 text-sm font-medium text-slate-300">
                Based on 1,247 reviews
              </div>
            </div>
          </div>

          {/* JustDial Reviews */}
          <div className="relative p-8 transition-all duration-500 border group bg-white/5 backdrop-blur-sm border-white/10 rounded-3xl hover:bg-white/10 hover:scale-105">
            <div className="absolute inset-0 transition-opacity duration-500 opacity-0 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-3xl group-hover:opacity-100"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center justify-center w-16 h-16 bg-white rounded-lg">
                  <img
                    src="/Images/dial.png"
                    alt="JustDial"
                    className="w-12 h-6 rounded-sm"
                  />
                </div>
                <div className="text-right">
                  <div className="text-3xl font-black text-white">4.8</div>
                  <div className="text-sm font-medium text-slate-300">
                    Out of 5.0
                  </div>
                </div>
              </div>
              <h3 className="mb-4 text-2xl font-bold text-white">
                JustDial Reviews
              </h3>
              <div className="flex items-center mb-4 space-x-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <span className="text-lg font-semibold text-white">4.8/5</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-300">5 stars</span>
                  <div className="w-32 h-2 overflow-hidden rounded-full bg-slate-700">
                    <div className="w-5/6 h-full rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500"></div>
                  </div>
                  <span className="text-slate-300">82%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-300">4 stars</span>
                  <div className="w-32 h-2 overflow-hidden rounded-full bg-slate-700">
                    <div className="w-1/2 h-full rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500"></div>
                  </div>
                  <span className="text-slate-300">15%</span>
                </div>
              </div>
              <div className="mt-4 text-sm font-medium text-slate-300">
                Based on 892 reviews
              </div>
            </div>
          </div>

          {/* Overall Rating */}
          <div className="relative p-8 transition-all duration-500 border group bg-white/5 backdrop-blur-sm border-white/10 rounded-3xl hover:bg-white/10 hover:scale-105">
            <div className="absolute inset-0 transition-opacity duration-500 opacity-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl group-hover:opacity-100"></div>
            <div className="relative z-10 text-center">
              <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 rounded-full shadow-xl bg-gradient-to-br from-purple-500 to-pink-500">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h3 className="mb-4 text-2xl font-bold text-white">
                Overall Rating
              </h3>
              <div className="mb-2 text-5xl font-black text-white">4.85</div>
              <div className="flex items-center justify-center mb-4 space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-6 h-6 text-yellow-400 fill-current"
                  />
                ))}
              </div>
              <div className="mb-4 text-sm font-medium text-slate-300">
                Based on 2,139 total reviews
              </div>
              <div className="inline-flex items-center px-4 py-2 text-sm font-bold text-purple-400 border rounded-full bg-purple-400/10 border-purple-400/20">
                <Star className="w-4 h-4 mr-2" />
                Excellent Rating
              </div>
            </div>
          </div>
        </div>

        <Review />

        {/* Trust Indicators */}
        <div className="px-4 mt-16 text-center sm:px-6">
          <div className="flex flex-col items-center justify-center gap-6 px-4 py-6 border rounded-3xl sm:flex-row sm:gap-8 bg-white/5 backdrop-blur-sm border-white/10 sm:px-6 sm:rounded-full">
            {/* Verified Reviews */}
            <div className="flex flex-col items-center space-y-2 sm:flex-row sm:space-y-0 sm:space-x-2">
              <Shield className="w-6 h-6 text-green-400" />
              <span className="text-sm font-medium text-slate-300">
                Verified Reviews
              </span>
            </div>

            <div className="hidden w-px h-6 sm:block bg-slate-600"></div>

            {/* Real Patients */}
            <div className="flex flex-col items-center space-y-2 sm:flex-row sm:space-y-0 sm:space-x-2">
              <CheckCircle className="w-6 h-6 text-blue-400" />
              <span className="text-sm font-medium text-slate-300">
                Real Patients
              </span>
            </div>

            <div className="hidden w-px h-6 sm:block bg-slate-600"></div>

            {/* Trusted Platform */}
            <div className="flex flex-col items-center space-y-2 sm:flex-row sm:space-y-0 sm:space-x-2">
              <Award className="w-6 h-6 text-yellow-400" />
              <span className="text-sm font-medium text-slate-300">
                Trusted Platform
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
