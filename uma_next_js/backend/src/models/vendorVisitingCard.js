const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const vendorVisitingCardSchema = new Schema({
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

const VendorVisitingCard = mongoose.model("VendorVisitingCard", vendorVisitingCardSchema);

module.exports = VendorVisitingCard;
