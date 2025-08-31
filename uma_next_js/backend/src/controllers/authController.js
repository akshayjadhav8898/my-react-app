const User = require("../models/User");

const { catchAsync } = require("./errorController");
const { sendResponse } = require("./responseController");
const AppError = require("../utils/appError");
const jwt = require("jsonwebtoken");
const { promisify } = require("util");
const mailSender = require("../utils/mailSender");
const crypto = require("crypto");
const UserAccess = require("../models/userAccess");
const { getBtnPermissions } = require("./clientController");
const BtnAccess = require("../models/btnAccess");

exports.createUser = catchAsync(async (req, res, next) => {
  try {
    const { accountManager = false } = req.body;
    let updatedData = { ...req.body, accountManager: accountManager === "Yes" ? true : false };

    let user = await User.create(updatedData);
    if (user) {
      sendResponse(res, 200, user, "success");
      // res.json({ message: "success" });
    } else {
      sendResponse(user, 201, user, "failed");
      // res.json({ message: "failed" });
    }
  } catch (e) {
    sendResponse(res, 400, {}, "failed to create user");
    console.log(e);
  }
});
("");

exports.editUser = catchAsync(async (req, res, next) => {
  try {
    const { password, _id, accountManager = false } = req.body;
    let updatedData = { ...req.body, accountManager: accountManager === "Yes" ? true : false };
    let user = await User.findByIdAndUpdate({ _id: req.body._id }, updatedData);
    if (user) {
      sendResponse(res, 200, user, "success");
    } else {
      sendResponse(res, 201, {}, "Failed");
    }
  } catch (e) {
    console.log(e);
    sendResponse(res, 400, {}, "Failed to Update user");
  }
});
exports.deleteUser = catchAsync(async (req, res, next) => {
  try {
    let user = await User.findOneAndDelete({ _id: req.body._id });
    if (user) {
      sendResponse(res, 200, user, "success");
    } else {
      sendResponse(res, 201, user, "Failed");
    }
  } catch (e) {
    console.log(e);
    sendResponse(res, 400, {}, "Failed to Delete user");
  }
});

const createSendToken = (user, statusCode, res) => {
  const token = signToken(user.userId);
  cookieOptions = {
    expires: new Date(Date.now() + process.env.JWT_COOKIE_EXPIRES_IN * 48 * 60 * 1000),
    httpOnly: true,
  };

  res.cookie("jwt", token, cookieOptions);
  sendResponse(res, 200, { token });
};

exports.updatePassword = catchAsync(async (req, res, next) => {
  //GET USER FROM COLLECTION
  const currentUser = await User.findById(req.user.id).select("+Password");
  //CHECK IF CURRENT POSTED PASSWORD IS CORRECT
  const correct = await currentUser.correctPassword(req.body.password, currentUser.password);

  if (!correct) {
    return next(new AppError("Your current password is wrong."), 401);
  }
  //IF SO, UPDATE PASSWORD
  currentUser.password = req.body.NewPassword;
  await currentUser.save();
  //LOG USER IN, SEND JWT
  createSendToken(currentUser, 200, res);
});

exports.resetPassword = catchAsync(async (req, res, next) => {
  //GET USER BASED ON THE TOKEN
  const hashedToken = crypto.createHash("sha256").update(req.params.token).digest("hex");
  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: Date.now() },
  });
  //IF TOKEN HAS NOT EXPIRED, AND THERE IS USER, SET THE NEW PASSWORD
  if (!user) {
    return next(new AppError("Token is invalid or has expired", 400));
  }
  user.Password = req.body.Password;
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;
  await user.save();
  //UPDATE changedPasswordAt PROPERTY FOR THE USER
  //LOG THE USER IN, SEND JWT
  createSendToken(user, 200, res);
});

exports.forgotPassword = catchAsync(async (req, res, next) => {
  //GET USER BASED ON EMAIL ADDRESS
  const user = await User.findOne({ EmailAddress: req.body.EmailAddress });
  if (!user) {
    return next(new AppError("There is no user with this email address.", 404));
  }
  //GENERATE THE RANDOM RESET TOKEN
  const resetToken = user.createPasswordResetToken();
  await user.save({ validateBeforeSave: false });
  //SEND IT TO USER'S EMAIL
  const resetURL = `${req.protocol}://${req.get("host")}/auth/resetPassword/${resetToken}`;
  const message = `Forgot your password? Follow this link to reset your password: ${resetURL}.\nIf you didn't forget you password, please ignore this email!`;

  try {
    await mailSender(user.EmailAddress, "Reset Password Request - HRMS", message);
    // sendResponse(res, 200, {}, 'Token sent to email!')
    sendResponse(res, 200, resetURL, "Email sent to reset password");
  } catch (error) {
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save({ validateBeforeSave: false });
    return next(new AppError("There was an error sending the email. Try again later!"), 500);
  }
});

//ADMIN PERMISSION VALIDATION
exports.hasPermission = catchAsync(async (req, res, next) => {
  const response = await UserAccess.find({ userId: req?.user?._id });
  next();
});

exports.authenticate = catchAsync(async (req, res, next) => {
  //1).GETTING TOKEN AND CHECK OF IT'S THERE
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return next(new AppError("You are not logged in! Please login to get access.", 401));
  }

  //2).VERIFICATION TOKEN
  const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);

  //3)CHECK IF USER STILL EXISTS
  const currentUser = await User.findOne({ userId: decoded.id }, { _id: 1, __v: 0 });

  if (!currentUser) {
    return next(new AppError("The user belonging to this token does no longer exist.", 401));
  }

  req.user = currentUser;
  next();
});

const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

exports.login = catchAsync(async (req, res, next) => {
  const { userId, password } = req.body;

  if (!userId || !password) {
    return next(new AppError("Please provide email and password!", 400));
  }
  const user = await User.findOne({ userId }).select("+password");
  // console.log("user from db", user);

  if (!user || !(await user.verifyPassword(password, user.password))) {
    return next(new AppError("Incorrect email or password", 201));
  }
  createSendToken(user, 200, res);
});

exports.verifyUser = catchAsync(async (req, res, next) => {
  try {
    let { token } = req.body;
    if (!token) {
      sendResponse(res, 201, { message: "No user found" });
    } else {
      const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);

      const currentUser = await User.findOne({ userId: decoded.id }).populate("BtnAccess", "permissions");
      if (!currentUser) {
        sendResponse(res, 201, { message: "No user found" });
      } else {
        // currentUser._id = undefined;
        sendResponse(res, 200, {
          userId: currentUser.userId,
          name: currentUser.name,
          role: currentUser.role,
          _id: currentUser._id,
          btnPermissions: currentUser?.BtnAccess?.permissions,
          canViewClientOf: currentUser?.canViewClientOf,
        });
      }
    }
  } catch (e) {
    sendResponse(res, 500, "Error");
  }
});
