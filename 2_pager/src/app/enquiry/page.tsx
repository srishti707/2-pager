"use client";
import Navbar from "@/components/Navbar";
import SuccessModal from "@/components/SuccessModal";
import { useState } from "react";

export default function EnquiryPage() {
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !org) return;
    setShowSuccess(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-70 to-white">
   
      {/* Form Section */}
      <main className="flex justify-center items-center mt-28 px-4 bg-white">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md rounded-2xl p-8 bg-white shadow-2xl"
         
        >
          <h2
            className="text-2xl font-semibold mb-8 text-center"
            style={{ color: "#2F5597" }}
          >
            Enquiry Registration
          </h2>

          {/* Name */}
          <div className="mb-5">
            <label className="block text-slate-700 mb-1 text-sm font-medium">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2F5597]"
            />
          </div>

          {/* Organization */}
          <div className="mb-8">
            <label className="block text-slate-700 mb-1 text-sm font-medium">
              Organization Name
            </label>
            <input
              type="text"
              value={org}
              onChange={(e) => setOrg(e.target.value)}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2F5597]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-md py-3 text-white font-medium transition"
            style={{ backgroundColor: "#2F5597" }}
          >
            Register
          </button>
        </form>
      </main>

      {/* Success Popup */}
     <SuccessModal
       open={showSuccess}
       
       message="User has been registered."
       clearStorageKey="enquiryFormData"
       redirectTo="/About"
       onClose={() => setShowSuccess(false)}
     />
     
    </div>
  );
}
