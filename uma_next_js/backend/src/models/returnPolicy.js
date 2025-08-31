const mongoose = require("mongoose");

const returnPolicySchema = new mongoose.Schema(
    {
        returnPolicyParticulars: { type: String, default: "" },
        returnPolicyGold: { type: String, default: "" },
        returnPolicyDiamonds: { type: String, default: "" },
        returnPolicyCstone: { type: String, default: "" },
        returnPolicyLabour: { type: String, default: "" },
        returnPolicyHallmark: { type: String, default: "" },
        returnPolicyCertificates: { type: String, default: "" },
        clientId: {
            type: Schema.Types.ObjectId,
            ref: "Client",
            required: true,
        },

        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        version: { type: Number },
    },
    { timestamps: true }
);

const ReturnPolicy = mongoose.model("ReturnPolicy", returnPolicySchema);

module.exports = ReturnPolicy;
