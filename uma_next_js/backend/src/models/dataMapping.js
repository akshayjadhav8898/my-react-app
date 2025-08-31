const mongoose = require("mongoose");
const { schema } = require("./clientVisits");
const Schema = mongoose.Schema;

const dataMappingSchema = new Schema({
  seriesNo: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
});

const DataMapping = mongoose.model("DataMapping", dataMappingSchema);
module.exports = DataMapping;
