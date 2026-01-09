const ExcelJS = require("exceljs");
const path = require("path");
const Enquiry = require("../models/Enquiry");

const FILE_PATH = path.join(__dirname, "../exports/enquiries.xlsx");

async function generateExcelFromDB() {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Enquiries");

  // Define Excel columns (match schema exactly)
  worksheet.columns = [
    { header: "Enquiry ID", key: "_id", width: 30 },
    { header: "Name", key: "name", width: 20 },
    { header: "Organization Name", key: "organization_name", width: 25 },
    { header: "No of Racks", key: "no_of_racks", width: 15 },
    { header: "No of Fiber", key: "No_of_fiber", width: 15 },
    { header: "Fiber Type", key: "fiber_type", width: 15 },
    { header: "Multimode Type", key: "multimode_type", width: 18 },
    { header: "Cable Type", key: "cable_type", width: 20 },
    { header: "Created At", key: "createdAt", width: 22 },
    { header: "Updated At", key: "updatedAt", width: 22 },
  ];

  const enquiries = await Enquiry.find().lean();

  enquiries.forEach((enquiry) => {
    worksheet.addRow({
      _id: enquiry._id.toString(),
      name: enquiry.name,
      organization_name: enquiry.organization_name,
      no_of_racks: enquiry.no_of_racks,
      No_of_fiber: enquiry.No_of_fiber,
      fiber_type: enquiry.fiber_type,
      multimode_type: enquiry.multimode_type || "N/A",
      cable_type: enquiry.cable_type,
      createdAt: new Date(enquiry.createdAt).toLocaleString(),
      updatedAt: new Date(enquiry.updatedAt).toLocaleString(),
    });
  });

  // Optional: style header row
  worksheet.getRow(1).font = { bold: true };

  await workbook.xlsx.writeFile(FILE_PATH);
}

module.exports = {
  generateExcelFromDB,
  FILE_PATH,
};
