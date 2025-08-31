const mongoose = require("mongoose");

const vendorMouLogsSchema = new mongoose.Schema(
  {
    vendorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor",
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    record: {
      type: mongoose.Schema.Types.Mixed,
    },
  },
  { timestamps: true }
);

const VendorMouLogs = mongoose.model("VendorMouLogs", vendorMouLogsSchema);

module.exports = VendorMouLogs;
