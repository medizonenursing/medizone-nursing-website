"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import type { ReactNode } from "react";
import {
  Phone,
  Mail,
  Eye,
  X,
  MapPin,
  Briefcase,
  Clock,
  IndianRupee,
} from "lucide-react";
import WhatsAppButton from "@/components/WhatsAppButton";
import type { CareerJobItem } from "@/types/careers";
import {
  displayOrDash,
  formatJobPostedDateOrDash,
  formatSalaryInRupees,
  parseJobRequirementsSections,
} from "@/utils/jobFormat";

type Props = { job: CareerJobItem };

function DetailRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="py-2.5 border-b border-slate-100 last:border-b-0">
      <dt className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
        {label}
      </dt>
      <dd className="text-sm font-semibold text-slate-900 mt-1 whitespace-pre-wrap leading-relaxed break-words">
        {children}
      </dd>
    </div>
  );
}

export default function CareerJobCard({ job }: Props) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const requirementSections = parseJobRequirementsSections(job.requirements);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isModalOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isModalOpen]);

  return (
    <>
      <article className="relative flex flex-col h-full overflow-hidden bg-white border border-slate-200 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
        {job.urgent && (
          <div className="absolute px-4 py-1 text-xs font-bold text-white uppercase bg-red-500 rounded-bl-xl rounded-tr-3xl top-0 right-0 z-10">
            Urgent Hiring
          </div>
        )}

        <div className="flex flex-col flex-1 p-6 sm:p-8">
          <div className="mb-6">
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug line-clamp-2 hover:text-[#ee7f1a] transition-colors">
              {displayOrDash(job.title)}
            </h3>
            <p className="text-sm font-bold text-blue-600 mt-2 bg-blue-50 inline-block px-3 py-1 rounded-full">
              {displayOrDash(job.department)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-y-5 gap-x-3 mb-8 bg-slate-50/80 rounded-2xl p-4 border border-slate-100">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-slate-500">Location</p>
                <p className="text-sm font-bold text-slate-900 line-clamp-1 mt-0.5">
                  {displayOrDash(job.location)}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Briefcase className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-slate-500">Type</p>
                <p className="text-sm font-bold text-slate-900 line-clamp-1 mt-0.5">
                  {displayOrDash(job.type)}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Experience
                </p>
                <p className="text-sm font-bold text-slate-900 line-clamp-1 mt-0.5">
                  {displayOrDash(job.experience)}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <IndianRupee className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-slate-500">Salary</p>
                <p className="text-sm font-bold text-[#ee7f1a] line-clamp-1 mt-0.5">
                  {formatSalaryInRupees(job.salary)}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-auto pt-2 flex gap-3 items-stretch">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-2 sm:px-4 sm:py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors text-sm sm:text-base border border-slate-200/60 shadow-sm"
            >
              <Eye className="w-4 h-4" />
              <span className="hidden sm:inline">View Details</span>
              <span className="sm:hidden">View</span>
            </button>
            <div className="flex-1">
              <WhatsAppButton
                testName={job.title}
                testType="job position"
                className="!shadow-none h-full border border-green-600/20"
              />
            </div>
          </div>
        </div>
      </article>

      {mounted &&
        isModalOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`job-modal-title-${job.id ?? job.title}`}
          >
            <div
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />

            <div className="relative bg-white rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-2xl max-h-[78vh] sm:max-h-[75vh] flex flex-col overflow-hidden min-h-0">
              {/* Header */}
              <div className="relative shrink-0 px-4 sm:px-6 py-4 border-b border-slate-100 bg-white">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="absolute top-3 right-3 p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"
                  aria-label="Close job details"
                >
                  <X className="w-4 h-4 text-slate-600" />
                </button>

                <h2
                  id={`job-modal-title-${job.id ?? job.title}`}
                  className="text-xl sm:text-2xl font-black text-slate-900 mb-2 pr-10 leading-snug"
                >
                  {displayOrDash(job.title)}
                </h2>
                <div className="flex flex-wrap gap-2 text-xs sm:text-sm">
                  <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full font-bold">
                    {displayOrDash(job.department)}
                  </span>
                  {job.urgent && (
                    <span className="px-2.5 py-1 bg-red-50 text-red-700 rounded-full font-bold">
                      Urgent Hiring
                    </span>
                  )}
                </div>
              </div>

              {/* Scrollable body */}
              <div className="px-4 sm:px-6 py-4 overflow-y-auto flex-1 min-h-0 overscroll-contain">
                <section className="mb-5 rounded-xl border border-slate-200 bg-slate-50/50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-slate-200 bg-white">
                    <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-slate-400" />
                      Job Overview
                    </h4>
                  </div>
                  <dl className="px-4 pb-1">
                    <DetailRow label="Location">
                      {displayOrDash(job.location)}
                    </DetailRow>
                    <DetailRow label="Job Type">
                      {displayOrDash(job.type)}
                    </DetailRow>
                    <DetailRow label="Experience Required">
                      {displayOrDash(job.experience)}
                    </DetailRow>
                    <DetailRow label="Salary Offer">
                      {formatSalaryInRupees(job.salary)}
                    </DetailRow>
                    <DetailRow label="Posted On">
                      {formatJobPostedDateOrDash(job.postedDate)}
                    </DetailRow>
                  </dl>
                </section>

                <section className="mb-5">
                  <h4 className="text-base sm:text-lg font-black text-slate-900 mb-2.5">
                    Job Description
                  </h4>
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed font-medium break-words">
                      {job.description?.trim()
                        ? job.description
                        : "No description provided."}
                    </p>
                  </div>
                </section>

                <div className="space-y-4 mb-5">
                  <h4 className="text-base sm:text-lg font-black text-slate-900">
                    Requirements & Eligibility
                  </h4>
                  {requirementSections.length > 0 ? (
                    requirementSections.map((sec, idx) => (
                      <div key={`${sec.heading}-${idx}`}>
                        <h5 className="text-xs font-bold text-slate-800 mb-2 bg-slate-100 inline-block px-2.5 py-1 rounded-lg">
                          {sec.heading}
                        </h5>
                        <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
                          <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed font-medium break-words">
                            {sec.content}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
                      <p className="text-sm text-slate-600 font-medium">
                        No specific requirements mentioned.
                      </p>
                    </div>
                  )}
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 text-slate-100">
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#ee7f1a]">
                    Direct Contact Information
                  </p>
                  <div className="flex flex-col gap-3 sm:gap-4">
                    <a
                      href="mailto:info@medizonenursingservices.com"
                      className="inline-flex items-center gap-3 text-sm font-semibold hover:text-white transition-colors break-all"
                    >
                      <div className="p-2 bg-white/10 rounded-lg shrink-0">
                        <Mail className="w-4 h-4" />
                      </div>
                      info@medizonenursingservices.com
                    </a>
                    <a
                      href="tel:+918739077780"
                      className="inline-flex items-center gap-3 text-sm font-semibold hover:text-white transition-colors"
                    >
                      <div className="p-2 bg-white/10 rounded-lg shrink-0">
                        <Phone className="w-4 h-4" />
                      </div>
                      +91-8739077780
                    </a>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="shrink-0 px-4 sm:px-6 py-3 border-t border-slate-100 bg-slate-50 flex flex-col-reverse sm:flex-row justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2.5 font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl transition-all w-full sm:w-auto text-center text-sm shadow-sm"
                >
                  Close
                </button>
                <div className="w-full sm:w-56">
                  <WhatsAppButton
                    testName={job.title}
                    testType="job position"
                    className="text-sm py-2.5"
                  />
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
