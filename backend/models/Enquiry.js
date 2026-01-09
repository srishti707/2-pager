const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema(
  {
  
    no_of_racks: {
      type: Number,
      required: true,
      min: 1,
    },

    No_of_fiber: {
      type: String, // comes from dropdown
      required: true,
    },
    distance_idf_rack: {
      type: Number,
      required: true,
      min: 0, // distance in meters, can be zero if same room
    },

    fiber_type: {
      type: String, // Singlemode / Multimode
      required: true,
      enum: ["SingleMode", "MultiMode"],
    },

    multimode_type: {
      type: String, // OM2 / OM3 / OM4
      enum: ["OM2", "OM3", "OM4",""],
      required: function () {
        return this.fiber_type === "MultiMode";
      },
    },

    cable_type: {
      type: String,
      required: true,
    },
    // connector_type:{
    //   type: String,
    //   required: true,
    //   enum: ["UPC", "APC"],
    // },
    connector_type: {
  type: String,
  required: function () {
    return this.fiber_type?.toLowerCase().includes("single");
  },
  default: null,
},

    
    solution: {
  type: Object,
}
  },
  {
    timestamps: true, // createdAt, updatedAt
  }
);

const Enquiry = mongoose.model("Enquiry", enquirySchema);

module.exports = Enquiry;
