const express = require("express");
const adminRouter = express.Router();
const adminController = require("../controllers/adminController");
const { authenticate, hasPermission } = require("../controllers/authController");
const UserAccess = require("../models/userAccess");
const PermissionMapping = require("../models/permissonMapping");
const tblAccess = require("../models/tblAceess");
const User = require("../models/User");

adminRouter.post("/getusers", authenticate, adminController.getusers);
adminRouter.post("/getuser", authenticate, adminController.getuser);

// USER ACCESSS
adminRouter.post("/createPermission", authenticate, adminController.createPermission);
adminRouter.post("/createTabPermission", authenticate, adminController.createTabPermission);
adminRouter.post("/getPermissions", authenticate, adminController.getPermissions);
adminRouter.post("/getTabPermission", authenticate, adminController.getTabPermission);
adminRouter.post("/getSelectedMemDoc", authenticate, adminController.getSelectedMemDoc);

// Dropdowns
adminRouter.post("/addDropDown", authenticate, adminController.addDropDown);
adminRouter.post("/getDropdown", authenticate, adminController.getDropdown);
adminRouter.post("/addDropdownValues", authenticate, adminController.addDropdownValues);
adminRouter.post("/getDropdownValues", authenticate, adminController.getDropdownValues);
adminRouter.post("/deleteDropDown", authenticate, adminController.deleteDropDown);

// Teams
adminRouter.post("/addTeams", authenticate, adminController.addTeams);
adminRouter.post("/getTeams", authenticate, adminController.getTeams);
adminRouter.post("/addTeamsMembers", authenticate, adminController.addTeamsMembers);
adminRouter.post("/getTeamsMembers", authenticate, adminController.getTeamsMembers);
adminRouter.post("/getAllTeamsMembers", authenticate, adminController.getAllTeamsMembers);

adminRouter.post("/deleteTeamsMember", authenticate, adminController.deleteTeamsMember);
adminRouter.post("/getUnAssignedUsers", authenticate, adminController.getUnAssignedUsers);

// Others
adminRouter.post("/deleteResource", authenticate, adminController.deleteResource);
adminRouter.post("/getSelectedTeamMembers", authenticate, adminController.getSelectedTeamMembers);
adminRouter.post("/getUsersDDN", authenticate, adminController.getUsersDDN);
adminRouter.post("/uploadResources", authenticate, adminController.uploadResources);
adminRouter.post("/getResources", authenticate, adminController.getResources);

module.exports = adminRouter;

// FOR PERMISSION
adminRouter.post("/validatePermission", authenticate, validatePermissions);
adminRouter.post("/validateColAccess", authenticate, validateColumAccess);
adminRouter.post("/updateMouAccess", authenticate, adminController.updateMouAccess);
adminRouter.post("/updateUser", authenticate, adminController.updateUser);

async function validatePermissions(req, res) {
  try {
    //GET THE USER FROM REQ OBJECT
    const { endPoint } = req.body;
    const { user } = req;

    // SUPERADMIN HAVE ALL ACCESS
    if (user?.role === "SuperAdmin") {
      // HERE WE CAN CREAT A ENTRY OF USER ACCES
      return res.status(200).json({ endPoint, havePermission: true, permissionArr: [1, 1, 1, 1] });
    }

    const u_id = user?._id;
    // GET THE PERMISSION WHICH ARE GIVEN BY ADMIN
    const response = await UserAccess.find({ userId: u_id });

    // IF USER CREATE NEW AND DONT HAVE PERMISSION SO RETURN DEFAULT AS
    if (!response.length > 0) {
      // data = await UserAccess.create({ list: permissions, userId: u_id });
      return res.status(200).json({ endPoint, havePermission: false, permissionArr: [0, 1, 0, 0] });
    }
    const givenPermissionObj = response[0]?.list[0]; //{ customerList: [ 1, 0, 1, 0 ],view:[0,1,1,1]}
    //GET THE PERMISSON INDEX AND MODULE FROM THE PERMIISON MAPPING;
    const mappingRes = await PermissionMapping.find({ endPoint }); //[{id:"",module:'customerList',endPoint:"customerList", permissonIndex: 1}]

    //GET THAT IS THIS USER HAVE PERMISION OF THIS URL
    if (givenPermissionObj[mappingRes[0]?.module][mappingRes[0].permissonIndex] === 1) {
      return res.status(200).json({ endPoint, havePermission: true, permissionArr: givenPermissionObj[mappingRes[0]?.module] });
    } else {
      return res.status(202).json({ endPoint, havePermission: false, permissionArr: givenPermissionObj[mappingRes[0]?.module] });
    }
  } catch (e) {
    console.log(e);
    return res.status(400).json({ message: "Error in admin route while validating permission", success: false });
  }
}

async function validateColumAccess(req, res) {
  try {
    const { userId, tableName, columFields } = req.body;
    const response = await tblAccess.find({ userId, tableName });
    //  USER DONT HAVE TBL ACCESS SO CREATE NEW ELSE UPDATE THE EXISITNG USER ACCES AT RESPONSE ID
    let result;
    if (!response.length > 0) {
      result = await tblAccess.create({ userId, tableName, columFields });
    } else {
      result = await tblAccess.findOneAndUpdate({ userId, tableName }, { $set: { columFields: columFields, tableName: tableName } });
    }
    return res.status(200).json({ success: true, message: "Table Access successfully updated" });
  } catch (e) {
    console.log(e);
    return res.status(201).json({ success: false, message: "Failed to update" });
  }
}
