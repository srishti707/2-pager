// "use client";

// import React, { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";

// function AdditionalDetailsPage() {
//   const [formData, setFormData] = useState<any>(null);
//   const router = useRouter();

//   useEffect(() => {
//     const storedData = localStorage.getItem("enquiryFormData");
//     if (storedData) {
//       setFormData(JSON.parse(storedData));
//     }
//   }, []);

//   if (!formData) {
//     return (
//       <div className="flex justify-center items-center h-screen text-lg font-semibold">
//         No data found
//       </div>
//     );
//   }

//   return (
//     <div className="w-full min-h-screen bg-gray-50 p-8">
//       {/* Header */}
//       <div className="text-center mb-10">
//         <h1 className="text-4xl font-extrabold text-blue-800">
//           HUBER + SUHNER
//         </h1>
//         <h2 className="text-2xl font-bold text-gray-700 mt-2">
//           Enquiry Summary
//         </h2>
//       </div>

//       {/* Table */}
//       <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl border border-gray-200 overflow-hidden">
//         <table className="w-full border-collapse">
//           <tbody>
//             {Object.entries(formData).map(([key, value]) => (
//               <tr key={key} className="border-b last:border-none">
//                 <td className="px-6 py-4 font-semibold text-gray-700 bg-gray-100 w-1/3">
//                   {key.replace(/_/g, " ").toUpperCase()}
//                 </td>
//                 <td className="px-6 py-4 text-gray-800">
//                   {value ? value.toString() : "-"}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Actions */}
//       <div className="flex justify-center gap-4 mt-8">
//         <button
//           onClick={() => router.back()}
//           className="px-6 py-3 rounded-md border border-gray-400 text-gray-700 hover:bg-gray-100"
//         >
//           ← Back
//         </button>

//         <button
//           onClick={() => alert("Proceed to next step")}
//           className="px-6 py-3 rounded-md bg-blue-800 text-white hover:bg-blue-900"
//         >
//           Confirm & Submit
//         </button>
//       </div>
//     </div>
//   );
// }

// export default AdditionalDetailsPage;
"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import api from "@/utils/axios";
import { create_enquiry } from "@/utils/constants";
import Loader from "@/utils/Loader";
import SuccessModal from "@/components/SuccessModal";

function AdditionalDetailsPage() {
  const [formData, setFormData] = useState<any>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [enquiry,setEnquiry]=useState<any>(null);
  const[loading,setloading]=useState(false);
  const router = useRouter();
  useEffect(() => {
    const storedData = localStorage.getItem("enquiryFormData");
    if (storedData) {
      setFormData(JSON.parse(storedData));
    }
  }, []);
 

  async function handleSubmitEnquiry() {
    try {
      console.log("formdata", formData);
      setloading(true);
      const response = await api.post(create_enquiry, formData);
  
      console.log("response", response.data.data);
      setEnquiry(response.data.data);
      setShowSuccess(true);


    } catch (error: any) {
      if (error.response) {
        console.error("API Error:", error.response.data);
      } else if (error.request) {
        console.error("No response from server");
      } else {
        console.error("Error:", error.message);
      }
    }finally{
      setloading(false);
    }
  }
  if (!formData) {
    return (
      <div className="flex justify-center items-center h-screen text-lg font-semibold">
        No data found
      </div>
    );
  }

  return (
    <div className="relative w-full min-h-screen bg-gray-50 p-8">
      {/* PAGE CONTENT (dimmed when popup opens) */}
      {
        loading? <Loader/>: (
          <div className={showSuccess ? "opacity-40 pointer-events-none" : ""}>
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-4xl font-extrabold text-blue-800">
              HUBER + SUHNER
            </h1>
            <h2 className="text-2xl font-bold text-gray-700 mt-2">
              Enquiry Summary
            </h2>
          </div>
  
          {/* Table */}
          <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full border-collapse">
              <tbody>
                {Object.entries(formData).map(([key, value]) => {
                  if(key=== "multimode_type" && value=="") return null;
                 return <tr key={key} className="border-b last:border-none">
                    <td className="px-6 py-4 font-semibold text-gray-700 bg-gray-100 w-1/3">
                      {key.replace(/_/g, " ").toUpperCase()}
                    </td>
                    <td className="px-6 py-4 text-gray-800">
                      {value ? value.toString() : "-"}
                    </td>
                  </tr>
                    })}
              </tbody>
            </table>
          </div>
  
          {/* Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={() => router.back()}
              className="px-6 py-3 rounded-md border border-gray-400 text-gray-700 hover:bg-gray-100"
            >
              ← Back
            </button>
  
            <button
              onClick={handleSubmitEnquiry}
              className="px-6 py-3 rounded-md bg-blue-800 text-white hover:bg-blue-900"
            >
              Confirm & Submit
            </button>
          </div>
        </div>
        )
      }
   

      {/* SUCCESS POPUP */}
    

<SuccessModal

  open={showSuccess}
  name={formData.name}
  message="your enquiry has been submitted."
  clearStorageKey="enquiryFormData"
  redirectTo={enquiry? `/${enquiry._id}` : "/"}
  onClose={() => setShowSuccess(false)}
/>


    </div>
  );
}

export default AdditionalDetailsPage;

