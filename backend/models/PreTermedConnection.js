const mongoose = require("mongoose");

const PreTermedConnectionSchema = new mongoose.Schema(
  {
    adapterType: {
      type: String,
      enum: ["LC_LC", "MPO_LC", "MPO_MPO"],
      required: true,
    },

    fiberType: {
      type: String,
      enum: ["single_mode", "multimode"],
      required: true,
    },

    linkDesign: {
      type: String,
      enum: [
        "6x6_duplex",
        "12x12_duplex",
        "24x24_duplex",
        "3xMPO_12xDuplex",
        "6xMPO_24xDuplex",
        "6xMPO_6xMPO",
        "12xMPO_12xMPO",
        "24xMPO_24xMPO",
      ],
      required: true,
    },

    // Only required for LC-LC
    connectionType: {
      type: String,
      enum: ["plug_and_go", "patch_and_go", "splice_and_go"],
      required: function () {
        return this.adapterType === "LC_LC";
      },
    },

    colorCode: {
      type: String,
      enum: ["TIA", "DIN"],
      required: true,
    },

    linkLength: {
      type: Number,
      required: true,
      min: 1,
    },

    polarity: {
      type: String,
      enum: ["NS", "AS", "NP", "AP", "R1"],
      required: true,
    },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.PreTermedConnection ||
  mongoose.model("PreTermedConnection", PreTermedConnectionSchema);
