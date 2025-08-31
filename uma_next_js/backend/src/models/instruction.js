const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const clientInstructionSchema = new Schema(
  {
    baggingApproval: {
      type: String,
    },
    certification: {
      type: String,
    },
    qcLevel: {
      type: String,
    },
    HUID: {
      type: String,
    },
    sendOnApproval: {
      type: String,
    },
    goldRate: {
      type: String,
    },

    billing: {
      type: String,
    },
    logistics: {
      type: String,
    },
    confirmation: {
      type: String,
    },
    dispatchInstruction: {
      type: String,
    },
    clientId: {
      type: Schema.Types.ObjectId,
      ref: "Client",
      select: false,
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
// clientContactSchema.post("find", function (docs) {
//     docs.forEach((doc) => doc.ensureAllFields());
// });
const ClientInstruction = mongoose.model("ClientInstruction", clientInstructionSchema);

module.exports = ClientInstruction;
