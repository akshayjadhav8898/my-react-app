const mongoose = require("mongoose");

const DispatchInstructionSchema = new mongoose.Schema({
  updatedBy: {
    type: String,
  },
  clientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Client",
  },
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
  // documentFile: [{ type: mongoose.Schema.Types.Mixed }],

  updatedAt: {
    type: Date,
    default: Date.now(),
  },
});

const DispatchLogs = mongoose.model("DispatchLogs", DispatchInstructionSchema);

module.exports = DispatchLogs;
