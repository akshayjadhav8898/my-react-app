const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const vendorSchema = new Schema(
  {
    vendorName: { type: String, default: null },
    vendorManager: { type: String, default: null },
    vendorCategory: { type: String, default: null },
    vendorType: { type: String, default: null },
    ownerName: { type: String, default: null },
    ownerContactNumber: { type: String, default: null },
    contactNumber: { type: String, default: null },
    email: { type: String, default: null },
    address: { type: String, default: null },
    pan: { type: String, default: null },
    panFile: { type: String, default: null },
    gst: { type: String, default: null },
    gstFile: { type: String, default: null },
    bankDetails: { type: String, default: null },
    bankName: { type: String, default: null },
    bankAccountNumber: { type: String, default: null },
    ifscCode: { type: String, default: null },
    beneficiaryName: { type: String, default: null },
    msme: { type: String, default: null },
    bankDetailsFile: { type: String, default: null },
    approved: { type: Boolean, default: false },
    createdBy: { type: String, default: null },
    updatedBy: { type: String, default: null },
  },
  { timestamps: true }
);

const Vendor = mongoose.model("Vendor", vendorSchema);

module.exports = Vendor;
