const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const mouNoteSchema = new Schema({
  title: { type: String },
});

const MouNote = mongoose.model("MouNote", mouNoteSchema);

module.exports = MouNote;
