const mongoose = require("mongoose");

const categoryTable = new mongoose.Schema({
  category: { type: String },
  budgetRange: { type: String },
  ref_Image: { type: String },
});

const mostSelected = new mongoose.Schema({
  SeriesNo: { type: String },
  Description: { type: String },
});

//
const clientPreferenceSchema = new mongoose.Schema(
  {
    type: {
      type: [String],
    },
    photos: {
      type: [String],
    },
    categoryTable: {
      type: [categoryTable],
    },
    mostSelected: { type: [mostSelected] },
    clientId: {
      type: mongoose.Schema.ObjectId,
      ref: "Client",
    },
  },
  { timestamps: true }
);

const ClientPreference = mongoose.model("ClientPreference", clientPreferenceSchema);
module.exports = ClientPreference;
