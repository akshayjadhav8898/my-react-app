const express = require("express");
const { default: mongoose } = require("mongoose");
const router = express.Router();

const resourceSchema = new mongoose.Schema({
  file: { type: String },
  documentName: { type: String },
  member: { type: String },
  team: { type: String },
  teamId: { type: mongoose.Schema.Types.ObjectId, ref: "Teams" },
  memberId: { type: mongoose.Schema.Types.ObjectId, ref: "TeamMembers" },
});

const Resource = mongoose.model("Resource", resourceSchema);
module.exports = Resource;
