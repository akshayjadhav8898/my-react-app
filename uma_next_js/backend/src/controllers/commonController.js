const { v4: uuidv4 } = require("uuid");
const { catchAsync } = require("./errorController");
const { sendResponse } = require("./responseController");
const { verifyToken } = require("../../util/utils");
const multer = require("multer");

// Import Modals
const User = require("../models/User");
const Teams = require("../models/teams");
const TeamMembers = require("../models/teamMembers");
const DropDowns = require("../models/dropdowns");
const DropDownsValues = require("../models/dropdownsValues");
const googleForms = require("../models/googlForms");

// const OrganizationalType = require("../models/organ")

const collectionMap = {
  User,
  Teams,
  TeamMembers,
  DropDowns,
  DropDownsValues,
};

module.exports.getData = catchAsync(async (req, res, next) => {
  const { use, query } = req.body;

  const collection = collectionMap[use];

  const data = await collection.find(query);

  sendResponse(res, 200, data);
});
module.exports.postData = catchAsync(async (req, res, next) => {
  const { use, record } = req.body;
  const collection = collectionMap[use];
  let data = await collection.create(record);
  sendResponse(res, 200, data);
});
module.exports.updateData = catchAsync(async (req, res, next) => {
  const { use, find, updatData } = req.body;
  const collection = collectionMap[use];
  const data = await collection.findOneAndUpdate(find, updatData, {
    new: true,
    runValidator: true,
  });
  sendResponse(res, 200, data);
});
module.exports.deleteData = catchAsync(async (req, res, next) => {
  const { use, query } = req.body;
  if (!query || !Object.entries(query).length) sendResponse(res, 201, {}, "No query sent");
  const collection = collectionMap[use];
  // const data = await collection.updateMany(query, {IsDeleted:true})
  const data = await collection.deleteMany(query);
  sendResponse(res, 200, data);
});

module.exports.authenticateUser = catchAsync(async (req, res, next) => {
  let token = req.cookies.token;
  if (!token) {
    return sendResponse(res, 401, {}, "Not Authorised");
  }
  let userEmail = await verifyToken(token);
  if (!userEmail) {
    return sendResponse(res, 401, {}, "Not Authorised");
  }
  let user = await User.findOne({ email: userEmail.email });
  if (!user) {
    return sendResponse(res, 401, {}, "Not Authorised");
  }
  req.user = user;
  next();
});

// Multer Setting
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "static/files/"); // Files will be stored in the 'uploads' directory
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + uuidv4() + "__" + file.originalname); // Rename files to include a timestamp
  },
});
module.exports.uploadImage = multer({ storage: storage });

module.exports.upload = catchAsync(async (req, res, next) => {
  if (!req.file) {
    return res.status(400).send("No file uploaded.");
  }
  sendResponse(res, 200, { filename: req.file.filename }, "file uploaded succesfully");
});

//Google Form api

module.exports.postGoogleForm = catchAsync(async (req, res, next) => {
  try {
    const { formData } = req.body;

    const data = await googleForms.create(formData);

    sendResponse(res, 200, data, "Success");
  } catch (e) {
    sendResponse(res, 201, {}, "Error");
  }
});

module.exports.getGoogleForm = catchAsync(async (req, res, next) => {
  try {
    const data = await googleForms.find({});

    sendResponse(res, 200, data, "Success");
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, "Error");
  }
});

module.exports.deleteForm = catchAsync(async (req, res, next) => {
  try {
    const { formId } = req.body;
    const data = await googleForms.findByIdAndDelete({ _id: formId });

    sendResponse(res, 200, data, "Success");
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, "Error");
  }
});

module.exports.updateGoogleForm = catchAsync(async (req, res, next) => {
  try {
    const { recordId, formData } = req.body;
    const data = await googleForms.findByIdAndUpdate({ _id: recordId }, formData);

    sendResponse(res, 200, data, "Success");
  } catch (e) {
    console.log(e);
    sendResponse(res, 201, {}, "Error");
  }
});
