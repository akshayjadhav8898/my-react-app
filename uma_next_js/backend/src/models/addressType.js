const mongoose = require("mongoose");

const ObjectId = mongoose.Schema.Types.ObjectId;

const addressTypeSchema = new mongoose.Schema({
    Name: { type: String },
    Description: { type: String },
    IsActive: { type: Boolean, default: false },
    IsDeleted: { type: Boolean, default: false },
    CreatedBy: { type: ObjectId, ref: "User" },
    CreatedAt: { type: Date, default: Date.now },
    UpdatedBy: { type: ObjectId, ref: "User" },
    UpdatedAt: { type: Date, default: Date.now },
});

const AddressType = mongoose.model("AddressType", addressTypeSchema);
module.exports = AddressType;
