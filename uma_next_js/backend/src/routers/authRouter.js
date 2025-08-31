const express = require("express");
const authRouter = express.Router();
const authController = require("../controllers/authController");

authRouter.post("/createUser", authController.createUser);
authRouter.post("/editUser", authController.editUser);
authRouter.post("/deleteUser", authController.deleteUser);
authRouter.post("/login", authController.login);
authRouter.post("/forgotPassword", authController.forgotPassword);
authRouter.post("/resetPassword/:token", authController.resetPassword);
authRouter.post("/updatePassword", authController.authenticate, authController.updatePassword);
authRouter.post("/verifyUser", authController.verifyUser);

module.exports = authRouter;
