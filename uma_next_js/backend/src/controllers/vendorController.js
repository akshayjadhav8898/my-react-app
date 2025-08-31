const Vendor = require("../models/vendor");
const vendorCategory = require("../models/vendorCategory");
const VendorMouLogs = require("../models/vendorMouLogs");
const VendorMou = require("../models/venodorMou");
const { catchAsync } = require("./errorController");
const { sendResponse } = require("./responseController");

module.exports.getCategory = catchAsync(async (req, res, next) => {
  try {
    const response = await vendorCategory.find({});
    sendResponse(res, 200, response, "Success");
  } catch (e) {
    console.log(e);
  }
});
module.exports.getType = catchAsync(async (req, res, next) => {
  try {
    const { filter = "PD VENDORS" } = req.body;
    const response = await vendorCategory.find({ name: filter }, { options: 1 });
    const options = response[0]?.options.map((opt) => ({ ...opt, displayName: opt.name }));
    sendResponse(res, 200, options, "Success");
  } catch (e) {
    console.log(e);
  }
});
module.exports.createVendor = catchAsync(async (req, res, next) => {
  try {
    const { vendorInfo } = req.body;
    let response;
    if (vendorInfo?._id) {
      response = await Vendor;
    }
    response = await vendorCategory.find({ name: filter }, { options: 1 });
    const options = response[0].options.map((opt) => ({ ...opt, displayName: opt.name }));
    sendResponse(res, 200, options, "Success");
  } catch (e) {
    console.log(e);
  }
});
module.exports.createVendorMou = catchAsync(async (req, res, next) => {
  try {
    const { data, vendorId, userId } = req.body;
    if (data?.mouData?.length && (data?.mouData?.[0]?.product || data?.mouData?.[0]?.unit)) {
      await VendorMouLogs.create({ userId, vendorId, record: data.mouData });
    }

    const response = await VendorMou.findOneAndUpdate({ vendorId }, { $set: { ...data } }, { new: true, upsert: true });
    sendResponse(res, 200, response, "Success");
  } catch (e) {
    console.log(e);
  }
});
module.exports.getVendorMou = catchAsync(async (req, res, next) => {
  try {
    const { vendorId } = req.body;

    if (!vendorId) {
      return sendResponse(res, 300, {}, "Vendor id missing");
    }

    const vendorMou = await VendorMou.findOne({ vendorId });

    if (!vendorMou) {
      return sendResponse(res, 404, {}, "Vendor MOU not found");
    }

    const logs = await VendorMouLogs.find({ vendorId }).populate("userId");

    const result = {
      ...vendorMou.toObject(),
      logs,
    };

    sendResponse(res, 200, result, "Success");
  } catch (e) {
    console.log(e);
    sendResponse(res, 500, {}, "Internal Server Error");
  }
});
