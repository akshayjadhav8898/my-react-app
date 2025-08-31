import { useContext, useEffect, useState } from "react";
import { RiLogoutCircleRLine } from "react-icons/ri";
import { BsPersonCheck } from "react-icons/bs";
import styles from "./style.module.css";
import { Context } from "@/store/store";
import DarkLight from "../DarkLight/DarkLight";

function HeaderAuthenticated({ style }) {
  const { user, setUser } = useContext(Context);
  const [themeValue, setThemeValue] = useState(localStorage.getItem("theme") === "light"); // maked it light and also following state
  useEffect(() => {
    let theme = localStorage.getItem("theme");
    setThemeValue(theme === "light");
    document.querySelector("html").setAttribute("data-theme", theme);
  }, []);
  function handleLogout() {
    localStorage.clear();
    setUser(undefined);
  }

  function changeTheme() {
    const [e] = arguments;
    const { value } = e.target;
    if (value) {
      localStorage.setItem("theme", "light");
      document.querySelector("html").setAttribute("data-theme", "light");
    } else {
      localStorage.setItem("theme", "dark");
      document.querySelector("html").setAttribute("data-theme", "dark");
    }
  }

  //    CHANFING THE THEMER INTO DARK DEFAULT
  // document.querySelector("html").setAttribute("data-theme", "dark");
  return (
    <div className={styles.headerAutheticated} style={{ ...style }}>
      <img style={{ marginLeft: "2rem" }} src="https://www.umaornaments.com/images/logo.png" />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <DarkLight title="" value={themeValue} onChange={changeTheme} />

        <div className={styles.profile}>
          <span style={{ border: "1px solid grey", borderRadius: "10px", width: "50px", height: "50px", display: "flex", justifyContent: "center", alignItems: "center" }}>
            <BsPersonCheck size={25} />
          </span>
          <span style={{ padding: "10px", display: "flex", gap: "5px" }}>
            <span style={{ display: "flex", gap: "5px", alignItems: "center" }}>
              <p>{user?.name}</p>
              <RiLogoutCircleRLine size={20} style={{ cursor: "pointer" }} onClick={handleLogout} />
            </span>
            <p style={{ fontSize: ".7rem" }}>
              {user?.userId} | {user?.role}
            </p>
          </span>
        </div>
      </div>
    </div>
  );
}

export default HeaderAuthenticated;
