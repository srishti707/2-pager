
"use client";

import api from "@/utils/axios";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import {
  Server,
  Cable,
  Layers,
  Package,
  CheckCircle2,
  TrendingUp,
  FileText,
} from "lucide-react";

export default function Page() {
  const params = useParams();
  const enquiryId = params.enquiryId as string;

  const [enquiry, setEnquiry] = useState<any>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  async function fetchEnquiryData() {
    const res = await api.get(`/api/enquiries/${enquiryId}`);
    setEnquiry(res.data.data);
  }

  useEffect(() => {
    if (enquiryId) fetchEnquiryData();
  }, [enquiryId]);

  if (!enquiry) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-12 w-12 border-4 border-[#2F5597] border-t-transparent rounded-full" />
      </div>
    );
  }

  const solutions = enquiry.solution?.solutions || [];
  const solution = solutions[selectedIndex];

  /* -------------------- BUILD BOM -------------------- */

  const cableRow = {
    serialNo: 1,
    materialId: solution.cableSolution.partNumber,
    partNumber: solution.cableSolution.partCode,
    description: solution.cableSolution.description,
    perRackQty: solution.cableSolution.lengthPerRack,
    totalQty: solution.cableSolution.totalLength,
  };

  const spliceRows =
    solution.spliceSolution.items.map((item: any, idx: number) => ({
      serialNo: idx + 2,
      materialId: item.materialId,
      partNumber: item.partNumber,
      description: item.description,
      perRackQty: solution.perRackSolution[idx]?.quantity ?? 0,
      totalQty: solution.totalSolution[idx]?.quantity ?? 0,
    })) || [];

  const bomRows = [cableRow, ...spliceRows];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-[#2F5597] rounded-lg">
            <FileText className="text-white" />
          </div>
          <h1 className="text-3xl font-bold">Fiber Solution BOM</h1>
        </div>

        {/* Overview */}
        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h2 className="flex items-center gap-2 font-semibold mb-4">
            <TrendingUp className="text-[#2F5597]" />
            Enquiry Overview
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Info label="Racks" value={enquiry.no_of_racks} icon={Server} />
            <Info
              label="Fibers / Rack"
              value={enquiry.No_of_fiber}
              icon={Cable}
            />
            <Info
              label="Fiber Type"
              value={
                enquiry.fiber_type?.toLowerCase().includes("single")
                  ? `${enquiry.fiber_type} - ${enquiry.connector_type}`
                  : enquiry.fiber_type
              }
              icon={Layers}
            />

            <Info
              label="Cable Type"
              value={enquiry.cable_type}
              icon={Package}
            />
          </div>
        </div>

        {/* Solution Selector */}
        <div className="flex gap-4 mb-6">
          {solutions.map((s: any, i: number) => (
            <button
              key={i}
              onClick={() => setSelectedIndex(i)}
              className={`px-6 py-2 rounded-full font-semibold border transition ${
                selectedIndex === i ? "bg-[#2F5597] text-white" : "bg-white"
              }`}
            >
              {s.cassetteCapacity} SOLUTION
            </button>
          ))}
        </div>

        {/* BOM Table */}
        <div className="bg-white rounded-xl shadow border overflow-hidden">
          <div className="bg-gradient-to-r from-[#2F5597] to-blue-950 p-4 flex items-center gap-3">
            <CheckCircle2 className="text-white" />
            <div>
              <h2 className="text-white font-bold text-xl">
                {solution.cassetteCapacity} SOLUTION – Bill of Materials
              </h2>
              <p className="text-blue-100 text-sm">Cable + Splice Components</p>
            </div>
          </div>

          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <TH>S.No</TH>
                <TH>Material ID</TH>
                <TH>Part Code</TH>
                <TH>Description</TH>
                <TH center>Qty / Rack</TH>
                <TH center>Total Qty</TH>
              </tr>
            </thead>
            <tbody className="divide-y">
              {bomRows.map((row: any) => (
                <tr key={row.serialNo} className="hover:bg-blue-50">
                  <TD center>{row.serialNo}</TD>
                  <TD>{row.materialId}</TD>
                  <TD>{row.partNumber}</TD>
                  <TD>{row.description}</TD>
                  <TD center>
                    <Badge>{row.perRackQty}</Badge>
                  </TD>
                  <TD center>
                    <Badge>{row.totalQty}</Badge>
                  </TD>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ---------------- COMPONENTS ---------------- */

function Info({ label, value, icon: Icon }: any) {
  return (
    <div className="bg-gray-50 rounded-lg p-4 border">
      <div className="flex items-center gap-2 mb-1">
        <Icon className="w-4 h-4 text-[#2F5597]" />
        <p className="text-sm text-gray-600">{label}</p>
      </div>
      <p className="text-lg font-bold">{value}</p>
    </div>
  );
}

function TH({ children, center = false }: any) {
  return (
    <th
      className={`px-4 py-3 text-sm font-semibold ${
        center ? "text-center" : "text-left"
      }`}
    >
      {children}
    </th>
  );
}

function TD({ children, center = false }: any) {
  return (
    <td className={`px-4 py-3 text-sm ${center ? "text-center" : "text-left"}`}>
      {children}
    </td>
  );
}

function Badge({ children }: any) {
  return (
    <span className="inline-flex px-3 py-1 bg-[#2F5597] text-white rounded-full text-sm font-semibold">
      {children}
    </span>
  );
}
