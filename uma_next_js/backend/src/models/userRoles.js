const mongoose = require("mongoose");
const validator = require("validator");
const ObjectId = mongoose.Schema.Types.ObjectId;
const userRolesSchema = new mongoose.Schema({
    Name: { type: String },
    Description: { type: String },
    IsActive: { type: Boolean, default: false },
    IsDeleted: { type: Boolean, default: false },
    CreatedBy: { type: ObjectId, ref: "User" },
    CreatedAt: { type: Date, default: Date.now },
    UpdatedBy: { type: ObjectId, ref: "User" },
    UpdatedAt: { type: Date, default: Date.now },
});

const UserRole = mongoose.model("UserRole", userRolesSchema);

module.exports = UserRole;
