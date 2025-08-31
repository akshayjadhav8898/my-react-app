const mongoose = require("mongoose");

const btnAccessSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    permissions: {
      print: {
        type: Boolean,
        default: false,
      },
      download: {
        type: Boolean,
        default: false,
      },
    },
  },
  { timestamps: true }
);

const BtnAccess = mongoose.model("BtnAccess", btnAccessSchema);

module.exports = BtnAccess;
