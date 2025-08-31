const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const userAccessSchema = new Schema({
  list: {
    type: Array,
  },

  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    select: true,
  },
});

const UserAccess = mongoose.model("UserAccess", userAccessSchema);

module.exports = UserAccess;
