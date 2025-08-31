const mongoose = require("mongoose");

const vendorCategorySchema = new mongoose.Schema(
  {
    name: { type: String },
    options: [{ type: mongoose.Schema.Types.Mixed }],
  },
  {
    toJSON: {
      virtuals: true,
      transform: (doc, ret) => {
        ret.displayName = ret.name;
        return ret;
      },
    },
    toObject: {
      virtuals: true,
      transform: (doc, ret) => {
        ret.displayName = ret.name;
        return ret;
      },
    },
  }
);

module.exports = mongoose.model("VendorCategory", vendorCategorySchema);
