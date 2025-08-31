import { act } from "react";
import { axios_ } from "./axios";

export function isAdmin(role) {
  const roles = ["SuperAdmin", "Team Lead"];
  return roles.includes(role);
}

export function hasBtnAccess(btnName = "", btnPermissions = {}) {
  return btnPermissions[btnName] || false;
}
export function hasAccess(index, permissionArray = []) {
  return permissionArray[index] || false;
}
export function camelCaseToEnglish(camelCaseString) {
  return camelCaseString
    .replace(/([a-z])([A-Z])/g, "$1 $2") // Insert space between lowercase and uppercase letters
    .replace(/([A-Z])([A-Z][a-z])/g, "$1 $2") // Handle cases where two uppercase letters are followed by a lowercase letter
    .replace(/^./, function (str) {
      return str.toUpperCase();
    }); // Capitalize the first letter
}
export function toCamelCase(str) {
  return str.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (match, chr) => chr.toUpperCase());
}

export async function uploadFile(file) {
  try {
    //to send file to be
    let formData = new FormData();
    formData.append("file", file);
    let res = await axios_.post("common/upload", formData);
    return res.data.data.filename;
  } catch (e) {
    return false;
  }
}
export const dateFormat = (dateVal, yymmdd = false) => {
  if (!dateVal) return;
  if (!dateVal.toString().includes("T")) {
    dateVal = dateVal + " 00:00";
  }

  const date = new Date(dateVal); // Assuming you have a date object

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are zero-based
  const day = String(date.getDate()).padStart(2, "0");

  let formattedDate = `${day}-${month}-${year}`;
  if (yymmdd) {
    formattedDate = `${year}-${month}-${day}`;
  }
  return formattedDate;
};

export const debounce = (func, delay) => {
  let timeoutId;
  return function (...args) {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
};

//Date in DD MM YY formate

export function getDate() {
  const currentDate = new Date();
  const day = String(currentDate.getDate()).padStart(2, "0");
  const month = String(currentDate.getMonth() + 1).padStart(2, "0");
  const year = String(currentDate.getFullYear());

  return `${day}-${month}-${year}`;
}
export function getUniqObj() {
  const filterData = addressData.filter((client) => {
    if (seen.has(client.clientId)) {
      return false;
    } else {
      seen.add(client.clientId);
      return true;
    }
  });
  return filterData;
}

export function hasPermission(permissionArray, action) {
  if (action === "Create_Update") {
    return Boolean(permissionArray[0] === 1 || permissionArray[2] === 1);
  }
  if (action === "create") {
    return Boolean(permissionArray[0] === 1);
  }
  if (action === "update") {
    return Boolean(permissionArray[2] === 1);
  }
  return permissionArray[0] === 1 || permissionArray[1] === 1 || permissionArray[2] === 1;
}

export function formatDateTime(dateString) {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${day}/${month}/${year} - ${hours}:${minutes}`;
}
