const mongoose = require("mongoose");

const ObjectId = mongoose.Schema.Types.ObjectId;

const otpmodal = new mongoose.Schema({
    Name: { type: String },
    Description: { type: String },
    IsActive: { type: Boolean, default: false },
    IsDeleted: { type: Boolean, default: false },
    CreatedBy: { type: ObjectId, ref: "User" },
    CreatedAt: { type: Date, default: Date.now },
    UpdatedBy: { type: ObjectId, ref: "User" },
    UpdatedAt: { type: Date, default: Date.now },
});

const otp = mongoose.model("OTP", otpmodal);
module.exports = otp;
