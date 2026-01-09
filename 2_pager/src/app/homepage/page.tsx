"use client";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

import { fiberCount } from "@/utils/options/FiberCount";
import { fiberType } from "@/utils/options/FiberType";
import { cableType } from "@/utils/options/CableType";
import { MultiModeType } from "@/utils/options/MultiModeType";
import { useRouter } from "next/navigation";
import { connectorType } from "@/utils/options/ConnectorType";

function Page() {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm();
const router=useRouter();
  const selectedFiberType = watch("fiber_type");

  useEffect(() => {
    if (!selectedFiberType?.toLowerCase().includes("multi")) {
      setValue("multimode_type", null);
    }
  }, [selectedFiberType, setValue]);

  useEffect(() => {
    if (!selectedFiberType?.toLowerCase().includes("single")) {
      setValue("connector_type", null);
    }
  }, [selectedFiberType, setValue]);

  // async function handleSaveAndNext(data: any) {
  //   try {
  //     console.log(data);
  //     router.push("/additionalDetails")
  //   } catch (error) {}
  // }
  async function handleSaveAndNext(data: any) {
    try {
      localStorage.setItem("enquiryFormData", JSON.stringify(data));
      console.log("data",data)
      router.push("/additionalDetails");
    } catch (error) {
      console.error(error);
    }
  }
  
  return (
    <div className="w-full h-full flex flex-col">
  
      {/* Form */}
      <form onSubmit={handleSubmit(handleSaveAndNext)}>
        <div className="max-w-3xl mx-auto mt-12 bg-white shadow-lg border border-gray-200 rounded-xl p-8 space-y-6">

          {/* Racks */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Number of Customer Racks
            </label>
            <input
              type="number"
              min={1}
              className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none"
              placeholder="Total racks in data center"
              {...register("no_of_racks", { required: true })}
            />
          </div>

          {/* Fiber Count */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Number of Fibers Required(in each customer Rack)
            </label>
            <select
              defaultValue=""
              className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none"
              {...register("No_of_fiber", { required: true })}
            >
              <option value="" disabled>
                Choose below
              </option>
              {fiberCount.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          
           {/* Distance Between IDF and Rack */}
           <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Distance Between IDF and Customer Racks (in meters)
            </label>
            <input
              type="number"
              min={1}
              placeholder="Enter distance in meters"
              className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none"
              {...register("distance_idf_rack", { required: "Please enter distance" })}
            />
            {/* {errors.distance_idf_rack && (
              <span className="text-red-500 text-sm">{errors.distance_idf_rack.message}</span>
            )} */}
          </div>
          {/* Fiber Type */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Fiber Type
            </label>
            <select
              defaultValue=""
              className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none"
              {...register("fiber_type", { required: true })}
            >
              <option value="" disabled>
                Choose below
              </option>

              {fiberType.map((item) => (
                <option
                  key={item}
                  value={item}
                  className={
                    item.toLowerCase().includes("single")
                      ? "bg-yellow-400 text-white"
                      : item.toLowerCase().includes("multi")
                      ? "bg-fuchsia-600 text-white"
                      : ""
                  }
                >
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* CONDITIONAL MULTIMODE TYPE */}
          {selectedFiberType?.toLowerCase().includes("multi") && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Multimode Fiber Type
              </label>
              <select
                defaultValue=""
                className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none"
                {...register("multimode_type", {
                  required: "Please select multimode fiber type",
                })}
              >
                <option value="" disabled>
                  Choose below
                </option>
                {MultiModeType.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          )}

            {/* <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Connector Type
            </label>
            <select
              defaultValue=""
              className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none"
              {...register("connector_type", { required: true })}
            >
              <option value="" disabled>
                Choose below
              </option>
              {connectorType.map((item) => (
                <option key={item} value={item}   className={
                  item.toLowerCase().includes("upc")
                    ? "bg-[#2563EB] text-white hover:bg-yellow-400"
                    : item.toLowerCase().includes("apc")
                    ? "bg-[#16A34A] text-white  hover:bg-yellow-400"
                    : "bg-white "
                }
              >
                  {item}
                </option>
              ))}
            </select>
          </div> */}

              {/* connector type */}
              {selectedFiberType?.toLowerCase().includes("single") && (
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-1">
      Connector Type
    </label>
    <select
      defaultValue=""
      className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none"
      {...register("connector_type", {
        required: "Connector type is required for Single Mode",
      })}
    >
      <option value="" disabled>
        Choose below
      </option>

      {connectorType.map((item) => (
        <option
          key={item}
          value={item}
          className={
            item.toLowerCase().includes("upc")
              ? "bg-[#2563EB] text-white"
              : item.toLowerCase().includes("apc")
              ? "bg-[#16A34A] text-white"
              : ""
          }
        >
          {item}
        </option>
      ))}
    </select>
  </div>
)}



          {/* Cable Type */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Cable Type
            </label>
            <select
              defaultValue=""
              className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none"
              {...register("cable_type", { required: true })}
            >
              <option value="" disabled>
                Choose below
              </option>
              {cableType.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Button */}
          <div className="pt-4">
            <button
              type="submit"
           
              className="bg-blue-800 hover:bg-blue-900 text-white font-semibold px-8 py-3 rounded-md transition"
            >
              Save & Next →
            </button>
          </div>
        </div>
      </form>
    
    </div>
  );
}

export default Page;
