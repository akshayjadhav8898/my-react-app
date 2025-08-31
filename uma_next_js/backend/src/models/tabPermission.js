const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const tabAccessSchema = new Schema({
  list: {
    type: Array,
  },

  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    select: true,
  },
});

const TabAccess = mongoose.model("TabAccess", tabAccessSchema);

module.exports = TabAccess;
