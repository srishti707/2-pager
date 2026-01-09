"use client";
import Link from "next/link";

export default function HomePage() {
  return (
    <section className="flex flex-1 w-full items-center justify-center bg-gradient-to-b from-slate-70 to-white">
      <div className="flex flex-col items-center text-center px-6 bg-white p-10 shadow-2xl rounded-2xl">
        <h2 className="text-4xl md:text-5xl font-semibold text-slate-900">
          Data Center Enquiry Portal
        </h2>

        <p className="mt-6 max-w-2xl text-lg text-slate-600">
          A centralized platform for submitting and managing structured
          data center infrastructure enquiries with HUBER+SUHNER.
        </p>

        <Link
          href="/enquiry"
          className="mt-10 inline-flex items-center gap-2 rounded-md bg-[#2F5597] px-8 py-4 text-white text-base font-medium shadow-md hover:bg-blue-800 transition"
        >
          Proceed with Enquiry
          <span className="text-xl">→</span>
        </Link>
      </div>
    </section>
  );
}
