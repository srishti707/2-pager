// "use client";

// import { useForm } from "react-hook-form";

// /* ================= TYPES (MUST BE ABOVE COMPONENT) ================= */

// type AdapterType = "LC_LC" | "MPO_LC" | "MPO_MPO";
// type FiberType = "single_mode" | "multimode";

// type PermanentLinkDesign =
//   | "6x6_duplex"
//   | "12x12_duplex"
//   | "24x24_duplex"
//   | "3xMPO_12xDuplex"
//   | "6xMPO_24xDuplex"
//   | "6xMPO_6xMPO"
//   | "12xMPO_12xMPO"
//   | "24xMPO_24xMPO";

// type ConnectionType = "plug_and_go" | "patch_and_go" | "splice_and_go";

// type PermanentLinkModel = {
//   adapterType: AdapterType;
//   fiberType: FiberType;
//   linkDesign: PermanentLinkDesign;
//   connectionType?: ConnectionType;
// };

// /* ================= COMPONENT ================= */

// export default function PermanentLinkDesign() {
//   const { register, setValue, watch, handleSubmit } =
//     useForm<PermanentLinkModel>();

//   const adapterType = watch("adapterType");
//   const fiberType = watch("fiberType");
//   const linkDesign = watch("linkDesign");
//   const connectionType = watch("connectionType");

//   const onSubmit = (data: PermanentLinkModel) => {
//     console.log("FINAL BACKEND MODEL:", data);
//     alert("Configuration Saved!");
//   };

//   const resetStep = (step: number) => {
//     // Go back logic: reset fields based on step
//     if (step === 1) {
//       setValue("adapterType", undefined);
//       setValue("fiberType", undefined);
//       setValue("linkDesign", undefined);
//       setValue("connectionType", undefined);
//     } else if (step === 2) {
//       setValue("fiberType", undefined);
//       setValue("linkDesign", undefined);
//       setValue("connectionType", undefined);
//     } else if (step === 3) {
//       setValue("linkDesign", undefined);
//       setValue("connectionType", undefined);
//     } else if (step === 4) {
//       setValue("connectionType", undefined);
//     }
//   };

//   return (
//     <form
//       onSubmit={handleSubmit(onSubmit)}
//       className="max-w-xl mx-auto p-6 space-y-6 bg-white rounded-xl shadow"
//     >
//       <h2 className="text-xl font-semibold text-center">
//         Permanent Link Configuration
//       </h2>

//       {/* REGISTER FIELDS */}
//       <input {...register("adapterType", { required: true })} type="hidden" />
//       <input {...register("fiberType", { required: true })} type="hidden" />
//       <input {...register("linkDesign", { required: true })} type="hidden" />
//       <input {...register("connectionType")} type="hidden" />

//       {/* STEP 1 */}
//       {!adapterType && (
//         <Question title="Select Adapter Type">
//           <Option label="LC to LC" onClick={() => setValue("adapterType", "LC_LC")} />
//           <Option label="MPO to LC" onClick={() => setValue("adapterType", "MPO_LC")} />
//           <Option label="MPO to MPO" onClick={() => setValue("adapterType", "MPO_MPO")} />
//         </Question>
//       )}

//       {/* STEP 2 */}
//       {adapterType && !fiberType && (
//         <Question title="Select Fiber Type">
//           <Option label="Single Mode" onClick={() => setValue("fiberType", "single_mode")} />
//           <Option label="Multimode" onClick={() => setValue("fiberType", "multimode")} />
//           <BackButton onClick={() => resetStep(1)} />
//         </Question>
//       )}

//       {/* STEP 3 */}
//       {adapterType && fiberType && !linkDesign && (
//         <Question title="Choose Preferred Permanent Link Design">
//           {adapterType === "LC_LC" && (
//             <>
//               <Option label="6× Duplex → 6× Duplex" onClick={() => setValue("linkDesign", "6x6_duplex")} />
//               <Option label="12× Duplex → 12× Duplex" onClick={() => setValue("linkDesign", "12x12_duplex")} />
//               <Option label="24× Duplex → 24× Duplex" onClick={() => setValue("linkDesign", "24x24_duplex")} />
//             </>
//           )}
//           {adapterType === "MPO_LC" && (
//             <>
//               <Option label="3× MPO → 12× Duplex" onClick={() => setValue("linkDesign", "3xMPO_12xDuplex")} />
//               <Option label="6× MPO → 24× Duplex" onClick={() => setValue("linkDesign", "6xMPO_24xDuplex")} />
//             </>
//           )}
//           {adapterType === "MPO_MPO" && (
//             <>
//               <Option label="6× MPO → 6× MPO" onClick={() => setValue("linkDesign", "6xMPO_6xMPO")} />
//               <Option label="12× MPO → 12× MPO" onClick={() => setValue("linkDesign", "12xMPO_12xMPO")} />
//               <Option label="24× MPO → 24× MPO" onClick={() => setValue("linkDesign", "24xMPO_24xMPO")} />
//             </>
//           )}
//           <BackButton onClick={() => resetStep(2)} />
//         </Question>
//       )}

//       {/* STEP 4: Build Design ONLY for LC_LC */}
//       {linkDesign && adapterType === "LC_LC" && !connectionType && (
//         <Question title="Choose Build Design">
//           <Option label="Plug & Go" onClick={() => setValue("connectionType", "plug_and_go")} />
//           <Option label="Patch & Go" onClick={() => setValue("connectionType", "patch_and_go")} />
//           <Option label="Splice & Go" onClick={() => setValue("connectionType", "splice_and_go")} />
//           <BackButton onClick={() => resetStep(3)} />
//         </Question>
//       )}

//       {/* SUBMIT */}
//       {linkDesign && (adapterType !== "LC_LC" || connectionType) && (
//         <button
//           type="submit"
//           className="w-full rounded-lg bg-black text-white py-2"
//         >
//           Save Configuration
//         </button>
//       )}
//     </form>
//   );
// }

// /* ================= UI ================= */

// function Question({
//   title,
//   children,
// }: {
//   title: string;
//   children: React.ReactNode;
// }) {
//   return (
//     <div className="space-y-3">
//       <h3 className="font-medium">{title}</h3>
//       <div className="grid gap-2">{children}</div>
//     </div>
//   );
// }

// function Option({
//   label,
//   onClick,
// }: {
//   label: string;
//   onClick: () => void;
// }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="w-full rounded-lg border px-4 py-2 text-left hover:bg-slate-100"
//     >
//       {label}
//     </button>
//   );
// }

// function BackButton({ onClick }: { onClick: () => void }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="mt-2 text-sm text-blue-600 hover:underline"
//     >
//       ← Back
//     </button>
//   );
// }

// "use client";

// import { useForm } from "react-hook-form";

// /* ================= TYPES ================= */

// type AdapterType = "LC_LC" | "MPO_LC" | "MPO_MPO";
// type FiberType = "single_mode" | "multimode";

// type PermanentLinkDesign =
//   | "6x6_duplex"
//   | "12x12_duplex"
//   | "24x24_duplex"
//   | "3xMPO_12xDuplex"
//   | "6xMPO_24xDuplex"
//   | "6xMPO_6xMPO"
//   | "12xMPO_12xMPO"
//   | "24xMPO_24xMPO";

// type ConnectionType = "plug_and_go" | "patch_and_go" | "splice_and_go";

// type PermanentLinkModel = {
//   adapterType?: AdapterType;
//   fiberType?: FiberType;
//   linkDesign?: PermanentLinkDesign;
//   connectionType?: ConnectionType;
// };

// /* ================= COMPONENT ================= */

// export default function PermanentLinkDesign() {
//   const { register, setValue, watch, handleSubmit } =
//     useForm<PermanentLinkModel>({
//       defaultValues: {
//         adapterType: undefined,
//         fiberType: undefined,
//         linkDesign: undefined,
//         connectionType: undefined,
//       },
//     });

//   const adapterType = watch("adapterType");
//   const fiberType = watch("fiberType");
//   const linkDesign = watch("linkDesign");
//   const connectionType = watch("connectionType");

//   // Submit only selected values
//   const onSubmit = async (data: PermanentLinkModel) => {
//     const filteredData: Partial<PermanentLinkModel> = Object.fromEntries(
//       Object.entries(data).filter(([_, value]) => value !== undefined)
//     );

//     try {
//       const res = await fetch("/api/permanent-link", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(filteredData),
//       });

//       const result = await res.json();
//       if (result.success) {
//         alert("Configuration Saved!");
//         console.log("Saved data:", result.data);
//       } else {
//         alert("Failed to save configuration: " + result.error);
//       }
//     } catch (error) {
//       console.error(error);
//       alert("Error saving configuration");
//     }
//   };

//   // Reset fields to go back to previous step
//   const resetStep = (step: number) => {
//     switch (step) {
//       case 1:
//         setValue("adapterType", undefined);
//         setValue("fiberType", undefined);
//         setValue("linkDesign", undefined);
//         setValue("connectionType", undefined);
//         break;
//       case 2:
//         setValue("fiberType", undefined);
//         setValue("linkDesign", undefined);
//         setValue("connectionType", undefined);
//         break;
//       case 3:
//         setValue("linkDesign", undefined);
//         setValue("connectionType", undefined);
//         break;
//       case 4:
//         setValue("connectionType", undefined);
//         break;
//     }
//   };
  

//   return (
//     <form
//       onSubmit={handleSubmit(onSubmit)}
//       className="max-w-xl mx-auto p-6 space-y-6 bg-white rounded-xl shadow"
//     >
//       <h2 className="text-xl font-semibold text-center">
//         Permanent Link Configuration
//       </h2>

//       {/* REGISTER FIELDS */}
//       <input {...register("adapterType")} type="hidden" />
//       <input {...register("fiberType")} type="hidden" />
//       <input {...register("linkDesign")} type="hidden" />
//       <input {...register("connectionType")} type="hidden" />

//       {/* STEP 1: Adapter Type */}
//       {!adapterType && (
//         <Question title="Select Adapter Type">
//           <Option
//             label="LC to LC"
//             selected={adapterType === "LC_LC"}
//             onClick={() => setValue("adapterType", "LC_LC")}
//           />
//           <Option
//             label="MPO to LC"
//             selected={adapterType === "MPO_LC"}
//             onClick={() => setValue("adapterType", "MPO_LC")}
//           />
//           <Option
//             label="MPO to MPO"
//             selected={adapterType === "MPO_MPO"}
//             onClick={() => setValue("adapterType", "MPO_MPO")}
//           />
//         </Question>
//       )}

//       {/* STEP 2: Fiber Type */}
//       {adapterType && !fiberType && (
//         <Question title="Select Fiber Type">
//           <Option
//             label="Single Mode"
//             selected={fiberType === "single_mode"}
//             onClick={() => setValue("fiberType", "single_mode")}
//           />
//           <Option
//             label="Multimode"
//             selected={fiberType === "multimode"}
//             onClick={() => setValue("fiberType", "multimode")}
//           />
//           <BackButton onClick={() => resetStep(1)} />
//         </Question>
//       )}

//       {/* STEP 3: Permanent Link Design */}
//       {adapterType && fiberType && !linkDesign && (
//         <Question title="Choose Preferred Permanent Link Design">
//           {adapterType === "LC_LC" && (
//             <>
//               <Option
//                 label="6× Duplex → 6× Duplex"
//                 selected={linkDesign === "6x6_duplex"}
//                 onClick={() => setValue("linkDesign", "6x6_duplex")}
//               />
//               <Option
//                 label="12× Duplex → 12× Duplex"
//                 selected={linkDesign === "12x12_duplex"}
//                 onClick={() => setValue("linkDesign", "12x12_duplex")}
//               />
//               <Option
//                 label="24× Duplex → 24× Duplex"
//                 selected={linkDesign === "24x24_duplex"}
//                 onClick={() => setValue("linkDesign", "24x24_duplex")}
//               />
//             </>
//           )}
//           {adapterType === "MPO_LC" && (
//             <>
//               <Option
//                 label="3× MPO → 12× Duplex"
//                 selected={linkDesign === "3xMPO_12xDuplex"}
//                 onClick={() => setValue("linkDesign", "3xMPO_12xDuplex")}
//               />
//               <Option
//                 label="6× MPO → 24× Duplex"
//                 selected={linkDesign === "6xMPO_24xDuplex"}
//                 onClick={() => setValue("linkDesign", "6xMPO_24xDuplex")}
//               />
//             </>
//           )}
//           {adapterType === "MPO_MPO" && (
//             <>
//               <Option
//                 label="6× MPO → 6× MPO"
//                 selected={linkDesign === "6xMPO_6xMPO"}
//                 onClick={() => setValue("linkDesign", "6xMPO_6xMPO")}
//               />
//               <Option
//                 label="12× MPO → 12× MPO"
//                 selected={linkDesign === "12xMPO_12xMPO"}
//                 onClick={() => setValue("linkDesign", "12xMPO_12xMPO")}
//               />
//               <Option
//                 label="24× MPO → 24× MPO"
//                 selected={linkDesign === "24xMPO_24xMPO"}
//                 onClick={() => setValue("linkDesign", "24xMPO_24xMPO")}
//               />
//             </>
//           )}
//           <BackButton onClick={() => resetStep(2)} />
//         </Question>
//       )}

//       {/* STEP 4: Build Design ONLY for LC_LC */}
//       {linkDesign && adapterType === "LC_LC" && !connectionType && (
//         <Question title="Choose Build Design">
//           <Option
//             label="Plug & Go"
//             selected={connectionType === "plug_and_go"}
//             onClick={() => setValue("connectionType", "plug_and_go")}
//           />
//           <Option
//             label="Patch & Go"
//             selected={connectionType === "patch_and_go"}
//             onClick={() => setValue("connectionType", "patch_and_go")}
//           />
//           <Option
//             label="Splice & Go"
//             selected={connectionType === "splice_and_go"}
//             onClick={() => setValue("connectionType", "splice_and_go")}
//           />
//           <BackButton onClick={() => resetStep(3)} />
//         </Question>
//       )}

//       {/* SUBMIT */}
//       {linkDesign && (adapterType !== "LC_LC" || connectionType) && (
//         <button
//           type="submit"
//           className="w-full rounded-lg bg-black text-white py-2"
//         >
//           Save Configuration
//         </button>
//       )}
//     </form>
//   );
// }

// /* ================= UI ================= */

// function Question({
//   title,
//   children,
// }: {
//   title: string;
//   children: React.ReactNode;
// }) {
//   return (
//     <div className="space-y-3">
//       <h3 className="font-medium">{title}</h3>
//       <div className="grid gap-2">{children}</div>
//     </div>
//   );
// }

// function Option({
//   label,
//   onClick,
//   selected = false,
// }: {
//   label: string;
//   onClick: () => void;
//   selected?: boolean;
// }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className={`w-full rounded-lg border px-4 py-2 text-left hover:bg-slate-100
//         ${selected ? "bg-blue-100 border-blue-500" : ""}`}
//     >
//       {label}
//     </button>
//   );
// }

// function BackButton({ onClick }: { onClick: () => void }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="mt-2 text-sm text-blue-600 hover:underline"
//     >
//       ← Back
//     </button>
//   );
// }
// "use client";

// import { useForm } from "react-hook-form";

// /* ================= TYPES ================= */

// type AdapterType = "LC_LC" | "MPO_LC" | "MPO_MPO";
// type FiberType = "single_mode" | "multimode";

// type PermanentLinkDesign =
//   | "6x6_duplex"
//   | "12x12_duplex"
//   | "24x24_duplex"
//   | "3xMPO_12xDuplex"
//   | "6xMPO_24xDuplex"
//   | "6xMPO_6xMPO"
//   | "12xMPO_12xMPO"
//   | "24xMPO_24xMPO";

// type ConnectionType = "plug_and_go" | "patch_and_go" | "splice_and_go";

// type ColorCode = "TIA" | "DIN";

// type PermanentLinkModel = {
//   adapterType?: AdapterType;
//   fiberType?: FiberType;
//   linkDesign?: PermanentLinkDesign;
//   connectionType?: ConnectionType;
//   colorCode?: ColorCode;
// };

// /* ================= COMPONENT ================= */

// export default function PermanentLinkDesign() {
//   const { register, setValue, watch, handleSubmit } =
//     useForm<PermanentLinkModel>({
//       defaultValues: {
//         adapterType: undefined,
//         fiberType: undefined,
//         linkDesign: undefined,
//         connectionType: undefined,
//         colorCode: undefined,
//       },
//     });

//   const adapterType = watch("adapterType");
//   const fiberType = watch("fiberType");
//   const linkDesign = watch("linkDesign");
//   const connectionType = watch("connectionType");
//   const colorCode = watch("colorCode");

//   const onSubmit = async (data: PermanentLinkModel) => {
//     const filteredData: Partial<PermanentLinkModel> = Object.fromEntries(
//       Object.entries(data).filter(([_, value]) => value !== undefined)
//     );

//     console.log("Selected Configuration:", filteredData);

//     try {
//       const res = await fetch("/api/permanent-link", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(filteredData),
//       });

//       const result = await res.json();
//       if (result.success) {
//         alert("Configuration Saved!");
//         console.log("Saved data from backend:", result.data);
//       } else {
//         alert("Failed to save configuration: " + result.error);
//       }
//     } catch (error) {
//       console.error(error);
//       alert("Error saving configuration");
//     }
//   };

//   const resetStep = (step: number) => {
//     switch (step) {
//       case 1:
//         setValue("adapterType", undefined);
//         setValue("fiberType", undefined);
//         setValue("linkDesign", undefined);
//         setValue("connectionType", undefined);
//         setValue("colorCode", undefined);
//         break;
//       case 2:
//         setValue("fiberType", undefined);
//         setValue("linkDesign", undefined);
//         setValue("connectionType", undefined);
//         setValue("colorCode", undefined);
//         break;
//       case 3:
//         setValue("linkDesign", undefined);
//         setValue("connectionType", undefined);
//         setValue("colorCode", undefined);
//         break;
//       case 4:
//         setValue("connectionType", undefined);
//         setValue("colorCode", undefined);
//         break;
//       case 5:
//         setValue("colorCode", undefined);
//         break;
//     }
//   };

//   return (
//     <div className="fixed inset-0 flex items-center justify-center p-4">
//       <form
//         onSubmit={handleSubmit(onSubmit)}
//         className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8 space-y-8 relative z-50 border border-gray-200"
//       >
//         <h2 className="text-2xl font-bold text-center text-gray-800">
//           Permanent Link Configuration
//         </h2>

//         {/* REGISTER FIELDS */}
//         <input {...register("adapterType")} type="hidden" />
//         <input {...register("fiberType")} type="hidden" />
//         <input {...register("linkDesign")} type="hidden" />
//         <input {...register("connectionType")} type="hidden" />
//         <input {...register("colorCode")} type="hidden" />

//         {/* STEP 1: Adapter Type */}
//         {!adapterType && (
//           <Question title="Select Adapter Type">
//             <Option
//               label="LC to LC"
//               selected={adapterType === "LC_LC"}
//               onClick={() => setValue("adapterType", "LC_LC")}
//             />
//             <Option
//               label="MPO to LC"
//               selected={adapterType === "MPO_LC"}
//               onClick={() => setValue("adapterType", "MPO_LC")}
//             />
//             <Option
//               label="MPO to MPO"
//               selected={adapterType === "MPO_MPO"}
//               onClick={() => setValue("adapterType", "MPO_MPO")}
//             />
//           </Question>
//         )}

//         {/* STEP 2: Fiber Type */}
//         {adapterType && !fiberType && (
//           <Question title="Select Fiber Type">
//             <Option
//               label="Single Mode"
//               selected={fiberType === "single_mode"}
//               onClick={() => setValue("fiberType", "single_mode")}
//             />
//             <Option
//               label="Multimode"
//               selected={fiberType === "multimode"}
//               onClick={() => setValue("fiberType", "multimode")}
//             />
//             <BackButton onClick={() => resetStep(1)} />
//           </Question>
//         )}

//         {/* STEP 3: Permanent Link Design */}
//         {adapterType && fiberType && !linkDesign && (
//           <Question title="Choose Preferred Permanent Link Design">
//             {adapterType === "LC_LC" && (
//               <>
//                 <Option
//                   label="6× Duplex → 6× Duplex"
//                   selected={linkDesign === "6x6_duplex"}
//                   onClick={() => setValue("linkDesign", "6x6_duplex")}
//                 />
//                 <Option
//                   label="12× Duplex → 12× Duplex"
//                   selected={linkDesign === "12x12_duplex"}
//                   onClick={() => setValue("linkDesign", "12x12_duplex")}
//                 />
//                 <Option
//                   label="24× Duplex → 24× Duplex"
//                   selected={linkDesign === "24x24_duplex"}
//                   onClick={() => setValue("linkDesign", "24x24_duplex")}
//                 />
//               </>
//             )}
//             {adapterType === "MPO_LC" && (
//               <>
//                 <Option
//                   label="3× MPO → 12× Duplex"
//                   selected={linkDesign === "3xMPO_12xDuplex"}
//                   onClick={() => setValue("linkDesign", "3xMPO_12xDuplex")}
//                 />
//                 <Option
//                   label="6× MPO → 24× Duplex"
//                   selected={linkDesign === "6xMPO_24xDuplex"}
//                   onClick={() => setValue("linkDesign", "6xMPO_24xDuplex")}
//                 />
//               </>
//             )}
//             {adapterType === "MPO_MPO" && (
//               <>
//                 <Option
//                   label="6× MPO → 6× MPO"
//                   selected={linkDesign === "6xMPO_6xMPO"}
//                   onClick={() => setValue("linkDesign", "6xMPO_6xMPO")}
//                 />
//                 <Option
//                   label="12× MPO → 12× MPO"
//                   selected={linkDesign === "12xMPO_12xMPO"}
//                   onClick={() => setValue("linkDesign", "12xMPO_12xMPO")}
//                 />
//                 <Option
//                   label="24× MPO → 24× MPO"
//                   selected={linkDesign === "24xMPO_24xMPO"}
//                   onClick={() => setValue("linkDesign", "24xMPO_24xMPO")}
//                 />
//               </>
//             )}
//             <BackButton onClick={() => resetStep(2)} />
//           </Question>
//         )}

//         {/* STEP 4: Build Design ONLY for LC_LC */}
//         {linkDesign && adapterType === "LC_LC" && !connectionType && (
//           <Question title="Choose Build Design">
//             <Option
//               label="Plug & Go"
//               selected={connectionType === "plug_and_go"}
//               onClick={() => setValue("connectionType", "plug_and_go")}
//             />
//             <Option
//               label="Patch & Go"
//               selected={connectionType === "patch_and_go"}
//               onClick={() => setValue("connectionType", "patch_and_go")}
//             />
//             <Option
//               label="Splice & Go"
//               selected={connectionType === "splice_and_go"}
//               onClick={() => setValue("connectionType", "splice_and_go")}
//             />
//             <BackButton onClick={() => resetStep(3)} />
//           </Question>
//         )}

//         {/* STEP 5: Color Code for ALL */}
//         {/* COLOR CODE STEP */}
// {(
//   // For LC-LC: show only after connectionType (build design) is selected
//   (adapterType === "LC_LC" && connectionType && !colorCode) ||
//   // For MPO_LC and MPO_MPO: show after linkDesign is selected (no build design)
//   ((adapterType === "MPO_LC" || adapterType === "MPO_MPO") && linkDesign && !colorCode)
// ) && (
//   <Question title="Choose Color Code">
//     <Option
//       label="TIA"
//       selected={colorCode === "TIA"}
//       onClick={() => setValue("colorCode", "TIA")}
//     />
//     <Option
//       label="DIN"
//       selected={colorCode === "DIN"}
//       onClick={() => setValue("colorCode", "DIN")}
//     />
//     <BackButton
//       onClick={() =>
//         adapterType === "LC_LC" ? resetStep(4) : resetStep(3)
//       }
//     />
//   </Question>
// )}


//         {/* SUBMIT */}
//         {linkDesign && colorCode && (
//           <button
//             type="submit"
//             className="w-full py-3 mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md transition"
//           >
//             Save Configuration
//           </button>
//         )}
//       </form>
//     </div>
//   );
// }

// /* ================= UI ================= */

// function Question({
//   title,
//   children,
// }: {
//   title: string;
//   children: React.ReactNode;
// }) {
//   return (
//     <div className="space-y-4">
//       <h3 className="font-semibold text-gray-700 text-lg">{title}</h3>
//       <div className="grid gap-3">{children}</div>
//     </div>
//   );
// }

// function Option({
//   label,
//   onClick,
//   selected = false,
// }: {
//   label: string;
//   onClick: () => void;
//   selected?: boolean;
// }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className={`w-full rounded-lg border px-4 py-3 text-left transition
//         ${selected ? "bg-indigo-100 border-indigo-500" : "bg-white border-gray-300"}
//         hover:bg-indigo-50`}
//     >
//       {label}
//     </button>
//   );
// }

// function BackButton({ onClick }: { onClick: () => void }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="text-indigo-600 hover:underline text-sm mt-2"
//     >
//       ← Back
//     </button>
//   );
// }

"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import api from "@/utils/axios";
/* ================= TYPES ================= */

type AdapterType = "LC_LC" | "MPO_LC" | "MPO_MPO";
type FiberType = "single_mode" | "multimode";
type PolarityOption = "NS" | "AS" | "NP" | "AP" | "R1";

type PermanentLinkDesign =
  | "6x6_duplex"
  | "12x12_duplex"
  | "24x24_duplex"
  | "3xMPO_12xDuplex"
  | "6xMPO_24xDuplex"
  | "6xMPO_6xMPO"
  | "12xMPO_12xMPO"
  | "24xMPO_24xMPO";

type ConnectionType = "plug_and_go" | "patch_and_go" | "splice_and_go";
type ColorCode = "TIA" | "DIN";
type PermanentLinkModel = {
  adapterType?: AdapterType;
  fiberType?: FiberType;
  linkDesign?: PermanentLinkDesign;
  connectionType?: ConnectionType | null;
  colorCode?: ColorCode;
  linkLength?: number;
  polarity?: PolarityOption;
};
const POLARITY_OUTPUT_MAP: Record<
  AdapterType,
  Partial<Record<PolarityOption, string>>
> = {
  LC_LC: {
    AS: "A-A / B-B, flipped",
    AP: "A-A / B-B, flipped",
    NS: "A-B / B-A, straight",
    NP: "A-B / B-A, straight",
  },
  MPO_LC: {
    AS: "Polarity A straight",
    AP: "Polarity A straight",
    NS: "Polarity A, pair flipped",
    NP: "Polarity A straight",
  },
  MPO_MPO: {
    AS: "Polarity A",
    AP: "Polarity A",
    NS: "Polarity B",
    NP: "Polarity B",
  },
};


/* ================= RACK NAMES ================= */



/* ================= COMPONENT ================= */

export default function PermanentLinkDesign() {
  const { register, setValue, watch, handleSubmit } =
    useForm<PermanentLinkModel>({
      defaultValues: {
        adapterType: undefined,
        fiberType: undefined,
        linkDesign: undefined,
        connectionType: undefined,
        colorCode: undefined,
      
      },
    });

  const adapterType = watch("adapterType");
  const fiberType = watch("fiberType");
  const linkDesign = watch("linkDesign");
  const connectionType = watch("connectionType");
  const colorCode = watch("colorCode");
  const polarity = watch("polarity");


  const [currentStep, setCurrentStep] = useState(1);

 

// const onSubmit = async (data: PermanentLinkModel) => {
//   const filteredData: Partial<PermanentLinkModel> = Object.fromEntries(
//     Object.entries(data).filter(([_, value]) => value !== undefined)
//   );

//   console.log("Selected Configuration:", filteredData);

//   try {
//     const res = await api.post(
//       "/api/pre-termed-connection",
//       filteredData
//     );

//     if (res.data.success) {
//       alert("Configuration Saved!");
//       console.log("Saved data from backend:", res.data.data);
//     } else {
//       alert("Failed to save configuration: " + res.data.error);
//     }
//   } catch (error: any) {
//     console.error("Axios error:", error);
//     alert(
//       error?.response?.data?.error ||
//       "Error saving configuration"
//     );
//   }
// };

const onSubmit = async (data: PermanentLinkModel) => {
  const normalizedData: Partial<PermanentLinkModel> = {
    ...data,
    connectionType:
      data.adapterType === "LC_LC"
        ? data.connectionType
        : null, // 👈 force null for MPO_LC & MPO_MPO
  };

  const filteredData = Object.fromEntries(
    Object.entries(normalizedData).filter(
      ([_, value]) => value !== undefined
    )
  );

  console.log("Selected Configuration:", filteredData);

  try {
    const res = await api.post(
      "/api/pre-termed-connection",
      filteredData
    );

    if (res.data.success) {
      alert("Configuration Saved!");
      console.log("Saved data from backend:", res.data.data);
    } else {
      alert("Failed to save configuration: " + res.data.error);
    }
  } catch (error: any) {
    console.error("Axios error:", error);
    alert(
      error?.response?.data?.error ||
      "Error saving configuration"
    );
  }
};

  const goBack = () => setCurrentStep((prev) => Math.max(prev - 1, 1));
  const goNext = () => setCurrentStep((prev) => prev + 1);

  return (
    <div className="fixed inset-0 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8 space-y-8 relative z-50 border border-gray-200"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800">
          Permanent Link Configuration
        </h2>

        {/* REGISTER FIELDS */}
        <input {...register("adapterType")} type="hidden" />
        <input {...register("fiberType")} type="hidden" />
        <input {...register("linkDesign")} type="hidden" />
        <input {...register("connectionType")} type="hidden" />
        <input {...register("colorCode")} type="hidden" />
        <input {...register("polarity")} type="hidden" />


        {/* STEP 1: Adapter Type */}
        {currentStep === 1 && (
          <Question title="Select Adapter Type">
            <Option
              label="LC to LC"
              selected={adapterType === "LC_LC"}
              onClick={() => {
                setValue("adapterType", "LC_LC");
                goNext();
              }}
            />
            <Option
              label="MPO to LC"
              selected={adapterType === "MPO_LC"}
              onClick={() => {
                setValue("adapterType", "MPO_LC");
                goNext();
              }}
            />
            <Option
              label="MPO to MPO"
              selected={adapterType === "MPO_MPO"}
              onClick={() => {
                setValue("adapterType", "MPO_MPO");
                goNext();
              }}
            />
          </Question>
        )}

        {/* STEP 2: Fiber Type */}
        {currentStep === 2 && adapterType && (
          <Question title="Select Fiber Type">
            <Option
              label="Single Mode"
              selected={fiberType === "single_mode"}
              onClick={() => {
                setValue("fiberType", "single_mode");
                goNext();
              }}
            />
            <Option
              label="Multimode"
              selected={fiberType === "multimode"}
              onClick={() => {
                setValue("fiberType", "multimode");
                goNext();
              }}
            />
            <BackButton onClick={goBack} />
          </Question>
        )}

        {/* STEP 3: Permanent Link Design */}
        {currentStep === 3 && adapterType && fiberType && (
          <Question title="Choose Preferred Permanent Link Design">
            {adapterType === "LC_LC" && (
              <>
                <Option
                  label="6× Duplex → 6× Duplex"
                  selected={linkDesign === "6x6_duplex"}
                  onClick={() => {
                    setValue("linkDesign", "6x6_duplex");
                    goNext();
                  }}
                />
                <Option
                  label="12× Duplex → 12× Duplex"
                  selected={linkDesign === "12x12_duplex"}
                  onClick={() => {
                    setValue("linkDesign", "12x12_duplex");
                    goNext();
                  }}
                />
                <Option
                  label="24× Duplex → 24× Duplex"
                  selected={linkDesign === "24x24_duplex"}
                  onClick={() => {
                    setValue("linkDesign", "24x24_duplex");
                    goNext();
                  }}
                />
              </>
            )}
            {adapterType === "MPO_LC" && (
              <>
                <Option
                  label="3× MPO → 12× Duplex"
                  selected={linkDesign === "3xMPO_12xDuplex"}
                  onClick={() => {
                    setValue("linkDesign", "3xMPO_12xDuplex");
                    goNext();
                  }}
                />
                <Option
                  label="6× MPO → 24× Duplex"
                  selected={linkDesign === "6xMPO_24xDuplex"}
                  onClick={() => {
                    setValue("linkDesign", "6xMPO_24xDuplex");
                    goNext();
                  }}
                />
              </>
            )}
            {adapterType === "MPO_MPO" && (
              <>
                <Option
                  label="6× MPO → 6× MPO"
                  selected={linkDesign === "6xMPO_6xMPO"}
                  onClick={() => {
                    setValue("linkDesign", "6xMPO_6xMPO");
                    goNext();
                  }}
                />
                <Option
                  label="12× MPO → 12× MPO"
                  selected={linkDesign === "12xMPO_12xMPO"}
                  onClick={() => {
                    setValue("linkDesign", "12xMPO_12xMPO");
                    goNext();
                  }}
                />
                <Option
                  label="24× MPO → 24× MPO"
                  selected={linkDesign === "24xMPO_24xMPO"}
                  onClick={() => {
                    setValue("linkDesign", "24xMPO_24xMPO");
                    goNext();
                  }}
                />
              </>
            )}
            <BackButton onClick={goBack} />
          </Question>
        )}

        {/* STEP 4: Build Design ONLY for LC_LC */}
        {currentStep === 4 && adapterType === "LC_LC" && linkDesign && (
          <Question title="Choose Build Design">
            <Option
              label="Plug & Go"
              selected={connectionType === "plug_and_go"}
              onClick={() => {
                setValue("connectionType", "plug_and_go");
                goNext();
              }}
            />
            <Option
              label="Patch & Go"
              selected={connectionType === "patch_and_go"}
              onClick={() => {
                setValue("connectionType", "patch_and_go");
                goNext();
              }}
            />
            <Option
              label="Splice & Go"
              selected={connectionType === "splice_and_go"}
              onClick={() => {
                setValue("connectionType", "splice_and_go");
                goNext();
              }}
            />
            <BackButton onClick={goBack} />
          </Question>
        )}

        {/* STEP 4 or 5: Color Code */}
        {currentStep === (adapterType === "LC_LC" ? 5 : 4) && (
          <Question title="Choose Color Code">
            <Option
              label="TIA"
              selected={colorCode === "TIA"}
              onClick={() => {
                setValue("colorCode", "TIA");
                goNext();
              }}
            />
            <Option
              label="DIN"
              selected={colorCode === "DIN"}
              onClick={() => {
                setValue("colorCode", "DIN");
                goNext();
              }}
            />
            <BackButton onClick={goBack} />
          </Question>
        )}

        {/* STEP 5 or 6: Rack Statement */}
        {currentStep === (adapterType === "LC_LC" ? 6 : 5) && colorCode && (
  <Question title="Below are the names provided to the racks, please consider them for your reference">
    <Statement label="IDF/MMR (Intermediate Frame or Meet Me Room) as Rack A" />
    <Statement label="Customer Racks as Rack B" />
    
    <div className="flex justify-between mt-4">
      <BackButton onClick={goBack} />

      <button
  type="button" // always button so it doesn't submit yet
  onClick={goNext} // advance to next step
  className="ml-2 py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md transition"
>
  Next
</button>

    </div>
  </Question>
        )}
        {/* STEP: Specify Permanent Link Length */}
        {currentStep === (adapterType === "LC_LC" ? 7 : 6) && (
  <Question
    title={
      adapterType === "LC_LC"
        ? "You can specify the length of permanent link (in meters) between Rack A and Rack B"
        : adapterType === "MPO_LC"
        ? "Choose length for MTP Pro jumper of your permanent link between Rack A and Rack B"
        : "Choose length for MTP Pro jumper of your permanent link between Rack A and Rack B"
    }
  >
    {adapterType === "LC_LC" ? (
      // Input for LC-LC
      <input
        type="number"
        min={1}
        {...register("linkLength", { required: true })}
        placeholder="Enter length in meters"
        className="w-full rounded-lg border px-4 py-3 text-gray-700 border-gray-300"
      />
    ) : (
      // Dropdown for MPO-LC and MPO-MPO
      <select
        {...register("linkLength", { required: true })}
        className="w-full rounded-lg border px-4 py-3 text-gray-700 border-gray-300"
      >
        <option value="">Select length</option>
        {(adapterType === "MPO_LC"
          ? [5,7,10,12,15,17,20,22,25,27,30,32,35,37,40,42,45,47,50,60,70,80,90,100]
          : [5,7,10,12,15,17,20,22,25,27,30,32,35,37,40,42,45,47,50]
        ).map((len) => (
          <option key={len} value={len}>
            {len} m
          </option>
        ))}
      </select>
    )}
   <div className="flex justify-between mt-4">
  <BackButton onClick={goBack} />

  <button
    type="button"
    onClick={goNext}
    disabled={!watch("linkLength")}
    className="ml-2 py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md transition disabled:opacity-50"
  >
    Next
  </button>
</div>

  </Question>
        )}
          {/* STEP: Specify Polarity of module */}
        {currentStep === (adapterType === "LC_LC" ? 8:7) && (

  <Question title="Please specify the polarity of the module/cassette already existing in the MMR / IDF">
    <select
      className="w-full border rounded-lg px-4 py-2"
      value={polarity || ""}
      onChange={(e) =>
        setValue("polarity", e.target.value as PolarityOption)
      }
    >
      <option value="" disabled>
        Select polarity
      </option>
      <option value="NS">NS polarity</option>
      <option value="AS">AS polarity</option>
      <option value="NP">NP polarity</option>
      <option value="AP">AP polarity</option>
      <option value="R1">R1 polarity</option>
    </select>

    {polarity && POLARITY_OUTPUT_MAP[adapterType!]?.[polarity] && (
      <div className="mt-4 p-4 bg-slate-50 border rounded-lg text-sm">
        <p className="font-semibold text-slate-700">
          {adapterType === "MPO_MPO"
            ? "Optipack Trunk"
            : "Optipack Harness"}{" "}
          of polarity{" "}
          <span className="text-indigo-600 font-bold">
            {POLARITY_OUTPUT_MAP[adapterType!][polarity]}
          </span>{" "}
          will be used to create permanent link between IDF and customer racks.
        </p>
      </div>
    )}

    <div className="flex justify-between mt-6">
      <BackButton onClick={goBack} />
    
    </div>
  </Question>
)}

     
        {/* SUBMIT */}
        {currentStep === (adapterType === "LC_LC" ? 8 : 7) && (
          <button
            type="submit"
            className="w-full py-3 mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md transition"
          >
            Save Configuration
          </button>
        )}
      </form>
    </div>
  );
}

/* ================= UI ================= */

function Question({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-gray-700 text-lg">{title}</h3>
      <div className="grid gap-3">{children}</div>
    </div>
  );
}

function Option({
  label,
  onClick,
  selected = false,
}: {
  label: string;
  onClick: () => void;
  selected?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-lg border px-4 py-3 text-left transition
        ${selected ? "bg-indigo-100 border-indigo-500" : "bg-white border-gray-300"}
        hover:bg-indigo-50`}
    >
      {label}
    </button>
  );
}

function Statement({ label }: { label: string }) {
  return (
    <div
      className="w-full rounded-lg border px-4 py-3 text-left bg-gray-50 border-gray-300 text-gray-700"
    >
      {label}
    </div>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-indigo-600 hover:underline text-sm mt-2"
    >
      ← Back
    </button>
  );
}

