const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const clientVisitSchema = new Schema({
  clientId: {
    type: Schema.Types.ObjectId,
    ref: "Client",
    required: true,
  },
  dateofVisit: {
    type: String,
  },
  visitedBy: {
    type: String,
  },
  visitRemark: {
    type: String,
  },
  feedback: {
    type: String,
  },
  visitOutcome: {
    type: String,
  },
  mail: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now(),
  },

  // visitors: {
  //     type: [Schema.Types.ObjectId], // Assuming visitors are represented as an array of names
  //     ref: "User",
  //     required: true,
  // },

  //   visitOutcome: {
  //     type: String,
  //     required: true,
  //   },
});

const ClientVisit = mongoose.model("ClientVisit", clientVisitSchema);

module.exports = ClientVisit;
