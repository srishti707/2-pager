const mongoose = require("mongoose");

const customerEnquirySchema = new mongoose.Schema(
  {
    customer_racks: {
      type: Number,
      required: true,
      min: 1,
    },

    fibers_per_rack: {
      type: Number,
      required: true,
      min: 1,
    },

    distance_idf_rack: {
      type: Number,
      required: true,
      min: 0, // distance in meters, can be zero if same room
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt fields
  }
);

const CustomerEnquiry = mongoose.model("CustomerEnquiry", customerEnquirySchema);

module.exports = CustomerEnquiry;
