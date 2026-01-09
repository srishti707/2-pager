const CustomerEnquiry = require("../models/CustomerEnquiry");
const { generateExcelFromDB } = require("../utils/enquiryExcel");

/**
 * @desc    Create new customer enquiry
 * @route   POST /api/customer-enquiries
 */
const createCustomerEnquiry = async (req, res) => {
  try {
    const customerEnquiry = await CustomerEnquiry.create(req.body);
    // Generate Excel after creating entry
    await generateExcelFromDB();
    res.status(201).json({
      success: true,
      data: customerEnquiry,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc    Get all customer enquiries
 * @route   GET /api/customer-enquiries
 */
const getAllCustomerEnquiries = async (req, res) => {
  try {
    const enquiries = await CustomerEnquiry.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: enquiries.length,
      data: enquiries,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc    Get single customer enquiry by ID
 * @route   GET /api/customer-enquiries/:id
 */
const getCustomerEnquiryById = async (req, res) => {
  try {
    const enquiry = await CustomerEnquiry.findById(req.params.id);

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Customer enquiry not found",
      });
    }

    res.status(200).json({
      success: true,
      data: enquiry,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid ID",
    });
  }
};

/**
 * @desc    Update customer enquiry
 * @route   PUT /api/customer-enquiries/:id
 */
const updateCustomerEnquiry = async (req, res) => {
  try {
    const enquiry = await CustomerEnquiry.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Customer enquiry not found",
      });
    }

    // Generate Excel after updating entry
    await generateExcelFromDB();

    res.status(200).json({
      success: true,
      data: enquiry,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc    Delete customer enquiry
 * @route   DELETE /api/customer-enquiries/:id
 */
const deleteCustomerEnquiry = async (req, res) => {
  try {
    const enquiry = await CustomerEnquiry.findByIdAndDelete(req.params.id);

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Customer enquiry not found",
      });
    }

    // Generate Excel after deletion
    await generateExcelFromDB();

    res.status(200).json({
      success: true,
      message: "Customer enquiry deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid ID",
    });
  }
};

module.exports = {
  createCustomerEnquiry,
  getAllCustomerEnquiries,
  getCustomerEnquiryById,
  updateCustomerEnquiry,
  deleteCustomerEnquiry,
};
