const { sendResponse } = require("./responseController");
const Client = require("./../models/client");
const ClientContact = require("./../models/clientContacts");
const ClientAddress = require("./../models/clientAddress");
const ClientDocuments = require("./../models/clientDocuments");
const { catchAsync } = require("./errorController");
const { default: mongoose } = require("mongoose");
const DataMapping = require("./../models/dataMapping");
const ClientPreference = require("./../models/clientPreference");
const dataMapping = require("./../models/dataMapping");
const FormModel = require("./../models/mou");
const MouLog = require("./../models/mouLog");
const fs = require("fs");
const path = require("path");
const ClientInstruction = require("../models/instruction");
const ClientVisit = require("../models/clientVisits");
const SheetSync = require("../models/sheetSync");
const View = require("../models/view");
const EditHistory = require("../models/editHistory");
const Vendor = require("../models/vendor");
const VendorDocuments = require("../models/vendorDocuments");
const ClientScore = require("../models/clientScore");
const VendorVisitingCard = require("../models/vendorVisitingCard");
const MouForm = require("../models/newMou");
const PermissionMapping = require("../models/permissonMapping");
const UserAccess = require("../models/userAccess");
const VendorView = require("../models/vendorView");
const MouInstruction = require("../models/mouInstruction1");
const MouNote = require("../models/mouNote");
const { error } = require("console");
const ClientQuotaSchema = require("../models/quatationInstruction");
const DispatchInstruction = require("../models/disPatchInstruction");
const MFGInstruction = require("../models/mfgInsturction");
const ColumnAccess = require("../models/columnAccess");
const tblAccess = require("../models/tblAceess");
const Order_Q_Instr = require("../models/order_Quota_Instruction");
const Mfg_Instrucion_Log = require("../models/mfg_Instruction_Log");
const DispatchLogs = require("../models/dispatchInsLogs");
const ColourStoneFields = require("../models/colourStoneFields");
const ClientDocument = require("./../models/clientDocuments");
const BtnAccess = require("../models/btnAccess");
const User = require("../models/User");
const JobWorkColourStone = require("../models/jobworkColourStone");
const { camelCaseToEnglish } = require("../../util/utils");
const job_Work_Mou = require("../models/jobWorkMouLogs");

const defaultPermissions = [
  {
    dashboard: [1, 1, 1, 1],
    customerList: [0, 1, 0, 0],
    vendorList: [0, 1, 0, 0, 0],
    clientScoring: [0, 1, 0, 0],
    clientVisit: [0, 0, 0, 0],
    client_Document: [0, 0, 0, 0],
    client_View: [0, 1, 0, 0],
    vendor_View: [0, 1, 0, 0],
    googlForm: [0, 1, 0, 0],
    dropDown: [0, 0, 0, 0],
    manageUser: [0, 0, 0, 0],
    manageTeams: [0, 0, 0, 0],
    userAccess: [0, 0, 0, 0],
    resource: [0, 0, 0, 0],
    vendorDocument: [0, 0, 0, 0],
  },
];

module.exports.validatePermissions = catchAsync(async (req, res, next) => {
  try {
    //GET THE USER FROM REQ OBJECT
    const { endPoint } = req.body;
    const { user } = req;
    const u_id = user?._id;

    // SUPERADMIN HAVE ALL ACCESS
    if (user?.role === "SuperAdmin") {
      // HERE WE CAN CREAT A ENTRY OF USER ACCES
      return res.status(200).json({ endPoint, havePermission: true, permissionArr: [1, 1, 1, 1] });
    }

    // GET THE PERMISSION WHICH ARE GIVEN BY ADMIN
    const response = await UserAccess.find({ userId: u_id });

    // IF USER CREATE NEW AND DONT HAVE PERMISSION SO RETURN DEFAULT AS
    if (!response.length > 0) {
      // data = await UserAccess.create({ list: permissions, userId: u_id });
      const res = await UserAccess.create({
        list: defaultPermissions,
        userId: u_id,
      });
      return res.status(200).json({ endPoint, havePermission: true, permissionArr: [0, 1, 0, 0] });
    }
    const givenPermissionObj = response[0]?.list[0]; //{ customerList: [ 1, 0, 1, 0 ],view:[0,1,1,1]}
    //GET THE PERMISSON INDEX AND MODULE FROM THE PERMIISON MAPPING;
    const mappingRes = await PermissionMapping.find({ endPoint }); //[{id:"",module:'customerList',endPoint:"customerList", permissonIndex: 1}]
    //GET THAT IS THIS USER HAVE PERMISION OF THIS URL
    if (givenPermissionObj[mappingRes[0]?.module][mappingRes[0].permissonIndex] === 1) {
      return res.status(200).json({
        endPoint,
        havePermission: true,
        permissionArr: givenPermissionObj[mappingRes[0]?.module],
      });
    } else {
      return res.status(202).json({
        endPoint,
        havePermission: false,
        permissionArr: givenPermissionObj[mappingRes[0]?.module],
      });
    }
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, e);
  }
});

module.exports.permissionMapping = catchAsync(async (req, res, next) => {
  try {
    const data = await PermissionMapping.create({
      module: "customerList",
      endPoint: "createClientScore",
      permissonIndex: 0,
    });
    sendResponse(res, 200, data);
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, e);
  }
});

module.exports.getCollectionStructure = catchAsync(async (req, res, next) => {
  try {
    const { collectionName } = req.body;
    const collection = mongoose.connection.collection(collectionName);
    const sampelDoc = await collection.findOne({}, { projection: { _id: 0, __v: 0 } });

    // const fieldsName = Object.keys(collection.schema.paths).fiilter((field) => field !== "_id" && field !== __V);
    // console.log("fieldsNAMe", fieldsName);
    if (sampelDoc) {
      const structure = Object.keys(sampelDoc);
      sendResponse(res, 200, { structure });
    } else {
      sendResponse(res, 201, {});
    }
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, e);
  }
});

// VIEW API
module.exports.getView = catchAsync(async (req, res, next) => {
  try {
    const { filter, visibleColumn } = req.body;
    const selectFields = {};

    visibleColumn?.forEach((ele) => {
      selectFields[ele] = 1;
    });
    if (filter) {
      const query = {};
      Object.keys(filter).forEach((key) => {
        if (filter[key].length > 0) {
          query[key] = { $in: filter[key] };
        }
      });
      const response = await Client.find(query, selectFields);
      sendResponse(res, 200, response);
    } else {
      const response = await Client.find({}, selectFields);
      sendResponse(res, 200, response);
    }
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, e);
  }
});
module.exports.getVendorView = catchAsync(async (req, res, next) => {
  try {
    const { filter, visibleColumn } = req.body;
    const selectFields = {};

    visibleColumn?.forEach((ele) => {
      selectFields[ele] = 1;
    });
    if (filter) {
      const query = {};
      Object.keys(filter).forEach((key) => {
        if (filter[key].length > 0) {
          query[key] = { $in: filter[key] };
        }
      });

      const response = await Vendor.find(query, selectFields);
      sendResponse(res, 200, response);
    } else {
      const response = await Vendor.find({}, selectFields);
      sendResponse(res, 200, response);
    }
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, e);
  }
});

module.exports.getSelectedCol = catchAsync(async (req, res, next) => {
  try {
    const { userId, tableName } = req.body;
    const response = await tblAccess.findOne({ userId, tableName });

    sendResponse(res, 200, response);
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, e);
  }
});
module.exports.getSelectedCol_Vendor = catchAsync(async (req, res, next) => {
  try {
    const { userId, tableName } = req.body;
    const response = await tblAccess.findOne({ userId, tableName });

    sendResponse(res, 200, response);
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, e);
  }
});

// CREATE
module.exports.createClientScore = catchAsync(async (req, res, next) => {
  try {
    const { clientScores } = req.body;
    const data = await ClientScore.create(clientScores);
    sendResponse(res, 200, data);
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, e);
  }
});

module.exports.createVendor = catchAsync(async (req, res, next) => {
  try {
    const { vendorInfo } = req.body;
    const data = await Vendor.create(vendorInfo);
    sendResponse(res, 200, data);
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, e);
  }
});

module.exports.createVendorFromSheet = catchAsync(async (req, res, next) => {
  try {
    const { uniqeData } = req.body;
    // FILTER OUT THE DATA WHICH DONT HAVE IN BE
    const newArr = uniqeData.filter((ele) => ele._id == null || ele?._id === "" || ele?._id === undefined);
    if (newArr.length > 0) {
      const data = await Vendor.insertMany(newArr);
      // const data = await Vendor.create(venxdorInfo);
      sendResponse(res, 200, data);
    }
    // const data = await Vendor.create(venxdo rInfo);
    sendResponse(res, 200, {});
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, e);
  }
});
module.exports.createHistory = catchAsync(async (req, res, next) => {
  try {
    const { obj2 } = req.body;
    const data = await EditHistory.create(obj2);
    sendResponse(res, 200, data);
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, e);
  }
});
module.exports.createView = catchAsync(async (req, res, next) => {
  try {
    const { obj } = req.body;
    const data = await View.create(obj);
    sendResponse(res, 200, data);
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, e);
  }
});

module.exports.createVendorView = catchAsync(async (req, res, next) => {
  try {
    const { obj } = req.body;
    const data = await VendorView.create(obj);
    sendResponse(res, 200, data);
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, e);
  }
});

module.exports.createFlag = catchAsync(async (req, res, next) => {
  try {
    const { flag, id } = req.body;

    const res = await SheetSync.find({});
    // IF LENGTH IS ZERO MEANS THAIR IS NO FLAG CREATE IT
    if (res.length === 0) {
      const data = await SheetSync.create({ flag });
      sendResponse(res, 200, data, e);
    } else {
      //update the flag   so that from that row we are adding the data into db
      const data = await SheetSync.findOneAndUpdate({ _id: id }, { $set: { flag: flag } });
      sendResponse(res, 200, data);
    }
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, e);
  }
});
module.exports.createInstruction = catchAsync(async (req, res, next) => {
  try {
    const { formData, userId, recordId } = req.body;
    //check whetere the instruction for user is alreday presents
    const check = await ClientInstruction.find({ clientId: formData.clientId });
    if (check.length === 0) {
      const response = await ClientInstruction.create(formData);
      sendResponse(res, 200, response, "Success");
    } else {
      const response = await ClientInstruction.updateOne({ clientId: formData.clientId }, { $set: formData });
      // Fot the Edit History

      const obj = { ...formData };
      const obj2 = {
        recordId,
        jsonData: obj,
        tableName: "instruction",
        userId,
      };

      const dataa = EditHistory.create(obj2);
      sendResponse(res, 200, response, "Success");
    }
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, e);
  }
});

module.exports.createMFG_Instruction = catchAsync(async (req, res, next) => {
  try {
    const { data, userId, recordId, user } = req.body;
    //check whetere the instruction for user is alreday presents
    const check = await MFGInstruction.find({ clientId: data.clientId });
    if (check.length === 0) {
      const response = await MFGInstruction.create(data);
      sendResponse(res, 200, response, "Success");
    } else {
      const response = await MFGInstruction.updateOne({ clientId: data.clientId }, { $set: data });
      // Fot the Edit History
      await Mfg_Instrucion_Log.create({ ...data, updatedBy: user, clientId: recordId });

      const obj = { ...data };
      const obj2 = {
        recordId,
        jsonData: obj,
        tableName: "instruction",
        userId,
      };
      // Fot the Edit History

      const dataa = EditHistory.create(obj2);
      sendResponse(res, 200, response, "Success");
    }
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, e);
  }
});
module.exports.createDispatchInstruction = catchAsync(async (req, res, next) => {
  try {
    const { data, userId, recordId, user } = req.body;
    //check whetere the instruction for user is alreday presents
    const check = await DispatchInstruction.find({ clientId: data.clientId });
    if (check.length === 0) {
      const response = await DispatchInstruction.create(data);
      sendResponse(res, 200, response, "Success");
    } else {
      const response = await DispatchInstruction.updateOne({ clientId: data.clientId }, { $set: data });

      await DispatchLogs.create({ ...data, updatedBy: user, clientId: recordId });
      // Fot the Edit History

      const obj = { ...data };
      const obj2 = {
        recordId,
        jsonData: obj,
        tableName: "instruction",
        userId,
      };

      const dataa = EditHistory.create(obj2);
      sendResponse(res, 200, response, "Success");
    }
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, e);
  }
});

// INSTRUCTON LOGS
module.exports.createClientQuotaIns = catchAsync(async (req, res, next) => {
  try {
    const { data, userId, recordId } = req.body;
    //check whetere the instruction for user is alreday presents
    const check = await ClientQuotaSchema.find({ clientId: data.clientId });
    if (check.length === 0) {
      const response = await ClientQuotaSchema.create(data);
      sendResponse(res, 200, response, "Success");
    } else {
      const response = await ClientQuotaSchema.updateOne({ clientId: data.clientId }, { $set: data });
      // Fot the Edit History
      await Order_Q_Instr.create({ ...data, updatedBy: req.user.userId, clientId: recordId });
      const obj = { ...data };
      const obj2 = {
        recordId,
        jsonData: obj,
        tableName: "instruction",
        userId,
      };

      // const dataa = EditHistory.create(obj2);
      sendResponse(res, 200, response, "Success");
    }
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, e);
  }
});

//
module.exports.getOrderLogs = catchAsync(async (req, res, next) => {
  try {
    const { clientId } = req.body;
    const response = await Order_Q_Instr.find({ clientId });
    sendResponse(res, 200, response, "Success");
  } catch (error) {
    console.log(error);
    sendResponse(res, 201, {}, error);
  }
});
module.exports.getMfgLogs = catchAsync(async (req, res, next) => {
  try {
    const { clientId } = req.body;
    const response = await Mfg_Instrucion_Log.find({ clientId }).sort({ updatedAt: -1 });
    sendResponse(res, 200, response, "Success");
  } catch (error) {
    console.log(error);
    sendResponse(res, 201, {}, error);
  }
});
module.exports.getDisaptchLogs = catchAsync(async (req, res, next) => {
  try {
    const { clientId } = req.body;
    const response = await DispatchLogs.find({ clientId }).sort({ updatedAt: -1 });
    sendResponse(res, 200, response, "Success");
  } catch (error) {
    console.log(error);
    sendResponse(res, 201, {}, error);
  }
});

module.exports.getCombineData = catchAsync(async (req, res, next) => {
  try {
    const { dataIds } = req.body;

    dataIds.forEach(async (id) => {
      const clientDetails = await Client.findById(id);
      const contacts = await ClientContact.find({
        clientId: clientDetails._id,
      });
    });
  } catch (error) {
    console.log(error);
    sendResponse(res, 201, {}, error);
  }
});
module.exports.uploadSheetData = catchAsync(async (req, res, next) => {
  try {
    const { sheetData } = req.body;

    if (!sheetData || sheetData.length === 0) {
      return sendResponse(res, 400, {}, "Sheet data is required");
    }

    const clientArr = ["companyName", "companyType", "createdBy", "updatedBy", "status", "priority", "pan", "gst", "accountManager", "reference", "limit", "email", "city", "state", "country"];
    const addressArr = ["addressType", "addressLine1", "addressLine2", "country", "state", "city", "clientId", "zipCode"];

    for (const ele of sheetData) {
      // 1. Extract client data
      let clientObj = {};

      clientArr.forEach((key) => {
        if (key === "city") clientObj.city = ele.client_City || "";
        else if (key === "state") clientObj.state = ele.client_State || "";
        else if (key === "country") clientObj.country = ele.client_Country || "";
        else clientObj[key] = ele[key] || "";
      });

      // Create Client
      const client = await Client.create(clientObj);
      if (!client) continue;

      // 2. Extract Contact Data
      let contactList = [];
      let addressList = [];

      const keys = Object.keys(ele);
      const contactKeys = keys.filter((key) => key.includes("_"));

      for (let i = 1; i <= contactKeys.length; i++) {
        if (ele[`name_${i}`] || ele[`mobile_Number_${i}`] || ele[`designation_${i}`] || ele[`address_${i}`] || ele[`alternate_Mobile_Number_${i}`]) {
          contactList.push({
            name: ele[`name_${i}`] || "--",
            mobile_Number: ele[`mobile_Number_${i}`] || "",
            alternate_Mobile_Number: ele[`alternate_Mobile_Number_${i}`] || "",
            mail: ele[`mail_${i}`] || "",
            designation: ele[`designation_${i}`] || "",
            address: ele[`address_${i}`] || "",
            clientId: client._id,
          });
        }
      }

      // 3. Extract Address Data
      let addressObj = {};
      addressArr.forEach((key) => (addressObj[key] = ele[key] || ""));
      addressObj.clientId = client._id;
      addressList.push(addressObj);

      // 4. Extract Multiple Addresses
      const addressKeys = keys.filter((key) => key.includes("$"));
      for (let i = 0; i < addressKeys.length; i++) {
        if (ele[`addressType$${i}`] || ele[`addressLine1$${i}`] || ele[`addressLine2$${i}`] || ele[`country$${i}`] || ele[`state$${i}`] || ele[`city$${i}`]) {
          addressList.push({
            addressType: ele[`addressType$${i}`] || "",
            addressLine1: ele[`addressLine1$${i}`] || "",
            addressLine2: ele[`addressLine2$${i}`] || "",
            country: ele[`country$${i}`] || "",
            state: ele[`state$${i}`] || "",
            city: ele[`city$${i}`] || "",
            zipCode: ele[`zipCode$${i}`] || "",
            clientId: client._id,
          });
        }
      }

      // Insert contacts and addresses
      const insertedContacts = await ClientContact.insertMany(contactList);
      const insertedAddresses = await ClientAddress.insertMany(addressList);

      // Update client with contact & address IDs
      await Client.findByIdAndUpdate(
        client._id,
        {
          $set: { contact: insertedContacts.map((c) => c._id), address: insertedAddresses.map((a) => a._id) },
        },
        { new: true }
      );
    }

    sendResponse(res, 200, sheetData, "Success");
  } catch (error) {
    console.error(error);
    sendResponse(res, 500, {}, "Internal Server Error");
  }
});

module.exports.createClient = catchAsync(async (req, res, next) => {
  try {
    let { client, contact = [], address = [], visitingCards } = req.body;
    const user = await Client.create(client);
    let contactIds = [];
    let addressIds = [];

    if (address?.length > 0) {
      address = address.map((c) => {
        return { clientId: user._id, ...c };
      });
      // await ClientContact.insertMany(contact);
      const insertedAddress = await ClientAddress.insertMany(address);
      addressIds = insertedAddress.map((address) => address._id);
    }
    if (contact?.length > 0) {
      contact = contact.map((c) => {
        return { clientId: user._id, ...c };
      });

      const insertedContacts = await ClientContact.insertMany(contact);
      contactIds = insertedContacts.map((contact) => contact._id);
      // await ClientAddress.insertMany(address);
    }
    const updatedClient = await Client.findByIdAndUpdate(user._id, { $set: { contact: contactIds, address: addressIds, visitingCards: visitingCards } });

    sendResponse(res, 200, user, "Success");
  } catch (error) {
    console.error("Transaction aborted", error);
    sendResponse(res, 201, {}, error);
  }
});
module.exports.creatClientDocument = catchAsync(async (req, res, next) => {
  try {
    await ClientDocuments.create(req.body);
    sendResponse(res, 200, {}, "Success");
  } catch (error) {
    console.error("Transaction aborted", error);
    sendResponse(res, 201, {}, error);
  }
});
module.exports.createVendorDocument = catchAsync(async (req, res, next) => {
  try {
    const response = await VendorDocuments.create(req.body);
    sendResponse(res, 200, {}, "Success");
  } catch (error) {
    console.error("Transaction aborted", error);
    sendResponse(res, 201, {}, error);
  }
});
module.exports.createVisitingCard = catchAsync(async (req, res, next) => {
  try {
    const response = await VendorVisitingCard.create(req.body);
    sendResponse(res, 200, {}, "Success");
  } catch (error) {
    console.error("Transaction aborted", error);
    sendResponse(res, 201, {}, error);
  }
});
module.exports.createInstructions = catchAsync(async (req, res, next) => {
  try {
    const response = await MouInstruction.create(req.body);
    sendResponse(res, 200, {}, "Success");
  } catch (error) {
    console.error("Transaction aborted", error);
    sendResponse(res, 201, {}, error);
  }
});
module.exports.createNote = catchAsync(async (req, res, next) => {
  try {
    const response = await MouNote.create(req.body);

    sendResponse(res, 200, {}, "Success");
  } catch (error) {
    console.error("Transaction aborted", error);
    sendResponse(res, 201, {}, error);
  }
});

module.exports.createMou = catchAsync(async (req, res, next) => {
  try {
    const { mou, returnPolicy, clientId, userId, recordId, colourStoneRate, labourCharges, visibleColumns } = req.body;

    delete mou?.editHistory;
    let query = {};
    if (mou) {
      Object.entries(mou).forEach(([key, value]) => {
        query[key] = value;
      });
    }

    //creating logs
    delete query?.createdAt;
    await MouLog.create({
      ...query,
      userId,
      clientId,
      returnPolicy: returnPolicy,
    });

    // creating or updating mou
    const response = await FormModel.find({ clientId });
    if (!response.length > 0) {
      const data = await FormModel.create({
        clientId: clientId,
        userId,
        ...query,
        returnPolicy: returnPolicy,
        colourStoneRate: colourStoneRate,
        labourCharge: labourCharges,
        visibleColumns: visibleColumns,
      });

      sendResponse(res, 200, data, "Success");
    } else {
      const data = await FormModel.findOneAndUpdate(
        { clientId },
        {
          $set: { ...query, returnPolicy: returnPolicy, colourStoneRate: colourStoneRate, labourCharge: labourCharges, visibleColumns: visibleColumns },
          $push: { editHistory: userId },
        },
        { new: true }
      );
      // Fot the Edit History
      const obj = { ...mou };
      obj.returnPolicy = [...returnPolicy];
      const obj2 = { recordId, jsonData: obj, tableName: "mou", userId };

      // const dataa = await EditHistory.create(obj2);

      sendResponse(res, 200, data, "Success");
    }
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, JSON.stringify(e));
  }
});
module.exports.saveNewMou = catchAsync(async (req, res, next) => {
  try {
    const { mou, returnPolicy, clientId, userId, recordId, colourStoneRate, labourCharges, visibleColumns } = req.body;
    // console.log("mou", mou);
    // return;
    delete mou?.editHistory;

    let query = {};

    Object.entries(mou).forEach(([key, value]) => {
      query[key] = value;
    });

    // creating logs
    await job_Work_Mou.create({
      clientId: clientId,
      userId,
      ...query,
      returnPolicy: returnPolicy,
    });

    // creating or updating mou
    const response = await MouForm.find({ clientId });
    if (!response.length > 0) {
      const data = await MouForm.create({
        clientId: clientId,
        userId,
        ...query,
        returnPolicy: returnPolicy,
        colourStoneRate: colourStoneRate,
        labourCharge: labourCharges,
        visibleColumns: visibleColumns,
      });

      sendResponse(res, 200, data, "Success");
    } else {
      const data = await MouForm.findOneAndUpdate(
        { clientId },
        {
          $set: { ...query, returnPolicy: returnPolicy, colourStoneRate: colourStoneRate, labourCharge: labourCharges, visibleColumns: visibleColumns },
          $push: { editHistory: userId },
        },
        { new: true }
      );
      // Fot the Edit History

      const obj = { ...mou };
      obj.returnPolicy = [...returnPolicy];
      const obj2 = { recordId, jsonData: obj, tableName: "mou", userId };

      const dataa = await EditHistory.create(obj2);

      //
      sendResponse(res, 200, data, "Success");
    }
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, JSON.stringify(e));
  }
});

module.exports.createPreference = catchAsync(async (req, res, next) => {
  try {
    const { image, checkedItems, returnPolicy, clientId, addseries, userId, recordId } = req.body;
    const type = [];
    Object.entries(checkedItems).map(([key, value]) => {
      if (value) {
        type.push(key);
      }
    });
    const response = await ClientPreference.find({
      clientId: clientId,
    });

    if (response.length === 0) {
      await ClientPreference.create({
        type,
        photos: image,
        categoryTable: returnPolicy,
        clientId,
        mostSelected: addseries,
      });
      sendResponse(res, 200, {}, "Success");
    } else {
      await ClientPreference.findOneAndUpdate(
        { clientId: clientId },
        {
          $set: {
            type: type,
            photos: image,
            categoryTable: returnPolicy,
            mostSelected: addseries,
          },
        }
      );
      // Fot the Edit History

      const obj = { category: returnPolicy, image: image, addseries };

      const obj2 = {
        recordId,
        jsonData: obj,
        tableName: "preferences",
        userId,
      };

      const dataa = await EditHistory.create(obj2);
      sendResponse(res, 200, {}, "Success");
    }
  } catch (e) {
    console.log("Preference error", e);
    sendResponse(res, 201, {}, e);
  }
});

// UPDATE

module.exports.saveColumnAccess = catchAsync(async (req, res, next) => {
  try {
    const { id, visibleColumns, tblName } = req.body;
    const response = await ColumnAccess.findOneAndUpdate(
      {
        userId: id,
      },
      { userId: id, visibleColumns, tblName }
    );
    // const response = await Client.findByIdAndUpdate(id, { $set: updateField }, { new: true });
    sendResponse(res, 200, response, "Success");
  } catch (e) {
    sendResponse(res, 200, {}, "Success");
    console.log(e);
  }
});

module.exports.updateClientScore = catchAsync(async (req, res, next) => {
  try {
    const { clientScore } = req.body;
    let id = clientScore?._id;
    delete clientScore._id;
    const data = await ClientScore.findByIdAndUpdate(id, { $set: { ...clientScore } }, { new: true });
    sendResponse(res, 200, data, "Success");
  } catch (error) {
    sendResponse(res, 201, error, JSON.stringify(error));
  }
});

module.exports.updateVendor = catchAsync(async (req, res, next) => {
  try {
    const { vendorInfo } = req.body;
    const id = vendorInfo?._id;
    delete vendorInfo._id;
    console.log("venodr nfo", vendorInfo);
    const data = await Vendor.findByIdAndUpdate(id, { $set: { ...vendorInfo } }, { new: true });
    sendResponse(res, 200, data, "Success");
  } catch (error) {
    sendResponse(res, 201, error, JSON.stringify(error));
  }
});
module.exports.updateAddress = catchAsync(async (req, res, next) => {
  try {
    const { addressFormData } = req.body;
    const id = addressFormData._id;
    delete addressFormData._id;
    const data = await ClientAddress.findByIdAndUpdate(id, { $set: { ...addressFormData } }, { new: true });
    sendResponse(res, 200, data, "Success");
  } catch (error) {
    sendResponse(res, 201, error, JSON.stringify(error));
  }
});

module.exports.updateContact = catchAsync(async (req, res, next) => {
  try {
    const { contactFormData } = req.body;
    const id = contactFormData._id;
    delete contactFormData._id;
    const data = await ClientContact.findByIdAndUpdate(id, { $set: { ...contactFormData } }, { new: true });
    sendResponse(res, 200, data, "Success");
  } catch (error) {
    sendResponse(res, 201, error, JSON.stringify(error));
  }
});
module.exports.updateContactForView = catchAsync(async (req, res, next) => {
  try {
    const { contactFormData } = req.body;
    const id = contactFormData._id;
    delete contactFormData._id;
    const data = await ClientContact.findByIdAndUpdate(id, { $set: { ...contactFormData } }, { new: true });
    sendResponse(res, 200, data, "Success");
  } catch (error) {
    sendResponse(res, 201, error, JSON.stringify(error));
  }
});

module.exports.updateVisit = catchAsync(async (req, res, next) => {
  try {
    const { clientId, newVisit } = req.body;
    const data = await ClientVisit.findOneAndUpdate({ clientId }, newVisit, {
      new: true,
    });
    // const data = await Client.findByIdAndUpdate(_id, { viewName: "" }, { new: true });
    sendResponse(res, 200, data, "Success");
  } catch (error) {
    sendResponse(res, 201, error, JSON.stringify(error));
  }
});
module.exports.createVisit = catchAsync(async (req, res, next) => {
  try {
    const { visit } = req.body;
    const data = await ClientVisit.create(visit);
    sendResponse(res, 200, data, "Success");
  } catch (error) {
    console.log(error);
    sendResponse(res, 201, error, JSON.stringify(error));
  }
});

module.exports.updateClients = catchAsync(async (req, res, next) => {
  try {
    const { viewName, _id } = req.body;
    const data = await Client.findByIdAndUpdate(_id, { viewName: "" }, { new: true });
    sendResponse(res, 200, data, "Success");
  } catch (error) {
    sendResponse(res, 201, error, JSON.stringify(error));
  }
});
module.exports.updateClient = catchAsync(async (req, res, next) => {
  try {
    let contactIds = [];
    let addressIds = [];
    let { client, contact, address, userId, visitingCards } = req.body;
    if (contact?.length > 0) {
      contact = contact.map((c) => {
        return { clientId: client._id, ...c };
      });

      const insertedContacts = await ClientContact.insertMany(contact);
      contactIds = insertedContacts.map((contact) => contact._id);
    }

    // console.log("insertedContacts ", insertedContacts);
    if (address?.length > 0) {
      address = address.map((c) => {
        return { clientId: client._id, ...c };
      });
      const insertedAddress = await ClientAddress.insertMany(address);
      addressIds = insertedAddress.map((addresss) => address._id);
    }

    // console.log("insertedAddress ", insertedAddress);
    // return;
    delete client?.editHistory;
    const updateFields = { ...client };
    delete updateFields.contact;
    delete updateFields.address;
    delete updateFields.editHistory;

    // If visitingCards needs to be replaced, include it in $set
    if (visitingCards?.length) {
      updateFields.visitingCards = visitingCards;
    }

    const user = await Client.findByIdAndUpdate(
      client._id,
      {
        $set: updateFields, // Corrected $set usage
        $push: {
          ...(userId && { editHistory: userId }),
          ...(contactIds?.length && { contact: { $each: contactIds } }),
          ...(addressIds?.length && { address: { $each: addressIds } }),
        },
      },
      { new: true }
    );

    // const user = await Client.findByIdAndUpdate(
    //   client._id, // Pass only the ID
    //   {
    //     $set: client, // Update fields from the `client` object
    //     $push: {
    //       editHistory: userId,
    //     },
    //     $push: {
    //       contact: { $each: contactIds },
    //       address: { $each: addressIds },
    //       visitingCards: { $each: visitingCards },
    //     },
    //   },
    //   { new: true } // Returns the updated document
    // );

    sendResponse(res, 200, user, "Success");
  } catch (error) {
    console.log("error", error);
    sendResponse(res, 201, error, JSON.stringify(error));
  }
});
// module.exports.updateClient = catchAsync(async (req, res, next) => {
//   try {
//     let contactIds = []; // Initialize empty arrays to avoid undefined issues
//     let addressIds = [];
//     let { client, contact = [], address = [], userId } = req.body;
//     console.log("clients", client);
//     console.log("contact", contact);
//     console.log("address", address);
//     console.log("userId", userId);

//     // Insert multiple contacts if provided
//     if (contact.length > 0) {
//       const insertedContacts = await ClientContact.insertMany(contact.map((c) => ({ clientId: client._id, ...c })));
//       contactIds = insertedContacts.map((c) => c._id);
//     }

//     // Insert multiple addresses if provided
//     if (address.length > 0) {
//       const insertedAddresses = await ClientAddress.insertMany(address.map((a) => ({ clientId: client._id, ...a })));
//       addressIds = insertedAddresses.map((a) => a._id);
//     }

//     // Remove unnecessary fields
//     delete client?.editHistory;

//     // Update client in a single operation
//     const user = await Client.findByIdAndUpdate(
//       client._id,
//       {
//         $set: client,
//         $push: {
//           editHistory: userId,
//           contacts: { $each: contactIds },
//           address: { $each: addressIds },
//         },
//       },
//       { new: true } // Return updated document
//     );
//     console.log("user", user);

//     sendResponse(res, 200, user, "Success");
//   } catch (error) {
//     console.log("Errpr ");
//     sendResponse(res, 500, error, JSON.stringify(error)); // Use 500 for errors
//   }
// });

// module.exports.updateClientView = catchAsync(async (req, res, next) => {
//   try {
//     const { arr, viewName, searchQuery } = req.body;

//     for (let i = 0; i < arr.length; i++) {
//       updates = {
//         viewName: viewName,
//         searchQuery: searchQuery,
//       };
//       await Client.findByIdAndUpdate(arr[i], { $set: updates }, { new: true });
//     }
//     sendResponse(res, 200, {}, "Success");
//   } catch (error) {
//     sendResponse(res, 201, error, JSON.stringify(error));
//     console.log(error);
//   }
// });

// GET
///////////////////////////
module.exports.getAllAddress = catchAsync(async (req, res) => {
  try {
    const { selectedClients } = req.body;
    const data = await ClientAddress.find({ clientId: { $in: selectedClients } }).populate({ path: "clientId", populate: { path: "contact" } });
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.getContact_Id = catchAsync(async (req, res) => {
  try {
    const { selectedClients } = req.body;
    const data = await ClientContact.find({ clientId: { $in: selectedClients } }).populate({ path: "clientId" });
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.getAllClientScores = catchAsync(async (req, res) => {
  try {
    const data = await ClientScore.find({}).populate("clientId");
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.getAllVendors = catchAsync(async (req, res) => {
  try {
    const data = await Vendor.find({});
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.getClientScore = catchAsync(async (req, res) => {
  try {
    const { id } = req.body;
    const data = await ClientScore.find({ clientId: id });
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});

module.exports.getVendors = catchAsync(async (req, res) => {
  try {
    const data = await Vendor.find({});
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.getAllVisits = catchAsync(async (req, res) => {
  try {
    const data = await ClientVisit.find({});
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.getAllVisitsForView = catchAsync(async (req, res) => {
  try {
    const data = await ClientVisit.find({});
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.getVisitWithClients = catchAsync(async (req, res) => {
  try {
    const data = await ClientVisit.find({}).populate("clientId");
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});

module.exports.getEditHistory = catchAsync(async (req, res) => {
  try {
    const data = await EditHistory.find({}).populate("userId").populate("recordId");
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});

module.exports.getAllViews = catchAsync(async (req, res) => {
  try {
    const data = await View.find({}, { CreatedAt: 0, UpdatedAt: 0 });
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.getAllVendorViews = catchAsync(async (req, res) => {
  try {
    const data = await VendorView.find({});
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.deleteVendorView = catchAsync(async (req, res) => {
  try {
    const { id } = req.body;
    const data = await VendorView.findByIdAndDelete(id);
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});

module.exports.getAllContact = catchAsync(async (req, res) => {
  try {
    const data = await ClientContact.find({});
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.getAllContactForView = catchAsync(async (req, res) => {
  try {
    const data = await ClientContact.find({});
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});

module.exports.getFlag = catchAsync(async (req, res) => {
  try {
    const data = await SheetSync.find({});
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});

module.exports.getVisits = catchAsync(async (req, res) => {
  try {
    const { id } = req.body;
    const data = await ClientVisit.find({ clientId: id });
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});

// CHANGED FOR THE NEW INSTRUCTION

module.exports.getInstructionss = catchAsync(async (req, res) => {
  try {
    const { clientId } = req.body;

    if (clientId) {
      const data = await ClientInstruction.find({ clientId }).populate();
    }
    const data = await ClientInstruction.find({ clientId });

    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});

module.exports.get_MFG_Instructionss = catchAsync(async (req, res) => {
  try {
    const { clientId } = req.body;

    if (clientId) {
      const data = await MFGInstruction.find({ clientId }).populate();
    }
    const data = await MFGInstruction.find({ clientId });

    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.getClientQuotaSchema = catchAsync(async (req, res) => {
  try {
    const { clientId } = req.body;
    const data = await ClientQuotaSchema.find({ clientId });
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.getDispatchInst = catchAsync(async (req, res) => {
  try {
    const { clientId } = req.body;

    if (clientId) {
      const data = await DispatchInstruction.find({ clientId }).populate();
    }
    const data = await DispatchInstruction.find({ clientId });

    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});

module.exports.getAddress = catchAsync(async (req, res) => {
  try {
    const clientAddress = await ClientAddress.find({ status: { $ne: "Deleted" } });
    sendResponse(res, 200, clientAddress, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.getAddressForDash = catchAsync(async (req, res) => {
  try {
    const clientAddress = await ClientAddress.find({});
    sendResponse(res, 200, clientAddress, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.getAddressForView = catchAsync(async (req, res) => {
  try {
    const clientAddress = await ClientAddress.find({});
    sendResponse(res, 200, clientAddress, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.gettAddressForDView = catchAsync(async (req, res) => {
  try {
    const clientAddress = await ClientAddress.find({});
    sendResponse(res, 200, clientAddress, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});

module.exports.getMouLogs = catchAsync(async (req, res) => {
  try {
    const { clientId } = req.body;
    const mouLogs = await MouLog.find({ clientId }).populate("clientId").populate("userId").sort({ createdAt: -1 }).exec();
    // console.log("Mou logs", mouLogs);
    sendResponse(res, 200, mouLogs, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.getJobWorkMou_Logs = catchAsync(async (req, res) => {
  try {
    const { clientId } = req.body;
    const mouLogs = await job_Work_Mou.find({ clientId }).populate("clientId").populate("userId").sort({ createdAt: -1 }).exec();
    sendResponse(res, 200, mouLogs, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.getAllMou = catchAsync(async (req, res, next) => {
  try {
    const mouData = await FormModel.find({}).populate("clientId").select("-editHistory");

    sendResponse(res, 200, mouData, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.getAllMouForView = catchAsync(async (req, res, next) => {
  try {
    const mouData = await FormModel.find({}).populate("clientId").select("-editHistory");
    sendResponse(res, 200, mouData, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});

module.exports.getMou = catchAsync(async (req, res, next) => {
  try {
    const { clientId } = req.body;
    const mouData = await FormModel.find({ clientId }).populate("returnPolicy").select("-updatedAt -__v ");
    sendResponse(res, 200, mouData, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.getNewMou = catchAsync(async (req, res, next) => {
  try {
    const { clientId } = req.body;
    const mouData = await MouForm.find({ clientId }).populate("returnPolicy").select("-updatedAt -__v ");
    sendResponse(res, 200, mouData, "Success");
  } catch (e) {
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});

module.exports.getPreferenceWithClient = catchAsync(async (req, res, next) => {
  try {
    const data = await ClientPreference.find({}).populate("clientId");
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    console.log("error while getting preference", e);
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.getAllPreference = catchAsync(async (req, res, next) => {
  try {
    const data = await ClientPreference.find({});
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    console.log("error while getting preference", e);
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.getInstructions = catchAsync(async (req, res, next) => {
  try {
    const data = await MouInstruction.find({});
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    console.log("error while getting preference", e);
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.getNotes = catchAsync(async (req, res, next) => {
  try {
    const data = await MouNote.find({});
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    console.log("error while getting preference", e);
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.getPreferences = catchAsync(async (req, res, next) => {
  try {
    const { clientId } = req.body;

    const data = await ClientPreference.find({ clientId });
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    console.log("error while getting preference", e);
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});

module.exports.getMostSelectedSeries = catchAsync(async (req, res, next) => {
  try {
    const selectedSeries = await dataMapping.find({});
    sendResponse(res, 200, selectedSeries, "Success");
  } catch (e) {
    console.log("Error in most selected series", e);
    sendResponse(res, 201, error, "failed");
  }
});
module.exports.getClients = catchAsync(async (req, res, next) => {
  try {
    const clients = await Client.find({ status: { $ne: "Deleted" } }, { address: 0, contact: 0 });

    let columnOrder = [
      "companyName",
      "companyType",
      "status",
      "accountManager",
      "priority",
      "email",
      "city",
      "State",
      "country",
      "gst",
      "gstFile",
      "pan",
      "panFile",
      "reference",
      "limit",
      "remark",
      "paymentReminderWpNo",
      "paymentReminderMail",
      "followUpBy",
      "tag",
      "birthDate",
      "anniversary",
      "clientType",
      "createdAt",
      "createdBy",
      "updatedAt",
      "updatedBy",
      "showMou",
      "showJobWorkMou",
      "_id",
      "visibleColumn",
      "visitingCards",
      "state",
      "phoneNumber",
      "companyEmail",
      "website",
    ];

    filterList = clients?.map((doc) => {
      let obj = {};
      columnOrder.forEach((colName) => {
        obj[colName] = doc[colName];
      });
      return obj;
    });
    // console.log("Filter lsit", filterList);
    sendResponse(res, 200, filterList, "Success");
  } catch (error) {
    sendResponse(res, 201, error, "failed");
  }
});

// this will show only the client which have logged in as account manager
// module.exports.getClients = catchAsync(async (req, res, next) => {
//   try {
//     const { user = {}, managers = {} } = req.body;
//     let clients;

//     const res = await Client.aggregate([
//       {
//         $lookup: {
//           from: "clientcontacts", // ✅ actual MongoDB collection name
//           localField: "contact",
//           foreignField: "_id",
//           as: "contactDetails",
//         },
//       },
//       // {
//       //   $match: {
//       //     companyName: "test",
//       //     "contactDetails.country": "India", // ✅ filter inside joined contact array
//       //   },
//       // },
//     ]);
//     console.log("res****", res);

//     if (user?.role === "SuperAdmin") {
//       clients = await Client.find(
//         {
//           status: { $ne: "Deleted" },
//         },
//         { address: 0, contact: 0 }
//       ).lean();
//     } else {
//       let filtered = Object.fromEntries(Object.entries(managers).filter(([key, val]) => val));
//       filtered[user?.name] = true;
//       let accountManagers = Object.keys(filtered);
//       clients = await Client.find(
//         {
//           status: { $ne: "Deleted" },
//           accountManager: { $in: accountManagers },
//         },
//         { address: 0, contact: 0 }
//       ).lean();
//     }
//     let columnOrder = [
//       "companyName",
//       "companyType",
//       "status",
//       "accountManager",
//       "priority",
//       "email",
//       "city",
//       "State",
//       "country",
//       "gst",
//       "gstFile",
//       "pan",
//       "panFile",
//       "reference",
//       "limit",
//       "remark",
//       "paymentReminderWpNo",
//       "paymentReminderWpNo",
//       "followUpBy",
//       "tag",
//       "birthDate",
//       "anniversary",
//       "clientType",
//       "createdAt",
//       "createdBy",
//       "updatedAt",
//       "updatedBy",
//       "showMou",
//       "showJobWorkMou",
//       "_id",
//       "visibleColumn",
//       "visitingCards",
//     ];

//     filterList = clients?.map((doc) => {
//       let obj = {};
//       columnOrder.forEach((colName) => {
//         obj[colName] = doc[colName];
//       });
//       return obj;
//     });
//     sendResponse(res, 200, filterList, "Success");
//   } catch (error) {
//     sendResponse(res, 201, error, "failed");
//   }
// });
module.exports.getVisibleCol = catchAsync(async (req, res, next) => {
  try {
    const { id } = req.body;
    const clients = await ColumnAccess.findOne({ userId: id });
    sendResponse(res, 200, clients, "Success");
  } catch (error) {
    sendResponse(res, 201, error, "failed");
  }
});

module.exports.getClientForView = catchAsync(async (req, res, next) => {
  try {
    const clients = await Client.find({ status: { $ne: "Deleted" } });
    sendResponse(res, 200, clients, "Success");
  } catch (error) {
    sendResponse(res, 201, error, "failed");
  }
});
module.exports.getClientsForNesView = catchAsync(async (req, res, next) => {
  try {
    const clients = await Client.find({ status: { $ne: "Deleted" } });
    sendResponse(res, 200, clients, "Success");
  } catch (error) {
    sendResponse(res, 201, error, "failed");
  }
});

module.exports.getClientForDash = catchAsync(async (req, res, next) => {
  try {
    const clients = await Client.find({ status: { $ne: "Deleted" } });
    sendResponse(res, 200, clients, "Success");
  } catch (error) {
    sendResponse(res, 201, error, "failed");
  }
});
module.exports.getClientForDoc = catchAsync(async (req, res, next) => {
  try {
    const clients = await Client.find({ status: { $ne: "Deleted" } });
    sendResponse(res, 200, clients, "Success");
  } catch (error) {
    sendResponse(res, 201, error, "failed");
  }
});
module.exports.getClientContacts = catchAsync(async (req, res, next) => {
  try {
    let { clientId } = req.body;
    const ClientID = new mongoose.Types.ObjectId(clientId);
    const clientsContacts = await ClientContact.find({ clientId: ClientID });
    sendResponse(res, 200, clientsContacts, "Success");
  } catch (error) {
    sendResponse(res, 201, error, "failed");
  }
});
module.exports.getClientAddress = catchAsync(async (req, res, next) => {
  try {
    let { clientId } = req.body;
    const clientsContacts = await ClientAddress.find({ clientId });
    sendResponse(res, 200, clientsContacts, "Success");
  } catch (error) {
    sendResponse(res, 201, error, "failed");
  }
});
module.exports.getClientDocuments = catchAsync(async (req, res, next) => {
  try {
    let { clientId } = req.body;
    const clientsContacts = await ClientDocuments.find({ clientId });
    sendResponse(res, 200, clientsContacts, "Success");
  } catch (error) {
    sendResponse(res, 201, error, "failed");
  }
});
module.exports.getClientDoc = catchAsync(async (req, res, next) => {
  try {
    let { clientId } = req.body;
    const clientsContacts = await ClientDocuments.find({ clientId });
    sendResponse(res, 200, clientsContacts, "Success");
  } catch (error) {
    sendResponse(res, 201, error, "failed");
  }
});
module.exports.getVendorDocument = catchAsync(async (req, res, next) => {
  try {
    let { vendorId } = req.body;
    const clientsContacts = await VendorDocuments.find({ vendorId });
    sendResponse(res, 200, clientsContacts, "Success");
  } catch (error) {
    sendResponse(res, 201, error, "failed");
  }
});
module.exports.getVednorDocuments = catchAsync(async (req, res, next) => {
  try {
    let { vendorId } = req.body;
    const result = await VendorDocuments.find({ vendorId });
    sendResponse(res, 200, result, "Success");
  } catch (error) {
    sendResponse(res, 201, error, "failed");
  }
});
module.exports.getVendorVisitingCard = catchAsync(async (req, res, next) => {
  try {
    let { vendorId } = req.body;
    const result = await VendorVisitingCard.find({ vendorId });
    sendResponse(res, 200, result, "Success");
  } catch (error) {
    sendResponse(res, 201, error, "failed");
  }
});

/////////////////         DELETE      ///////
module.exports.deleteView = catchAsync(async (req, res, next) => {
  try {
    let { id } = req.body;
    const data = await View.findByIdAndDelete(id);
    sendResponse(res, 200, data, "Success");
  } catch (error) {
    sendResponse(res, 201, error, "failed");
  }
});
module.exports.deleteVendor = catchAsync(async (req, res, next) => {
  try {
    let { id } = req.body;
    const data = await Vendor.findByIdAndDelete(id);
    sendResponse(res, 200, data, "Success");
  } catch (error) {
    sendResponse(res, 201, error, "failed");
  }
});

module.exports.deleteVisit = catchAsync(async (req, res, next) => {
  try {
    let { visitId } = req.body;
    const data = await ClientVisit.findByIdAndDelete(visitId);
    sendResponse(res, 200, data, "Success");
  } catch (error) {
    sendResponse(res, 201, error, "failed");
  }
});
module.exports.deleteInstruction = catchAsync(async (req, res, next) => {
  try {
    let { id } = req.body;
    let result = await MouInstruction.findByIdAndDelete(id);
    sendResponse(res, 200, result, "Success");
  } catch (error) {
    sendResponse(res, 500, error, "Failed");
  }
});
module.exports.deleteNote = catchAsync(async (req, res, next) => {
  try {
    let { id } = req.body;
    let result = await MouNote.findByIdAndDelete(id);
    sendResponse(res, 200, result, "Success");
  } catch (error) {
    sendResponse(res, 500, error, "Failed");
  }
});
module.exports.deleteChargeField = catchAsync(async (req, res, next) => {
  try {
    let { mouId, chargeId } = req.body;

    let result = await FormModel.findByIdAndUpdate(mouId, { $pull: { otherChargesFields: { _id: chargeId } } }, { new: true });
    sendResponse(res, 200, result, "Success");
  } catch (error) {
    sendResponse(res, 500, error, "Failed");
  }
});
module.exports.deleteChargeFieldJobWorkMou = catchAsync(async (req, res, next) => {
  try {
    let { mouId, chargeId } = req.body;

    let result = await MouForm.findByIdAndUpdate(mouId, { $pull: { otherChargesFields: { _id: chargeId } } }, { new: true });
    sendResponse(res, 200, result, "Success");
  } catch (error) {
    sendResponse(res, 500, error, "Failed");
  }
});
module.exports.deleteLabourField = catchAsync(async (req, res, next) => {
  try {
    let { mouId, labourId } = req.body;

    let result = await FormModel.findByIdAndUpdate(mouId, { $pull: { labourCharge: { _id: labourId } } }, { new: true });
    sendResponse(res, 200, result, "Success");
  } catch (error) {
    sendResponse(res, 500, error, "Failed");
  }
});
module.exports.deleteLabourFieldJobWorkMou = catchAsync(async (req, res, next) => {
  try {
    let { mouId, labourId } = req.body;
    let result = await MouForm.findByIdAndUpdate(mouId, { $pull: { labourCharge: { _id: labourId } } }, { new: true });
    sendResponse(res, 200, result, "Success");
  } catch (error) {
    sendResponse(res, 500, error, "Failed");
  }
});

module.exports.updateInstruction = catchAsync(async (req, res, next) => {
  try {
    let { id, data } = req.body;
    if (data === "") {
      throw new Error("data");
      return;
    }
    let result = await MouInstruction.findByIdAndUpdate(id, { $set: { title: data } }, { new: true }); // Added { new: true } to return the updated document
    sendResponse(res, 200, result, "Success");
  } catch (error) {
    sendResponse(res, 500, error, "Failed");
  }
});
module.exports.updateNote = catchAsync(async (req, res, next) => {
  try {
    let { id, data } = req.body;
    if (data === "") {
      throw new Error("data");
      return;
    }
    let result = await MouNote.findByIdAndUpdate(id, { $set: { title: data } }, { new: true }); // Added { new: true } to return the updated document
    sendResponse(res, 200, result, "Success");
  } catch (error) {
    sendResponse(res, 500, error, "Failed");
  }
});
module.exports.deletePhoto = catchAsync(async (req, res, next) => {
  try {
    const { image, imageIndex, clientId } = req.body;
    let img = image[imageIndex];
    const filePath = path.resolve(__dirname, "..", "..", "static", "files", `${img}`);
    const response = await ClientPreference.updateOne({ clientId }, { $pull: { photos: img } });
    if (response.modifiedCount > 0) {
      fs.access(filePath, fs.constants.F_OK, (err) => {
        if (err) {
          return;
        }
        fs.unlink(filePath, (err) => {
          if (err) {
            return;
          }
        });
      });
      sendResponse(res, 200, response, "Success");
    }
  } catch (e) {
    sendResponse(res, 201, e, "failed");
  }
});

module.exports.deleteClientDocument = catchAsync(async (req, res, next) => {
  try {
    const { documentId, documentName } = req.body;

    const filePath = path.resolve(__dirname, "..", "..", "static", "files", `${documentName}`);
    const response = await ClientDocuments.findOneAndDelete({
      documentFile: documentName,
    });

    if (response) {
      fs.access(filePath, fs.constants.F_OK, (err) => {
        if (err) {
          console.log("File does not exist:", filePath);
          return;
        }
        fs.unlink(filePath, (err) => {
          if (err) {
            console.error("Error while deleting file from static folder:", err);
            return;
          }
          console.log(`file was deleted`);
        });
      });
      sendResponse(res, 200, response, "Success");
    }
  } catch (e) {
    sendResponse(res, 201, e, "failed");
  }
});
module.exports.deleteVendorDoc = catchAsync(async (req, res, next) => {
  try {
    const { documentId, documentName } = req.body;
    const filePath = path.resolve(__dirname, "..", "..", "static", "files", `${documentName}`);
    const response = await VendorDocuments.findOneAndDelete({
      documentFile: documentName,
    });

    if (response) {
      fs.access(filePath, fs.constants.F_OK, (err) => {
        if (err) {
          console.log("File does not exist:", filePath);
          return;
        }
        fs.unlink(filePath, (err) => {
          if (err) {
            console.error("Error while deleting file from static folder:", err);
            return;
          }
          console.log(`file was deleted`);
        });
      });
      sendResponse(res, 200, response, "Success");
    }
  } catch (e) {
    sendResponse(res, 201, e, "failed");
  }
});
module.exports.deletClientDoc = catchAsync(async (req, res, next) => {
  try {
    const { documentId, documentName } = req.body;

    const filePath = path.resolve(__dirname, "..", "..", "static", "files", `${documentName}`);
    const response = await ClientDocuments.findOneAndDelete({
      documentFile: documentName,
    });

    if (response) {
      fs.access(filePath, fs.constants.F_OK, (err) => {
        if (err) {
          console.log("File does not exist:", filePath);
          return;
        }
        fs.unlink(filePath, (err) => {
          if (err) {
            console.error("Error while deleting file from static folder:", err);
            return;
          }
          console.log(`file was deleted`);
        });
      });
      sendResponse(res, 200, response, "Success");
    }
  } catch (e) {
    sendResponse(res, 201, e, "failed");
  }
});

module.exports.deleteVendorDocument = catchAsync(async (req, res, next) => {
  try {
    const { documentId, documentName } = req.body;

    const filePath = path.resolve(__dirname, "..", "..", "static", "files", `${documentName}`);
    const response = await VendorDocuments.findOneAndDelete({
      documentFile: documentName,
    });

    if (response) {
      fs.access(filePath, fs.constants.F_OK, (err) => {
        if (err) {
          console.log("File does not exist:", filePath);
          return;
        }
        fs.unlink(filePath, (err) => {
          if (err) {
            console.error("Error while deleting file from static folder:", err);
            return;
          }
          console.log(`file was deleted`);
        });
      });
      sendResponse(res, 200, response, "Success");
    }
  } catch (e) {
    sendResponse(res, 201, e, "failed");
  }
});

module.exports.deleteVisitingCard = catchAsync(async (req, res, next) => {
  try {
    const { documentId, documentName } = req.body;

    const filePath = path.resolve(__dirname, "..", "..", "static", "files", `${documentName}`);
    const response = await VendorVisitingCard.findOneAndDelete({
      documentFile: documentName,
    });

    if (response) {
      fs.access(filePath, fs.constants.F_OK, (err) => {
        if (err) {
          console.log("File does not exist:", filePath);
          return;
        }
        fs.unlink(filePath, (err) => {
          if (err) {
            console.error("Error while deleting file from static folder:", err);
            return;
          }
          console.log(`file was deleted`);
        });
      });
      sendResponse(res, 200, response, "Success");
    }
  } catch (e) {
    sendResponse(res, 201, e, "failed");
  }
});

module.exports.deleteClientForNesView = catchAsync(async (req, res, next) => {
  try {
    let { clientId } = req.body;
    await Client.findOneAndUpdate({ _id: clientId }, { status: "Deleted" });
    sendResponse(res, 200, {}, "Success");
  } catch (error) {
    sendResponse(res, 201, error, "failed");
  }
});

module.exports.deleteClient = catchAsync(async (req, res, next) => {
  try {
    let { clientId } = req.body;
    await Client.findOneAndUpdate({ _id: clientId }, { status: "Deleted" });
    sendResponse(res, 200, {}, "Success");
  } catch (error) {
    sendResponse(res, 201, error, "failed");
  }
});
module.exports.deleteClientContact = catchAsync(async (req, res, next) => {
  try {
    let { contactId } = req.body;
    await ClientContact.findOneAndDelete({ _id: contactId });
    sendResponse(res, 200, {}, "Success");
  } catch (error) {
    sendResponse(res, 201, error, "failed");
  }
});
module.exports.deleteClientAddress = catchAsync(async (req, res, next) => {
  try {
    let { addressId } = req.body;
    await ClientAddress.findOneAndDelete({ _id: addressId });
    sendResponse(res, 200, {}, "Success");
  } catch (error) {
    sendResponse(res, 201, error, "failed");
  }
});
module.exports.deleteClientDocuments = catchAsync(async (req, res, next) => {
  try {
    let { documentId } = req.body;
    await ClientDocuments.findOneAndDelete({ _id: documentId });

    sendResponse(res, 200, {}, "Success");
  } catch (error) {
    sendResponse(res, 201, error, "failed");
  }
});

// module.exports.umlinkImage = catchAsync(async (req, res, next) => {
//   try {
//     const fileName = req.params.fileName;
//     const uploadPath = "static/files";
//     const filPath = path.join(uploadPath, fileName);

//     fs.unlink(filPath, (err) => {
//       if (err) {
//         return res.status(500).sned("Error while deleting file");
//       }
//       res.send(`Photo deleted${fileName}`);
//     });
//   } catch (e) {
//     sendResponse(res, 201, e, "failed");
//   }
// });

module.exports.getClientPagination = catchAsync(async (req, res, next) => {
  try {
    const page = req.query.page;
    const limit = req.query.limit;
    const skip = (page - 1) * limit;

    const client = await Client.find().skip(skip).sort({ createdAt: 1 }).limit(limit);
    const totalDoc = await Client.countDocuments();
    sendResponse(res, 200, { client, totalDoc }, "failed");
  } catch (e) {
    sendResponse(res, 201, error, "failed");
  }
});

module.exports.missingFieldUser = catchAsync(async (req, res, next) => {
  try {
    const excludedFields = ["createdBy", "priority", "sheetIndex", "editHistory", "clientId", "updatedBy", "_id", "__v", "createdAt", "CreatedAt"];
    const clientSchemaPaths = Object.keys(Client.schema.paths).filter((path) => !excludedFields.includes(path));
    const contactSchemaPaths = Object.keys(ClientAddress.schema.paths).filter((path) => !excludedFields.includes(path));
    const addressSchemaPaths = Object.keys(ClientContact.schema.paths).filter((path) => !excludedFields.includes(path));
    // const mouSchemaPaths = Object.keys(FormModel.schema.paths).filter((path) => !excludedFields.includes(path));
    const dispatchInsSchemaPaths = Object.keys(DispatchInstruction.schema.paths).filter((path) => !excludedFields.includes(path));
    const orderInsSchemaPaths = Object.keys(ClientInstruction.schema.paths).filter((path) => !excludedFields.includes(path));
    const mfgInsSchemaPaths = Object.keys(MFGInstruction.schema.paths).filter((path) => !excludedFields.includes(path));
    const clientDocSchemaPaths = Object.keys(ClientDocument.schema.paths).filter((path) => !excludedFields.includes(path));
    const clientScoringSchemaPaths = Object.keys(ClientScore.schema.paths).filter((path) => !excludedFields.includes(path));

    const allFilds = [
      ...clientSchemaPaths,
      ...contactSchemaPaths,
      ...addressSchemaPaths,
      ...dispatchInsSchemaPaths,
      ...orderInsSchemaPaths,
      ...mfgInsSchemaPaths,
      ...clientDocSchemaPaths,
      ...clientScoringSchemaPaths,
    ];

    const users = await Client.find({}).select("-createdBy -priority -sheetIndex -updatedBy").populate("address").populate("contact");

    const result = users
      .map((user) => {
        const missingFields = allFilds.filter((field) => !user[field]);
        return {
          companyName: user?.companyName,
          email: user?.email,
          missingFields,
        };
      })
      .filter((user) => user.missingFields.length > 0);
    sendResponse(res, 200, result, "failed");
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, "failed");
  }
});

// -----------------------------------------------------------------
module.exports.updateKYC = catchAsync(async (req, res, next) => {
  try {
    const { userId, gst, pan, limit, gstFile, panFile } = req.body;
    const response = await Client.findByIdAndUpdate(
      userId,
      { $set: { gst, pan, limit, gstFile, panFile } },
      { new: true } // Ensures updated document is returned & validates input
    );

    if (!response) {
      return sendResponse(res, 404, null, "Client not found");
    }

    sendResponse(res, 200, response, "Success");
  } catch (e) {
    sendResponse(res, 500, e.message, "Failed");
  }
});

module.exports.deleteInstrucion = catchAsync(async (req, res) => {
  try {
    const { recordId, collection, action } = req.body;
    const modal = mongoose.models[collection];
    if (!modal) {
      return sendResponse(res, 400, null, "Invalid Collection name");
    }

    if (action) {
      const response = await modal.deleteMany({});
      return sendResponse(res, 200, response, "Success");
    }
    const response = await modal.findByIdAndDelete(recordId);
    sendResponse(res, 200, response, "Success");
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, response, "Failed");
  }
});

module.exports.getColourStone = catchAsync(async (req, res, next) => {
  try {
    const { id } = req.body;
    const data = await ColourStoneFields.findOne({ clientId: id });
    sendResponse(res, 200, data, "Success");
  } catch (e) {
    console.log("error while getting preference", e);
    sendResponse(res, 201, e, JSON.stringify(e));
  }
});
module.exports.addColourStone = catchAsync(async (req, res, next) => {
  try {
    const { fields, id } = req.body;

    if (!id || !fields) {
      return sendResponse(res, 400, null, "Invalid request data");
    }

    // Update if the clientId exists, otherwise create a new entry
    const updateCollection = await ColourStoneFields.findOneAndUpdate(
      { clientId: id },
      { $set: { fields } },
      { new: true, upsert: true, runValidators: true } // Returns updated/new document, ensures validation
    );

    sendResponse(res, 200, updateCollection, "Success");
  } catch (e) {
    console.error("Error while updating colourStone:", e);
    sendResponse(res, 500, null, "Internal Server Error");
  }
});
module.exports.jobWorkColourStone = catchAsync(async (req, res, next) => {
  try {
    const { fields, id } = req.body;

    if (!id || !fields) {
      return sendResponse(res, 400, null, "Invalid request data");
    }

    // Update if the clientId exists, otherwise create a new entry
    const updateCollection = await JobWorkColourStone.findOneAndUpdate(
      { clientId: id },
      { $set: { fields } },
      { new: true, upsert: true, runValidators: true } // Returns updated/new document, ensures validation
    );

    sendResponse(res, 200, updateCollection, "Success");
  } catch (e) {
    console.error("Error while updating colourStone:", e);
    sendResponse(res, 500, null, "Internal Server Error");
  }
});
module.exports.getTagedClients = catchAsync(async (req, res, next) => {
  try {
    const { page, limit } = req.query;
    const skip = (page - 1) * limit;
    const totalDocuments = await Client.countDocuments();
    const response = await Client.find().skip(skip).limit(limit).select("companyName tag showMou showJobWorkMou");

    sendResponse(res, 200, { response, totalDocuments }, "Success");
  } catch (e) {
    sendResponse(res, 500, null, "Internal Server Error");
  }
});
module.exports.createTag = catchAsync(async (req, res, next) => {
  try {
    const { clientId, tag } = req.body;
    const response = await Client.findByIdAndUpdate(clientId, { $set: { tag: tag } });

    sendResponse(res, 200, response, "Success");
  } catch (e) {
    sendResponse(res, 500, null, "Internal Server Error");
  }
});

module.exports.saveBtnAccess = catchAsync(async (req, res, next) => {
  try {
    const { userId, name, checked } = req.body;
    // Find or create BtnAccess document
    const response = await BtnAccess.findOneAndUpdate({ userId }, { $set: { [`permissions.${name}`]: checked } }, { new: true, upsert: true, setDefaultsOnInsert: true });
    // Check if response exists before using _id
    if (!response) {
      return sendResponse(res, 500, null, "Failed to update BtnAccess");
    }
    await User.findOneAndUpdate({ _id: userId }, { $addToSet: { BtnAccess: response._id } });
    sendResponse(res, 200, response, "Success");
  } catch (error) {
    console.error("Error in saveBtnAccess:", error);
    sendResponse(res, 500, null, "Internal Server Error");
  }
});
module.exports.createInfo = catchAsync(async (req, res, next) => {
  try {
    const { record } = req.body;
    let response;
    if (record?._id) {
      response = await Client.findByIdAndUpdate(record?._id, record, { new: true });
    } else {
      response = await Client.create(record);
    }

    sendResponse(res, 200, response, "Success");
  } catch (error) {
    console.error("Error in saveBtnAccess:", error);
    sendResponse(res, 500, null, "Internal Server Error");
  }
});
module.exports.getPaymentTerm = catchAsync(async (req, res, next) => {
  try {
    const { paymentTerm, paymentTermOptions } = req.body;
    const response = await FormModel.find({ diamondPaymentTerms: paymentTermOptions?.value }, { clientId: 1, goldPaymentTerms: 1, diamondPaymentTerms: 1 }).populate("clientId");
    sendResponse(res, 200, response, "Success");
  } catch (error) {
    console.error("Error in saveBtnAccess:", error);
    sendResponse(res, 500, null, "Internal Server Error");
  }
});
// module.exports.deleteColourstone = catchAsync(async (req, res, next) => {
//   try {
//     const { id, record } = req.body;
//     const response = await ColourStoneFields.findByIdAndUpdate(id, { $pull: { fields: { name: record?.name } } }, { new: true });
//     sendResponse(res, 200, response, "Success");
//   } catch (error) {
//     console.error("Error in saveBtnAccess:", error);
//     sendResponse(res, 500, null, "Internal Server Error");
//   }
// });
module.exports.deleteColourstone = catchAsync(async (req, res, next) => {
  try {
    const { id, record } = req.body;

    if (!id || !record?.name || !record?.title) {
      return sendResponse(res, 400, null, "Missing required fields: id, name, or title");
    }

    const response = await ColourStoneFields.findByIdAndUpdate(
      id,
      {
        $pull: {
          fields: {
            name: record.name,
            title: record.title,
          },
        },
      },
      { new: true }
    );

    sendResponse(res, 200, response, "Success");
  } catch (error) {
    console.error("Error in deleteColourstone:", error);
    sendResponse(res, 500, null, "Internal Server Error");
  }
});

module.exports.deleteJobWorkColourstone = catchAsync(async (req, res, next) => {
  try {
    const { id, record } = req.body;
    const response = await JobWorkColourStone.findByIdAndUpdate(id, { $pull: { fields: { name: record?.name } } }, { new: true });
    sendResponse(res, 200, response, "Success");
  } catch (error) {
    console.error("Error in saveBtnAccess:", error);
    sendResponse(res, 500, null, "Internal Server Error");
  }
});
module.exports.getUsers = catchAsync(async (req, res, next) => {
  try {
    const response = await User.find({}, { name: 1, userId: 1 });
    const modifiedRespone = response?.map((ele) => {
      return { name: ele?.name, displayName: ele?.name, data: ele };
    });
    sendResponse(res, 200, modifiedRespone, "Success");
  } catch (error) {
    console.error("Error in saveBtnAccess:", error);
    sendResponse(res, 500, null, "Internal Server Error");
  }
});
module.exports.clients = catchAsync(async (req, res, next) => {
  try {
    const response = await Client.find({}, { companyName: 1 });
    const modifiedRespone = response?.map((ele) => {
      return { name: ele?.companyName, displayName: camelCaseToEnglish(ele?.companyName), data: ele };
    });
    sendResponse(res, 200, modifiedRespone, "Success");
  } catch (error) {
    console.error("Error in saveBtnAccess:", error);
    sendResponse(res, 500, null, "Internal Server Error");
  }
});
module.exports.deleteDoc = catchAsync(async (req, res, next) => {
  try {
    let schemas = [ClientQuotaSchema, MFGInstruction, DispatchInstruction];
    const { id, record, index } = req.body;

    const response = await schemas[index].updateOne({ _id: id }, { $pull: { documentFile: record } });
    // const modifiedRespone = response?.map((ele) => {
    //   return { name: ele?.companyName, displayName: camelCaseToEnglish(ele?.companyName), data: ele };
    // });

    sendResponse(res, 200, response, "Success");
  } catch (error) {
    console.error("Error in saveBtnAccess:", error);
    sendResponse(res, 500, null, "Internal Server Error");
  }
});
module.exports.getAccountManager = catchAsync(async (req, res, next) => {
  try {
    const response = await User.find({ accountManager: true }, { name: 1, userId: 1 });
    const modifiedRespone = response?.map((ele) => {
      return { name: ele?.name, displayName: ele?.name, data: ele };
    });
    sendResponse(res, 200, modifiedRespone, "Success");
  } catch (error) {
    console.error("Error in saveBtnAccess:", error);
    sendResponse(res, 500, null, "Internal Server Error");
  }
});
module.exports.createContact = catchAsync(async (req, res, next) => {
  try {
    const { contactFormData, clientId } = req.body;
    let contact = { ...contactFormData, clientId };
    const response = await ClientContact.create(contact);
    console.log("RESponse", response);
    await Client.findByIdAndUpdate(clientId, { $push: { contact: response._id } });

    sendResponse(res, 200, response, "Success");
  } catch (error) {
    console.error("Error in saveBtnAccess:", error);
    sendResponse(res, 500, null, "Internal Server Error");
  }
});
module.exports.crateAddress = catchAsync(async (req, res, next) => {
  try {
    const { addressFormData, clientId } = req.body;
    let contact = { ...addressFormData, clientId };
    const response = await ClientAddress.create(contact);
    await Client.findByIdAndUpdate(clientId, { $push: { address: response._id } });

    sendResponse(res, 200, response, "Success");
  } catch (error) {
    console.error("Error in saveBtnAccess:", error);
    sendResponse(res, 500, null, "Internal Server Error");
  }
});
