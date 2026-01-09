"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function Page() {
  const [accepted, setAccepted] = useState(false);
  const router = useRouter();

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" />

      {/* Popup Container */}
      <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
      <div className="w-full max-w-4xl max-h-[85vh] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-y-auto no-scrollbar">

          <div className="p-10 md:p-14">
            {/* Heading */}
            <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
              Next Steps in Your Enquiry
            </h1>

            <div className="w-20 h-1 bg-[#2F5597] mb-8 rounded-full" />

            {/* Intro */}
            <p className="text-lg leading-relaxed text-slate-700 mb-8">
              In the next step, you will be asked to provide key information
              about your data center infrastructure. This information enables
              HUBER+SUHNER to evaluate your requirements accurately and propose
              the most suitable connectivity solution.
            </p>

            {/* Info Card */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 space-y-6 text-slate-700 text-lg">
              <p>
                You will be required to specify the{" "}
                <strong>number of racks</strong> currently deployed or planned
                within your data center. This helps us understand the overall
                scale and connectivity density of your environment.
              </p>

              <p>
                Additionally, you will be asked to indicate the{" "}
                <strong>number of fiber connections required per rack</strong>.
                This information allows us to determine the appropriate fiber
                count, cable architecture, and termination solutions.
              </p>

              <p>
                Finally, please provide the{" "}
                <strong>approximate distance between racks</strong>. Distance
                data is essential for selecting optimal cable lengths, routing
                methods, and ensuring reliable signal performance.
              </p>
            </div>

            {/* Closing */}
            <p className="mt-8 text-lg leading-relaxed text-slate-700">
              Providing accurate information at this stage allows us to deliver
              a scalable, reliable, and future-ready infrastructure design
              aligned with industry best practices.
            </p>

            {/* Confirmation */}
            <div className="mt-10 flex items-start gap-4">
              <input
                type="checkbox"
                id="confirm"
                checked={accepted}
                onChange={(e) => setAccepted(e.target.checked)}
                className="mt-1 h-5 w-5 accent-[#2F5597]"
              />
              <label htmlFor="confirm" className="text-lg text-slate-700">
                I have read and understood the information provided above
              </label>
            </div>

            {/* Action */}
            <div className="mt-10 flex justify-end">
              <button
                disabled={!accepted}
                onClick={() => router.push("/homepage")}
                className={`inline-flex items-center gap-2 px-10 py-4 rounded-md text-white text-base font-medium transition-all
                  ${
                    accepted
                      ? "bg-[#2F5597] hover:bg-blue-800 shadow-md"
                      : "bg-slate-400 cursor-not-allowed"
                  }`}
              >
                Next
                <span className="text-xl">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
