const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const mfgInstructionSchema = new Schema(
  {
    mod_Of_Sharing: {
      type: String,
    },
    instruction: {
      type: String,
    },
    remark: {
      type: String,
    },
    sep_Image_Req: {
      type: String,
    },
    pckgListFormat: {
      type: String,
    },
    documentFile: [{ type: mongoose.Schema.Types.Mixed }],

    clientId: {
      type: Schema.Types.ObjectId,
      ref: "Client",
      select: false,
    },
  }

  // {
  //   toJSON: {
  //     virtuals: true,
  //     transform: (doc, ret) => {
  //       delete ret._id;
  //       delete ret.id;
  //       delete ret.__v;
  //       return ret;
  //     },
  //   },
  //   toObject: {
  //     virtuals: true,
  //     transform: (doc, ret) => {
  //       delete ret._id;
  //       delete ret.id;
  //       delete ret.__v;
  //       return ret;
  //     },
  //   },
  // }
);
// clientContactSchema.post("find", function (docs) {
//     docs.forEach((doc) => doc.ensureAllFields());
// });
const MFGInstruction = mongoose.model("MFGInstruction", mfgInstructionSchema);

module.exports = MFGInstruction;
