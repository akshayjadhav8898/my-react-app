const mongoose = require("mongoose");

const permissionMapping = new mongoose.Schema({
  module: { type: String },
  endPoint: { type: String },
  permissonIndex: { type: Number, default: false },
});

const PermissionMapping = mongoose.model("PermissionMapping", permissionMapping);
module.exports = PermissionMapping;
