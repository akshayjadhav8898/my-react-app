const mongoose = require("mongoose");

const clientScoreSchema = new mongoose.Schema({
  margin: {
    type: String,
  },
  volume: {
    type: String,
  },
  margin: {
    type: String,
  },
  returns: {
    type: String,
  },
  bandWidth: {
    type: String,
  },
  payments: {
    type: String,
  },
  potential: {
    type: String,
  },
  reputation: {
    type: String,
  },
  clientId: {
    type: mongoose.Schema.ObjectId,
    ref: "Client",
    required: true,
  },
});

const ClientScore = mongoose.model("ClientScore", clientScoreSchema);

module.exports = ClientScore;
