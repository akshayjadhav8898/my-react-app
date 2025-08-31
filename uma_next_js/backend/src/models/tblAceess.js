const mongoose = require("mongoose");

const tblAccessSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  columFields: [String],
  tableName: {
    type: String,
  },
});

const tblAccess = mongoose.model("tblAccess", tblAccessSchema);
module.exports = tblAccess;
