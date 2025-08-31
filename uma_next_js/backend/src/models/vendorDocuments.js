const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const vendorDocumentSchema = new Schema({
  documentName: {
    type: String,
    required: true,
  },
  documentFile: {
    type: String,
    required: true,
  },
  vendorId: {
    type: Schema.Types.ObjectId,
    ref: "Vendor",
    required: true,
    select: false,
  },
  CreatedAt: { type: Date, default: Date.now },
});

const VendorDocuments = mongoose.model("VendorDocuments", vendorDocumentSchema);

module.exports = VendorDocuments;
