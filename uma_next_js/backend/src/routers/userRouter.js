const express = require("express");
const router = express.Router();

const { getOtp, login, signup } = require("../controllers/userController");
const { protect } = require("../controllers/authController");


router.post("/otp", getOtp);
router.post("/login", login);
router.post("/signup", signup);
router.post("/test", protect, (req, res) => {
    res.status(200).json({
        message: "Now you have access to get data"
    })
});

module.exports.userRouter = router;
