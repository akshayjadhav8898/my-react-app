"use client";
import { axios_ } from "@/axios";
import HeaderAuthenticated from "@/component/HeaderAuthenticated/HeaderAuthenticated";
import Menus from "@/component/Menus/Menus";
import Toast from "@/component/toast/Toast";
import { Context } from "@/store/store";
import { useRouter } from "next/navigation";
import { useContext, useEffect, useState } from "react";
import { BsFilter, BsJustify } from "react-icons/bs";

export default function handler({ children }) {
  const { user, message, success, setUser, showMessage } = useContext(Context);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const [showMenu, setShowMenu] = useState(true);
  useEffect(() => {
    if (!user) verifyuser();
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user]);

  async function verifyuser() {
    try {
      let token = localStorage.getItem("token");
      if (token) {
        let res = await axios_.post("auth/verifyUser", { token });
        if (res.status == 200) {
          setUser(() => res.data.data);
          setLoading(false);
        } else {
          showMessage("Invalid user", false);
        }
      }
    } catch (e) {
      console.log(e);
    }
  }
  if (loading) {
    return <></>;
  }
  return (
    <div className="authenticatedView">
      <HeaderAuthenticated />
      <div className="container">
        {message && <Toast message={message} title="Uma Ornaments" success={success} />}

        <div
          className="menu"
          style={{
            "--width": showMenu ? "12rem" : "0px",
            paddingInline: showMenu ? "10px" : "0px",
          }}
        >
          <span
            className="hamburger"
            onClick={() => {
              setShowMenu((prev) => !prev);
            }}
          >
            <BsJustify size={20} />
          </span>
          <Menus showMenu={showMenu} />
        </div>

        <div className="appContainer">{children}</div>
      </div>
    </div>
  );
}
