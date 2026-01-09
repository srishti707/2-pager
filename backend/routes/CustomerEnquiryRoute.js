const express = require("express");
const {
  createCustomerEnquiry,
  getAllCustomerEnquiries,
  getCustomerEnquiryById,
  updateCustomerEnquiry,
  deleteCustomerEnquiry,
} = require("../controllers/CustomerEnquiryController");

const router = express.Router();

// Create new customer enquiry
router.post("/", createCustomerEnquiry);

// Get all customer enquiries
router.get("/", getAllCustomerEnquiries);

// Get single customer enquiry by ID
router.get("/:id", getCustomerEnquiryById);

// Update customer enquiry
router.put("/:id", updateCustomerEnquiry);

// Delete customer enquiry
router.delete("/:id", deleteCustomerEnquiry);

module.exports = router;
