"use client";
import React, { useContext, useEffect, useState } from "react";
import styles from "./style.module.css";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { Bs0CircleFill } from "react-icons/bs";
import { Context } from "@/store/store";
import { useRouter } from "next/navigation";

function Menus({ style, showMenu }) {
  const [visible, setVisible] = useState([]);
  const { user } = useContext(Context);
  const [menus, setMenus] = useState([]);
  const [selectedSubMenu, setSelectedSubMenu] = useState(null);
  const router = useRouter();

  useEffect(() => {
    getMenus();
  }, [user]);

  function hideUnhide(index) {
    if (visible.includes(index)) {
      setVisible((prev) => prev.filter((item) => item != index));
    } else {
      setVisible((prev) => [...prev, index]);
    }
    if (menus[index]?.to) {
      router.push(menus[index]?.to);
    }
  }
  function getMenus() {
    setMenus([
      { title: "Dashboard", to: "/" },
      {
        title: "Customer",
        subMenu: [
          { title: "Customer List", to: "/authenticated/customer_list" },
          { title: "Quality Comparison", to: "/authenticated/quality_comparison_report" },
          { title: "Client Scoring", to: "/authenticated/client_Scoring" },
          // { title: "Client Visit", to: "/authenticated/customer_visit" },
          { title: "Documents", to: "/authenticated/documents" },
          { title: "Client View", to: "/authenticated/view" },
          { title: "Google Forms", to: "/authenticated/google_forms" },
        ],
      },
      {
        title: "Vendor",
        subMenu: [
          { title: "Vendor List", to: "/authenticated/vendor_list" },
          { title: "Vendor View", to: "/authenticated/vendor_view" },
          { title: "Vendor Document", to: "/authenticated/vendor_document" },
        ],
      },
      {
        title: "Admin",
        subMenu: [
          { title: "Dropdowns", to: "/authenticated/manage_dropdown" },
          { title: "Manage Users", to: "/authenticated/manage_users" },
          { title: "Manage Teams", to: "/authenticated/manage_teams" },
          { title: "User Access", to: "/authenticated/manage_access" },
          { title: "Resources", to: "/authenticated/manage_resources" },
          // { title: "Instructions", to: "/authenticated/manage_instruction" },
        ],
      },
      // {
      //   title: "Employees",
      //   subMenu: [{ title: "Resources", to: "/authenticated/resources" }],
      // },
    ]);
  }

  function handleClick(submenu, index) {
    router.push(submenu.to);
    setSelectedSubMenu({ title: submenu.title, ind: index });
  }
  return (
    <div className={styles.Menus} style={{ ...style }}>
      {menus.length > 0 &&
        menus.map((menu, index) => {
          return (
            <React.Fragment key={"menuItem_" + index}>
              <span style={{ display: "flex", gap: "5px", alignItems: "center", justifyContent: "space-between" }} onClick={() => hideUnhide(index)}>
                {showMenu && (
                  <span style={{ display: "flex", gap: "5px", alignItems: "center" }}>
                    <Bs0CircleFill size={10} />
                    {menu.title}
                  </span>
                )}
                {showMenu && <span>{menu?.subMenu ? visible.includes(index) ? <FaAngleUp /> : <FaAngleDown /> : ""}</span>}
              </span>
              {menu?.subMenu?.length && showMenu && (
                <>
                  {visible.includes(index) && (
                    <ul>
                      {menu.subMenu.map((submenu, index) => {
                        return (
                          <li
                            className={styles.submenu}
                            key={"menu" + index}
                            onClick={() => handleClick(submenu, index)}
                            style={selectedSubMenu?.ind === index && selectedSubMenu?.title == submenu?.title ? { fontWeight: "bolder", fontSize: "0.8rem" } : {}}
                          >
                            {submenu.title}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </>
              )}
            </React.Fragment>
          );
        })}
    </div>
  );
}

export default Menus;
