const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const googleFormSchema = new Schema(
  {
    formName: {
      type: String,
      required: true,
    },
    formUrl: {
      type: String,
      required: true,
    },
  }
  //   {
  //     toJSON: {
  //       virtuals: true,
  //       transform: (doc, ret) => {
  //         delete ret._id;
  //         delete ret.id;
  //         delete ret.__v;
  //         return ret;
  //       },
  //     },
  //     toObject: {
  //       virtuals: true,
  //       transform: (doc, ret) => {
  //         delete ret._id;
  //         delete ret.id;
  //         delete ret.__v;
  //         return ret;
  //       },
  //     },
  //   }
);

const googleForms = mongoose.model("googleForms", googleFormSchema);

module.exports = googleForms;
