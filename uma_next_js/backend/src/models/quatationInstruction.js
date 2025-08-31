const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const clientQuatationInsSchema = new Schema(
  {
    clientId: {
      type: Schema.Types.ObjectId,
      ref: "Client",
      select: false,
    },
    goldKt: {
      type: String,
    },
    certification: {
      type: String,
    },
    qcInstructions: {
      type: String,
    },

    specificGoldTone: {
      type: String,
    },
    coBranding: {
      type: String,
    },
    huid: {
      type: String,
    },
    qcLevel: {
      type: String,
    },
    stampingIns: {
      type: String,
    },
    tolerance: {
      type: String,
    },
    cInstructions: {
      type: String,
    },
    sInstructions: {
      type: String,
    },
    remark: {
      type: String,
    },
    diamondIns: {
      type: String,
    },

    specificIns: {
      type: String,
    },

    huidText: {
      type: String,
    },
    documentFile: [{ type: mongoose.Schema.Types.Mixed }],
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
const ClientQuotaSchema = mongoose.model("ClientQuotaSchema", clientQuatationInsSchema);

module.exports = ClientQuotaSchema;
