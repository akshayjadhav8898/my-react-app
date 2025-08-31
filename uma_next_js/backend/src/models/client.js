const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const clientSchema = new Schema({
  // clientName: { type: String },
  companyType: { type: String },
  companyName: { type: String },
  createdAt: { type: Date, default: Date.now },
  createdBy: { type: String, default: null },
  updatedAt: { type: Date, default: Date.now },
  updatedBy: { type: String, default: null },

  status: {
    type: String,
    default: null,
  },
  priority: {
    type: String,
    default: null,
  },
  pan: { type: String, default: null },
  panFile: { type: String, default: null },
  gst: { type: String, default: null },
  gstFile: { type: String, default: null },
  accountManager: { type: String, default: null },
  reference: { type: String, default: null },
  sheetIndex: {
    type: Number,
    default: null,
  },
  email: {
    type: String,
    default: null,
  },
  limit: { type: String, default: null },
  remark: { type: String, default: null },
  city: { type: String, default: null },
  state: { type: String, default: null },
  country: { type: String, default: null },
  paymentReminderWpNo: { type: Number, default: null },
  paymentReminderMail: { type: String, default: null },
  visibleColumn: { type: [String], default: null },
  followUpBy: { type: String, default: null },
  visitingCards: { type: [{ type: Schema.Types.Mixed }], default: [] },
  editHistory: [{ type: Schema.Types.ObjectId, ref: "User" }],
  address: [{ type: mongoose.Schema.Types.ObjectId, ref: "ClientAddress" }],
  contact: [{ type: mongoose.Schema.Types.ObjectId, ref: "ClientContact" }],
  tag: { type: String, default: null },
  birthDate: { type: Date, default: null },
  anniversary: { type: Date, default: null },
  showMou: { type: Boolean, default: true },
  showJobWorkMou: { type: Boolean, default: false },
  clientType: {
    type: String,
    default: null,
  },
  phoneNumber: { type: String },
  website: { type: String },
});

const Client = mongoose.model("Client", clientSchema);

module.exports = Client;
