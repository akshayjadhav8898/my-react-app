const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

module.exports.encryptPassword = async (password) => {
  try {
    const hash = await bcrypt.hash(password, 10);
    if (hash) return hash;
  } catch (e) {
    return null;
  }
};

module.exports.getToken = async (payload) => {
  console.log(payload);

  return await jwt.sign({ email: payload }, process.env.HASHKEY, {
    expiresIn: 60 * 60,
  });
};

module.exports.verifyToken = async (token) => {
  try {
    return await jwt.verify(token, process.env.HASHKEY);
  } catch {
    return false;
  }
};

module.exports.camelCaseToEnglish = (camelCaseString) => {
  return camelCaseString
    .replace(/([a-z])([A-Z])/g, "$1 $2") // Insert space between lowercase and uppercase letters
    .replace(/([A-Z])([A-Z][a-z])/g, "$1 $2") // Handle cases where two uppercase letters are followed by a lowercase letter
    .replace(/^./, function (str) {
      return str.toUpperCase();
    }); // Capitalize the first letter
};
