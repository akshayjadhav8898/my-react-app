const mongoose = require("mongoose");

const vendorMouSchema = new mongoose.Schema(
  {
    vendorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor",
    },
    terms: {
      type: [String],
    },
    mouData: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
  },
  { timestamps: true }
);

const VendorMou = mongoose.model("VendorMou", vendorMouSchema);

module.exports = VendorMou;
