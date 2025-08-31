const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const colourStoneFieldSchema = new Schema({
  clientId: {
    type: Schema.Types.ObjectId,
    ref: "Client",
    // required: true,
  },
  fields: [{ name: String, title: String }],
});

const ColourStoneFields = mongoose.model("ColourStoneFields", colourStoneFieldSchema);

module.exports = ColourStoneFields;
