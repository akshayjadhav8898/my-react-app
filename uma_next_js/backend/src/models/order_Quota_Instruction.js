const mongoose = require("mongoose");

const order_QInstructionSchema = new mongoose.Schema(
  {
    updatedBy: {
      type: String,
    },
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Client",
    },
    goldKt: {
      type: String,
    },
    gsi: {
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
  },
  { timestamps: true }
);

const Order_Q_Instr = mongoose.model("Order_Q_Instr", order_QInstructionSchema);

module.exports = Order_Q_Instr;
