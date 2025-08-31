const mongoose = require("mongoose");

const columnAccessSchmea = new mongoose.Schema({
  tblName: {
    type: String,
  },
  userId: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
  },
  visibleColumns: [String],
});

const ColumnAccess = mongoose.model("ColumnAccess", columnAccessSchmea);

module.exports = ColumnAccess;
