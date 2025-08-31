const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const dispatchInstructionSchema = new Schema(
  {
    send_for_Approval: {
      type: String,
    },

    gold_rate_cut: {
      type: String,
    },

    packing_list_approval: {
      type: String,
    },

    client_Confirmation: {
      type: String,
    },

    logistics: {
      type: String,
    },

    billingType: {
      type: String,
    },

    third_Party: {
      type: String,
    },

    packFormat: {
      type: String,
    },

    remark: {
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
const DispatchInstruction = mongoose.model("DispatchInstruction", dispatchInstructionSchema);

module.exports = DispatchInstruction;
