const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const VendorViewSchema = new Schema({
  // clientName: { type: String },
  searchQuery: { type: String },
  viewName: { type: String },
  filter: { type: Object, default: {} },
  visibleColumn: [String],
  CreatedAt: { type: Date, default: Date.now },
  UpdatedAt: { type: Date, default: Date.now },
});

const VendorView = mongoose.model("VendorView", VendorViewSchema);

module.exports = VendorView;
