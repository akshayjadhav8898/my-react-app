const User = require("../models/User");
const Dropdown = require("../models/dropdowns");
const DropDownsValues = require("../models/dropdownsValues");

const Teams = require("../models/teams");
const TeamMembers = require("../models/teamMembers");

const { catchAsync } = require("./errorController");
const { sendResponse } = require("./responseController");
const Resource = require("../models/resource");
const UserAccess = require("../models/userAccess");
const TabAccess = require("../models/tabPermission");
const Client = require("../models/client");

//   CLIENT PERMISSIONS

exports.getPermissions = catchAsync(async (req, res, next) => {
  try {
    const response = await UserAccess.find();
    sendResponse(res, 200, response, "Success");
  } catch (e) {
    sendResponse(res, 201, e, "Failed");
  }
});
exports.getTabPermission = catchAsync(async (req, res, next) => {
  try {
    const response = await TabAccess.find();
    sendResponse(res, 200, response, "Success");
  } catch (e) {
    sendResponse(res, 201, e, "Failed");
  }
});
exports.createPermission = catchAsync(async (req, res, next) => {
  try {
    const { permissions, id } = req.body;
    const response = await UserAccess.find({ userId: id });
    let data;
    if (response.length > 0) {
      data = await UserAccess.findOneAndUpdate({ userId: id }, { $set: { list: permissions } }, { new: true });
    } else {
      data = await UserAccess.create({ list: permissions, userId: id });
    }
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, e, "Failed");
  }
});

exports.createTabPermission = catchAsync(async (req, res, next) => {
  try {
    const { clientTabPermissions, id } = req.body;
    const response = await TabAccess.find({ userId: id });
    let data;
    if (response.length > 0) {
      data = await TabAccess.findOneAndUpdate({ userId: id }, { $set: { list: clientTabPermissions } }, { new: true });
    } else {
      data = await TabAccess.create({ list: clientTabPermissions, userId: id });
    }
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, e, "Failed");
  }
});
exports.deleteResource = catchAsync(async (req, res, next) => {
  try {
    const { id } = req.body;
    const response = await Resource.findByIdAndDelete({ _id: id });

    sendResponse(res, 200, response, "Success");
  } catch (e) {
    sendResponse(res, 201, e, "Failed");
  }
});

exports.getSelectedMemDoc = catchAsync(async (req, res, next) => {
  try {
    const { id } = req.body;
    const data = await Resource.find({ memberId: id }).select("-__v");
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, {}, "Failed");
    console.log(e);
  }
});

exports.getSelectedTeamMembers = catchAsync(async (req, res, next) => {
  try {
    const { team } = req.body;

    let data = await Resource.find({ team: team });

    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, {}, "Failed");
  }
});
exports.getusers = catchAsync(async (req, res, next) => {
  let data = await User.find().populate("BtnAccess", "permissions");
  sendResponse(res, 200, data);
});
exports.getuser = catchAsync(async (req, res, next) => {
  let data = await User.find().select("-BtnAccess");
  sendResponse(res, 200, data);
});

exports.uploadResources = catchAsync(async (req, res, next) => {
  const { data } = req.body;

  await Resource.create(data);
  sendResponse(res, 200, req.body, "none");
});

exports.getResources = catchAsync(async (req, res, next) => {
  const data = await Resource.find({});
  sendResponse(res, 200, data, "Success");
});

// Dropdowns=================================================================

exports.addDropDown = catchAsync(async (req, res, next) => {
  const data = await Dropdown.create(req.body);

  sendResponse(res, 200, req.body, "none");
});
exports.getDropdown = catchAsync(async (req, res, next) => {
  let data = await Dropdown.find();
  sendResponse(res, 200, data);
});
exports.addDropdownValues = catchAsync(async (req, res, next) => {
  let body = req.body;
  let data = await DropDownsValues.insertMany(body);
  // let res = await DropDownsValues.find({name:"companytype"})
  sendResponse(res, 200, data);
});
exports.getDropdownValues = catchAsync(async (req, res, next) => {
  let { value } = req.body;
  let data = await DropDownsValues.find({ name: value }, { name: 0 });
  sendResponse(res, 200, data);
});
exports.deleteDropDown = catchAsync(async (req, res, next) => {
  let { value } = req.body;
  let data = await DropDownsValues.findOneAndDelete({ value });
  sendResponse(res, 200, data);
});

// Teams=================================================================
exports.addTeams = catchAsync(async (req, res, next) => {
  await Teams.create(req.body);
  sendResponse(res, 200, req.body, "none");
});
exports.getTeams = catchAsync(async (req, res, next) => {
  let data = await Teams.find();
  sendResponse(res, 200, data);
});
exports.addTeamsMembers = catchAsync(async (req, res, next) => {
  let body = req.body;
  // console.log(body);
  let data = await TeamMembers.insertMany(body);
  sendResponse(res, 200, data);
});
exports.getTeamsMembers = catchAsync(async (req, res, next) => {
  let { value } = req.body;
  let data = await TeamMembers.find({ name: value }, { name: 0 }).populate("member");

  sendResponse(res, 200, data);
});
// ------------------------------------------
exports.getAllTeamsMembers = catchAsync(async (req, res, next) => {
  let data = await TeamMembers.find({}).populate("member");
  sendResponse(res, 200, data);
});
exports.deleteTeamsMember = catchAsync(async (req, res, next) => {
  let { team, member } = req.body;
  // console.log(team, member);
  let data = await TeamMembers.findOneAndDelete({ name: team, member });
  sendResponse(res, 200, data);
});
exports.getUnAssignedUsers = catchAsync(async (req, res, next) => {
  let data = await TeamMembers.find({}).select("member").lean();
  let assignedMember = data.map((user) => user.member);
  let Unassigned = await User.find({ _id: { $nin: assignedMember } });
  sendResponse(res, 200, Unassigned);
});

// OTHERS
exports.getUsersDDN = catchAsync(async (req, res, next) => {
  let data = await User.find({});
  let users = data.map((user) => {
    return { name: user.name, displayName: user.name, data: user };
  });
  sendResponse(res, 200, users);
});
exports.updateMouAccess = catchAsync(async (req, res, next) => {
  try {
    const { name, checked, clientId } = req.body;
    const response = await Client.findByIdAndUpdate(clientId, { [name]: checked });
    if (!response) {
      sendResponse(res, 404, "Client not found", response);
    }
    sendResponse(res, 200, response);
  } catch (e) {
    console.log(e);
    sendResponse(res, 400, "Failed", {});
  }
});
exports.updateUser = catchAsync(async (req, res, next) => {
  try {
    const { id, selectedPemissions } = req.body;

    const response = await User.findByIdAndUpdate(id, { $set: { canViewClientOf: selectedPemissions } }, { new: true });
    if (!response) {
      sendResponse(res, 404, "Client not found", response);
    }
    sendResponse(res, 200, response);
  } catch (e) {
    console.log(e);
    sendResponse(res, 400, "Failed", {});
  }
});
