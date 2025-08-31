const express = require("express");
const { getData, updateData, deleteData, postData, upload, uploadImage, postGoogleForm, getGoogleForm, deleteForm, updateGoogleForm } = require("../controllers/commonController");

const commonRouter = express.Router();

commonRouter.post("/GET", getData);
commonRouter.post("/POST", postData);
commonRouter.post("/DELETE", deleteData);
commonRouter.post("/UPDATE", updateData);
commonRouter.post("/UPLOAD", uploadImage.single("file"), upload);
commonRouter.post("/uploadForm", postGoogleForm);
commonRouter.post("/getFormData", getGoogleForm);
commonRouter.post("/deleteForm", deleteForm);
commonRouter.post("/updateForm", updateGoogleForm);

module.exports = commonRouter;
