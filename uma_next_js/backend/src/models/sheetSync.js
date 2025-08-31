const mongoose = require("mongoose");

const sheetSyncSchema = new mongoose.Schema({
  flag: {
    type: Number,
  },
  // here we can add user id so that we can verify with the role admin
});

const SheetSync = mongoose.model("SheetSync", sheetSyncSchema);

module.exports = SheetSync;
