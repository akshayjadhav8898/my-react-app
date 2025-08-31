import { Children, createContext, useEffect, useState } from "react";
import styles from "./style.module.css";
import { axios_ } from "@/axios";
const modules = ["View"];
const initialPermission = {};
modules.forEach((mo) => {
  initialPermission[mo] = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
});

//1
export const Context = createContext({

  user: undefined,
  setUser: () => {},
  message: "",
  showMessage: () => {},
  success: false,
  theme: "dark",
  setTheme: () => {},
  updateTheme: () => {},
  loading: false,
  setLoading: () => {},
  misingClients: [],
  setMisingClients: () => {},
  permissonArr: [1, 1, 1, 1],
  setPermissionArr: () => {},
  viewPermissions: [0, 0, 0, 0],
  setViewPermisions: () => {},
  vendorPermissions: [0, 1, 0, 0],
  setVendorePermission: () => {},
  selectedMou: null,
  setSelectedMou: () => {},
  selectedColFilter: {},
  setSelectedColFilter: () => {},
  currentPage: 1,
  setCurrentPage: () => {},
  formateDateTimeIST: () => {},
  selectedVenodrColFilter: {},
  setSelectedVenodrColFilter: () => {},
});

export default function ContextProvider({ children, style }) {

  const [user, setUser] = useState(undefined);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(true);
  const [theme, setTheme] = useState("dark");
  const [loading, setLoading] = useState(false);
  const [misingClients, setMisingClients] = useState({ list: [], permission: [1, 1, 1, 1, 1] });
  const [permissonArr, setPermissionArr] = useState([]);
  const [viewPermissions, setViewPermisions] = useState([]);
  const [vendorPermissions, setVendorePermission] = useState([0, 1, 0, 0]);
  const [selectedMou, setSelectedMou] = useState(null);
  // ALL SELECTED VALUE WITH COLUMN NMAE 
  const [currentPage, setCurrentPage] = useState(1);
  const [btnPermissions, setBtnPermissions] = useState([user?.btnPermissions]);
  const [clientTabPermissions, setClientTabPermissions] = useState(initialPermission);
  const [selectedColFilter, setSelectedColFilter] = useState({});
  const [selectedVenodrColFilter, setSelectedVenodrColFilter] = useState({});

  function showMessage(message, success) {
    setMessage(message);
    setSuccess(success);
    setTimeout(() => {
      setMessage("");
    }, 6000);
  }

  function updateTheme(isDark) {
    if (isDark) {
      setTheme("dark");
      document.querySelector("html").setAttribute("data-theme", "dark");
    } else {
      setTheme("light");
      document.querySelector("html").setAttribute("data-theme", "light");
    }
  }
  function formatDateTime(dateString) {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${day}/${month}/${year} - ${hours}:${minutes}`;
  }

  function formateDateTimeIST() {
    const options = {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true, // ✅ 12-hour format
    };

    const formatter = new Intl.DateTimeFormat("en-IN", options);
    return formatter.format(new Date());
  }
  const values = {
    theme,
    setTheme,
    user,
    message,
    setUser,
    showMessage,
    success,
    updateTheme,
    formatDateTime,
    loading,
    setLoading,
    misingClients,
    setMisingClients,
    permissonArr,
    setPermissionArr,
    viewPermissions,
    setViewPermisions,
    setVendorePermission,
    vendorPermissions,
    selectedMou,
    setSelectedMou,
    selectedColFilter,
    setSelectedColFilter,
    selectedVenodrColFilter,
    setSelectedColFilter,
    currentPage,
    setCurrentPage,
    btnPermissions,
    setBtnPermissions,
    clientTabPermissions,
    setClientTabPermissions,
    formateDateTimeIST,
  };
  return (
    <Context.Provider value={values} style={{ ...style }}>
      {children}
    </Context.Provider>
  );
}
