const mongoose = require("mongoose");

const msf_Inst_Schema = new mongoose.Schema({
  updatedBy: {
    type: String,
  },
  clientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Client",
  },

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
  // documentFile: [{ type: mongoose.Schema.Types.Mixed }],
  updatedAt: {
    type: Date,
    default: Date.now(),
  },
});

const Mfg_Instrucion_Log = mongoose.model("Mfg_Instrucion_Log", msf_Inst_Schema);

module.exports = Mfg_Instrucion_Log;
