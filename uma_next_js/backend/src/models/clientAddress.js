const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const clienAddressSchema = new Schema({
  addressType: {
    type: String,
  },
  addressLine1: {
    type: String,
  },
  addressLine2: {
    type: String,
  },
  country: {
    type: String,
  },
  state: {
    type: String,
  },
  city: {
    type: String,
  },
  zipCode: {
    type: String,
  },

  clientId: {
    type: Schema.Types.ObjectId,
    ref: "Client",
    select: true,
  },
});
// clientContactSchema.post("find", function (docs) {
//     docs.forEach((doc) => doc.ensureAllFields());
// });
const ClientAddress = mongoose.model("ClientAddress", clienAddressSchema);

module.exports = ClientAddress;
