const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const dropDownSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    displayName: {
      type: String,
      required: true,
    },
  },
  {
    toJSON: {
      virtuals: true,
      transform: (doc, ret) => {
        delete ret._id;
        delete ret.id;
        delete ret.__v;
        return ret;
      },
    },
    toObject: {
      virtuals: true,
      transform: (doc, ret) => {
        delete ret._id;
        delete ret.id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

const DropDowns = mongoose.model("Dropdowns", dropDownSchema);

module.exports = DropDowns;
