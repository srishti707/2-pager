"use client";

import { useRouter } from "next/navigation";
import { Cable, Server, Plug } from "lucide-react";

export default function ConnectionTypePage() {
  const router = useRouter();

  const options = [
    {
      title: "Permanent Link",
      description: "MMR / IDF to Customer Racks",
      icon: Cable,
      path: "/PermanentLink",
    },
    {
      title: "Rack to Rack Connection",
      description: "Equipment to Equipment",
      icon: Server,
      path: "/RackToRack",
    },
    {
      title: "Port Extension",
      description: "Extend ports within racks",
      icon: Plug,
      path: "/PortExtension",
    },
  ];

  return (
    <div className="flex-1 flex items-center justify-center bg-white">
      <div className="max-w-6xl w-full px-6">
        <h1 className="text-3xl font-bold text-[#2F5597] text-center mb-10">
          Select the Connection Type for Your Enquiry
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {options.map((item) => {
            const Icon = item.icon;
            return (
                <button
                key={item.title}
                onClick={() => router.push(item.path)}
                className="
                  group bg-white border border-gray-200 rounded-2xl p-8 min-h-[220px]
                  shadow-md
                  hover:shadow-2xl hover:-translate-y-1 hover:border-gray-300 
                  transition-all duration-300 ease-out hover:bg-slate-50
                  text-left flex flex-col justify-between cursor-pointer
                "
              >
                <div>
                  <div className="flex items-center gap-5 mb-6">
                    <div
                      className="
                        p-4 rounded-xl bg-blue-100 text-blue-700
                        group-hover:bg-blue-700 group-hover:text-white
                        transition-colors duration-300
                      "
                    >
                      <Icon size={36} />
                    </div>
              
                    <h2 className="text-xl font-semibold text-gray-800">
                      {item.title}
                    </h2>
                  </div>
              
                  <p className="text-base text-gray-600">
                    {item.description}
                  </p>
                </div>
              </button>
              
            );
          })}
        </div>
      </div>
    </div>
  );
}
