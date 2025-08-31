const fs = require("fs");
const path = require("path");

module.exports.fileDelete = (filePath) => {
  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
      console.log("File does not exist:", filePath);
      return;
    }
    // Proceed with file deletion
    fs.unlink(filePath, (err) => {
      if (err) {
        console.error("Error while deleting file from static folder:", err);
        return;
      }
      return true;
    });
  });
};

module.exports.defaultPermissions = () => {
  const per = {
    customerList: [0, 1, 0, 0],
    vendorList: [0, 0, 0, 0],
    clientScoring: [0, 0, 0, 0],
    ClientVisit: [0, 0, 0, 0],
    document: [0, 0, 0, 0],
    view: [0, 0, 0, 0],
    googlForm: [0, 0, 0, 0],
    dropDown: [0, 0, 0, 0],
    manageUser: [0, 0, 0, 0],
    manageTeams: [0, 0, 0, 0],
    userAccess: [0, 0, 0, 0],
    resource: [0, 0, 0, 0],
  };
  return per;
};
