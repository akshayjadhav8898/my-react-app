const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const mouInstructionSchema = new Schema({
  title: { type: String },
});

const MouInstruction = mongoose.model("MouInstruction", mouInstructionSchema);

module.exports = MouInstruction;
