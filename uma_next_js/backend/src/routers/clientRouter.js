const express = require("express");
const app = express();
const clientRouter = express.Router();
const clientController = require("../controllers/clientController");
const { catchAsync } = require("../controllers/errorController");
const UserAccess = require("../models/userAccess");
const { sendResponse } = require("../controllers/responseController");
const PermissionMapping = require("../models/permissonMapping");
const { resetPassword } = require("../controllers/authController");

// MIDDLEWARE TO CHECK PERMISSION
async function checkPermission(req, res, next) {
  //GET THE USER FROM REQ OBJECT
  const user = req.user;
  const u_id = user?._id;
  // GET THE PERMISSION ARRAAY FORM USER ACCESS MODAL
  const response = await UserAccess.find({ userId: u_id });

  const givenPermissionObj = response[0]?.list[0]; //{create:[0,1,0,0],view:[0,1,1,1]}
  //GET THE MODULE/ENDPOINT FROM REQ, i.e REQ.URL
  const endPoint = req.url;

  //GET THE PERMISSON INDEX FROM THE PERMIISON MAPPING;
  const mappingRes = await PermissionMapping.find({ endPoint }); //[{id:"",module:"",endPoint:"",permissonIndex:0}]

  //GET THAT IS THIS USER HAVE PERMISION OF THIS URL
  if (givenPermissionObj[mappingRes[0]?.module][mappingRes[0].permissonIndex] === 0) {
    // ADD THE REQ.PERMISSION IN THE PERMISSION SO IN FRONTEND WE GET ALL THE PERMISSION ARRAY
    next();
  } else {
    //USER DON'T HAVE PERMISSION
    return res.status(202).json({
      data: [],
      success: false,
      message: "You are not have permision",
      status: 202,
      permissions: givenPermissionObj[mappingRes[0]?.module],
    });
  }

  // GET THE PERMISSION INDEX FORM THE MAPPING i.e  PERMISSINMAPPING[]
}

app.post("/api/formdata", (req, res) => {
  latestFormData = req.body; // Save the latest form data

  res.status(200).json({ message: latestFormData });
});
clientRouter.post("/permissionMapping", clientController.permissionMapping);

//CUSTOMER LIST ==> CREATE
clientRouter.post("/createClient", clientController.createClient);
clientRouter.post("/createClientScore", clientController.createClientScore);
clientRouter.post("/createInstruction", clientController.createInstruction);
clientRouter.post("/createMFG_Instruction", clientController.createMFG_Instruction);
clientRouter.post("/createDispatchInstruction", clientController.createDispatchInstruction);
clientRouter.post("/createClientQuotaIns", clientController.createClientQuotaIns);
clientRouter.post("/creatClientDocument", clientController.creatClientDocument);
clientRouter.post("/creatPreference", clientController.createPreference);
clientRouter.post("/uploadSheetData", clientController.uploadSheetData);
clientRouter.post("/createView", clientController.createView);
clientRouter.post("/createVendorView", clientController.createVendorView);
clientRouter.post("/saveMou", clientController.createMou);
clientRouter.post("/saveNewMou", clientController.saveNewMou);
clientRouter.post("/createInstructions", clientController.createInstructions);
clientRouter.post("/createNote", clientController.createNote);
clientRouter.post("/deleteDoc", clientController.deleteDoc);

//CUSTOMER LIST ==> GET
clientRouter.post("/getAllAddress", clientController.getAllAddress);
clientRouter.post("/getContact_Id", clientController.getContact_Id);
clientRouter.post("/getClientScore", clientController.getClientScore);
clientRouter.post("/getAllVisits", clientController.getAllVisits);
clientRouter.post("/getFlag", clientController.getFlag);
clientRouter.post("/getAllContact", clientController.getAllContact);
clientRouter.post("/getEditHistory", clientController.getEditHistory);
clientRouter.post("/getVisits", clientController.getVisits);
clientRouter.post("/getInstructionss", clientController.getInstructionss);
clientRouter.post("/get_MFG_Instructionss", clientController.get_MFG_Instructionss);
clientRouter.post("/getDispatchInst", clientController.getDispatchInst);
clientRouter.post("/getClientQuotaSchema", clientController.getClientQuotaSchema);
clientRouter.post("/getAddress", clientController.getAddress);
clientRouter.post("/getMou", clientController.getMou);
clientRouter.post("/getNewMou", clientController.getNewMou);
clientRouter.post("/getAllMou", clientController.getAllMou);
clientRouter.post("/getMouLogs", clientController.getMouLogs);
clientRouter.post("/getJobWorkMou_Logs", clientController.getJobWorkMou_Logs);
clientRouter.post("/getCombineData", clientController.getCombineData);
clientRouter.post("/getClients", clientController.getClients);
clientRouter.post("/getClientContacts", clientController.getClientContacts);
clientRouter.post("/getClientAddress", clientController.getClientAddress);
clientRouter.post("/getClientDocuments", clientController.getClientDocuments);
clientRouter.post("/getClientDoc", clientController.getClientDoc);
clientRouter.post("/getPreferences", clientController.getPreferences);
clientRouter.post("/getAllPreference", clientController.getAllPreference);
clientRouter.post("/getInstructions", clientController.getInstructions);
clientRouter.post("/getNotes", clientController.getNotes);
clientRouter.post("/getVisibleCol", clientController.getVisibleCol);
clientRouter.post("/getCollectionStructure", clientController.getCollectionStructure);
clientRouter.post("/getSelectedCol", clientController.getSelectedCol);
clientRouter.post("/getSelectedCol_Vendor", clientController.getSelectedCol_Vendor);

//CUSTOMER LIST ==> UPDATE
clientRouter.post("/updateClient", clientController.updateClient);
clientRouter.post("/updateClientScore", clientController.updateClientScore);
clientRouter.post("/updateAddress", clientController.updateAddress);
clientRouter.post("/updateContact", clientController.updateContact);
clientRouter.post("/updateVisit", clientController.updateVisit);
clientRouter.post("/updateClients", clientController.updateClients);
clientRouter.post("/deleteVendorView", clientController.deleteVendorView);
clientRouter.post("/updateInstruction", clientController.updateInstruction);
clientRouter.post("/updateNote", clientController.updateNote);
// clientRouter.post("/update/:id", clientController.update);
clientRouter.post("/saveColumnAccess", clientController.saveColumnAccess);

//CUSTOMER LIST ==> DELETE
clientRouter.post("/deleteVisit", clientController.deleteVisit);
clientRouter.post("/deleteClient", clientController.deleteClient);
clientRouter.post("/deleteClientContact", clientController.deleteClientContact);
clientRouter.post("/deleteClientAddress", clientController.deleteClientAddress);
clientRouter.post("/deleteClientDocuments", clientController.deleteClientDocuments);
clientRouter.post("/deleteClientDocument", clientController.deleteClientDocument);
clientRouter.post("/deletePhoto", clientController.deletePhoto);
clientRouter.post("/deleteInstruction", clientController.deleteInstruction);
clientRouter.post("/deleteNote", clientController.deleteNote);
clientRouter.post("/deleteChargeField", clientController.deleteChargeField);
clientRouter.post("/deleteChargeFieldJobWorkMou", clientController.deleteChargeFieldJobWorkMou);
clientRouter.post("/deleteLabourField", clientController.deleteLabourField);
clientRouter.post("/deleteLabourFieldJobWorkMou", clientController.deleteLabourFieldJobWorkMou);

// Create
// clientRouter.post("/createClientScore", get,Permission(0) clientController.createClientScore);
clientRouter.post("/createVendorDocument", clientController.createVendorDocument);
clientRouter.post("/createVisitingCard", clientController.createVisitingCard);
clientRouter.post("/createVendor", clientController.createVendor);
clientRouter.post("/createVendorFromSheet", clientController.createVendorFromSheet);
clientRouter.post("/createHistory", clientController.createHistory);
clientRouter.post("/createFlag", clientController.createFlag);

// Update
clientRouter.post("/updateVendor", clientController.updateVendor);

// clientRouter.post("/updateClientView", clientController.updateClientView);

// GET

clientRouter.post("/getAllClientScores", clientController.getAllClientScores);
clientRouter.post("/getAllVendors", clientController.getAllVendors);

clientRouter.post("/getVednorDocuments", clientController.getVednorDocuments);
clientRouter.post("/getVendorVisitingCard", clientController.getVendorVisitingCard);
clientRouter.post("/getVendors", clientController.getVendors);

clientRouter.post("/getVisitWithClients", clientController.getVisitWithClients);

clientRouter.post("/getAllViews", clientController.getAllViews);
clientRouter.post("/getAllVendorViews", clientController.getAllVendorViews);

//NEW ADDED
clientRouter.post("/getAddressForDash", clientController.getAddressForDash);
clientRouter.post("/getAddressForView", clientController.getAddressForView);
clientRouter.post("/gettAddressForDView", clientController.gettAddressForDView);
//NEW ADDED
clientRouter.post("/getClientForDash", clientController.getClientForDash);
clientRouter.post("/getClientForDoc", clientController.getClientForDoc);
clientRouter.post("/getClientForView", clientController.getClientForView);
clientRouter.post("/getClientsForNesView", clientController.getClientsForNesView);
//NEW ADDED
clientRouter.post("/getAllContactForView", clientController.getAllContactForView);
clientRouter.post("/updateContactForView", clientController.updateContactForView);
clientRouter.post("/getClientDocuments", clientController.getClientDoc);
clientRouter.post("/getVendorDocument", clientController.getVendorDocument);
clientRouter.post("/deletClientDoc", clientController.deletClientDoc);
clientRouter.post("/getAllMouForView", clientController.getAllMouForView);
clientRouter.post("/getAllVisitsForView", clientController.getAllVisitsForView);

//    VIEW-NEW
clientRouter.post("/getView", clientController.getView);
clientRouter.post("/getVendorView", clientController.getVendorView);

clientRouter.post("/getPreferenceWithClient", clientController.getPreferenceWithClient);

////
clientRouter.post("/getMostSelectedSeries", clientController.getMostSelectedSeries);

// Delete
clientRouter.post("/deleteView", clientController.deleteView);
clientRouter.post("/deleteVendorDocument", clientController.deleteVendorDocument);
clientRouter.post("/deleteVendorDoc", clientController.deleteVendorDoc);
clientRouter.post("/deleteVisitingCard", clientController.deleteVisitingCard);
clientRouter.post("/deleteVendor", clientController.deleteVendor);

clientRouter.post("/deleteClientForNesView", clientController.deleteClientForNesView);
//other

//PERMISSION ROUTE
clientRouter.post("/validatePermission", clientController.validatePermissions);
module.exports = clientRouter;

// DEFAULT PERMISSIONS FOR THE NEW USER
// const defaultPermissions = [
//   {
//     dashboard: [1, 1, 1, 1],
//     customerList: [0, 1, 0, 0],
//     vendorList: [0, 1, 0, 0, 0],
//     clientScoring: [0, 1, 0, 0],
//     ClientVisit: [0, 0, 0, 0],
//     view: [0, 1, 0, 0],
//     googlForm: [0, 1, 0, 0],
//     dropDown: [0, 0, 0, 0],
//     manageUser: [0, 0, 0, 0],
//     manageTeams: [0, 0, 0, 0],
//     userAccess: [0, 0, 0, 0],
//     resource: [0, 0, 0, 0],
//   },
// ];
// clientRouter.post("/validatePermission", validatePermissions);

// async function validatePermissions(req, res) {
//   try {
//     //GET THE USER FROM REQ OBJECT
//     const { endPoint } = req.body;
//     const { user } = req;
//     const u_id = user?._id;

//     // SUPERADMIN HAVE ALL ACCESS
//     if (user?.role === "SuperAdmin") {
//       // HERE WE CAN CREAT A ENTRY OF USER ACCES
//       return res.status(200).json({ endPoint, havePermission: true, permissionArr: [1, 1, 1, 1] });
//     }

//     // GET THE PERMISSION WHICH ARE GIVEN BY ADMIN
//     const response = await UserAccess.find({ userId: u_id });

//     // IF USER CREATE NEW AND DONT HAVE PERMISSION SO RETURN DEFAULT AS
//     if (!response.length > 0) {
//       console.log("Still runnig have problem");
//       // data = await UserAccess.create({ list: permissions, userId: u_id });
//       const res = await UserAccess.create({ list: defaultPermissions, userId: u_id });
//       // return res.status(200).json({ endPoint, havePermission: true, permissionArr: [0, 1, 0, 0] });
//     }
//     const givenPermissionObj = response[0]?.list[0]; //{ customerList: [ 1, 0, 1, 0 ],view:[0,1,1,1]}
//     //GET THE PERMISSON INDEX AND MODULE FROM THE PERMIISON MAPPING;
//     const mappingRes = await PermissionMapping.find({ endPoint }); //[{id:"",module:'customerList',endPoint:"customerList", permissonIndex: 1}]

//     //GET THAT IS THIS USER HAVE PERMISION OF THIS URL
//     if (givenPermissionObj[mappingRes[0]?.module][mappingRes[0].permissonIndex] === 1) {
//       return res.status(200).json({ endPoint, havePermission: true, permissionArr: givenPermissionObj[mappingRes[0]?.module] });
//     } else {
//       return res.status(202).json({ endPoint, havePermission: false, permissionArr: givenPermissionObj[mappingRes[0]?.module] });
//     }
//   } catch (e) {
//     console.log(e);
//   }
// }

//

//

clientRouter.post("/getClientPagination", clientController.getClientPagination);
clientRouter.post("/missingFieldUser", clientController.missingFieldUser);
clientRouter.post("/updateKYC", clientController.updateKYC);
clientRouter.post("/getOrderLogs", clientController.getOrderLogs);
clientRouter.post("/getMfgLogs", clientController.getMfgLogs);
clientRouter.post("/getDisaptchLogs", clientController.getDisaptchLogs);
clientRouter.post("/deleteInstrucion", clientController.deleteInstrucion);
clientRouter.post("/getColourStone", clientController.getColourStone);
clientRouter.post("/addColourStone", clientController.addColourStone);
clientRouter.post("/jobWorkColourStone", clientController.jobWorkColourStone);
clientRouter.post("/getTagedClients", clientController.getTagedClients);
clientRouter.post("/createTag", clientController.createTag);
clientRouter.post("/saveBtnAccess", clientController.saveBtnAccess);
clientRouter.post("/createVisit", clientController.createVisit);
clientRouter.post("/createInfo", clientController.createInfo);
clientRouter.post("/getPaymentTerm", clientController.getPaymentTerm);
clientRouter.post("/deleteColourstone", clientController.deleteColourstone);
clientRouter.post("/deleteJobWorkColourstone", clientController.deleteJobWorkColourstone);
clientRouter.post("/getUsers", clientController.getUsers);
clientRouter.post("/getAccountManager", clientController.getAccountManager);
clientRouter.post("/clients", clientController.clients);
clientRouter.post("/createContact", clientController.createContact);
clientRouter.post("/crateAddress", clientController.crateAddress);
