const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const dropDownValuesSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    value: {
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

const DropDownsValues = mongoose.model("DropdownsValues", dropDownValuesSchema);

module.exports = DropDownsValues;
