const express = require("express");
const { getCategory, createVendor, getType, getVendorMou, createVendorMou } = require("../controllers/vendorController");
const vendorRouter = express.Router();

vendorRouter.post("/getCategory", getCategory);
vendorRouter.post("/getType", getType);
vendorRouter.post("/getType", createVendor);
vendorRouter.post("/createVendorMou", createVendorMou);
vendorRouter.post("/getVendorMou", getVendorMou);

module.exports = vendorRouter;
