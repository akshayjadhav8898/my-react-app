const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const JobWorkColourStoneSchema = new Schema({
  clientId: {
    type: Schema.Types.ObjectId,
    ref: "Client",
    // required: true,
  },
  fields: [{ name: String, title: String }],
});

const JobWorkColourStone = mongoose.model("JobWorkColourStone", JobWorkColourStoneSchema);

module.exports = JobWorkColourStone;
