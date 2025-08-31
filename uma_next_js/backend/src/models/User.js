const mongoose = require("mongoose");
const ObjectId = mongoose.Schema.Types.ObjectId;
const validator = require("validator");
const bcrypt = require("bcrypt");
const saltRounds = 10;
const crypto = require("crypto");
const BtnAccess = require("./btnAccess");
const { type } = require("os");
const loggerPlugin = require("../utils/loggerPlugin");

const userSchema = new mongoose.Schema(
  {
    userId: { type: String, unique: true },
    password: { type: String, select: false },
    name: { type: String },
    role: { type: String },
    IsDeleted: { type: Boolean, default: false, select: false },
    canViewClientOf: { type: mongoose.Schema.Types.Mixed },
    // status: { type: String, require: true },
    BtnAccess: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "BtnAccess",
    },
    accountManager: { type: Boolean, default: false },
  },
  {
    toJSON: {
      virtuals: true,
      transform: (doc, ret) => {
        // delete ret._id;
        delete ret.id;
        delete ret.__v;
        ret.accountManager = ret.accountManager ? "Yes" : "No";
        return ret;
      },
    },
    toObject: {
      virtuals: true,
      transform: (doc, ret) => {
        // delete ret._id;
        delete ret.id;
        delete ret.__v;
        ret.accountManager = ret.accountManager ? "Yes" : "No";
        return ret;
      },
    },
  }
);

userSchema.pre("save", async function () {
  try {
    const hash = await bcrypt.hash(this.password, saltRounds);
    this.password = hash;
  } catch (e) {
    console.log("Error Hasing the password", e);
  }
});
userSchema.pre("findOneAndUpdate", async function (next) {
  try {
    const updatedBody = this.getUpdate();
    if (updatedBody.password) {
      const hash = await bcrypt.hash(updatedBody.password, saltRounds);
      updatedBody.password = hash;
    }
    next();
  } catch (e) {
    console.log("Error Hasing the password", e);
    next(e);
  }
});

userSchema.methods.verifyPassword = async function (candidatePassword, userPassword) {
  return await bcrypt.compare(candidatePassword, userPassword);
};
// userSchema.plugin(loggerPlugin, "args");
const User = mongoose.model("User", userSchema);

module.exports = User;
