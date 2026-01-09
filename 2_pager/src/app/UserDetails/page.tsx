"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { fiberCount } from "@/utils/options/FiberCount";

function Page() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const router = useRouter();

  async function handleSaveAndNext(data: any) {
    try {
      localStorage.setItem("customerRackData", JSON.stringify(data));
      console.log("data", data);
      router.push("/additionalDetails");
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="w-full h-full flex flex-col">
      <form onSubmit={handleSubmit(handleSaveAndNext)}>
        <div className="max-w-2xl mx-auto mt-12 bg-white shadow-lg border border-gray-200 rounded-xl p-8 space-y-6">
          
          {/* Number of Customer Racks */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Number of Customer Racks
            </label>
            <input
              type="number"
              min={1}
              placeholder="Enter number of customer racks"
              className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none"
              {...register("customer_racks", { required: "Please enter number of racks" })}
            />
            {/* {errors.customer_racks && (
              <span className="text-red-500 text-sm">{errors.customer_racks.message}</span>
            )} */}
          </div>

          {/* Number of Fibers per Rack */}
          <div>
  <label className="block text-sm font-semibold text-gray-700 mb-1">
    Number of Fibers per Rack
  </label>

  <select
    defaultValue=""
    className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none"
    {...register("fibers_per_rack", { required: true })}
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

  {/* Optional error */}
  {/* {errors.fibers_per_rack && (
    <span className="text-red-500 text-sm">
      {errors.fibers_per_rack.message}
    </span>
  )} */}
</div>


          {/* Distance Between IDF and Rack */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Distance Between IDF and Rack (in meters)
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

          {/* Submit Button */}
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

