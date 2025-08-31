const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const clientContactSchema = new Schema({
  name: {
    type: String,
    required: true,
  },

  mobile_Number: {
    type: String,
  },
  alternate_Mobile_Number: {
    type: String,
  },
  designation: {
    type: String,
  },
  mail: {
    type: String,
  },
  clientId: {
    type: Schema.Types.ObjectId,
    ref: "Client",
    select: true,
  },
  city: { type: String },
  state: { type: String },
  country: { type: String },
  address: { type: String },
  createdAt: {
    type: Date,
    default: Date.now(),
  },
});
// clientContactSchema.post("find", function (docs) {
//     docs.forEach((doc) => doc.ensureAllFields());
// });
const ClientContact = mongoose.model("ClientContact", clientContactSchema);

module.exports = ClientContact;
