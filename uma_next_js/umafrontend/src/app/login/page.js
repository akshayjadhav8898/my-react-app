"use client";
import React, { useContext, useEffect, useState } from "react";
import Header from "@/component/Header/Header";
import { Context } from "@/store/store";
import { useRouter } from "next/navigation";
import { axios_ } from "@/axios";
import Toast from "@/component/toast/Toast";
import { BsEye, BsEyeSlash } from "react-icons/bs";
import styles from "./style.module.css";

export default function Login() {
  const { showMessage, message, success, user } = useContext(Context);
  const [data, setData] = useState({ userId: "", password: "" });
  const [visible, setVisible] = useState(false);
  const router = useRouter(); 
  useEffect(() => {    if (user) {
      router.push("/authenticated");
  }
  }, [user]);BsEyeSlash 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  }; 

  const handleLogin = async () => {
    if (data.userId === "" || data.password === "") {
      showMessage("please enter user id and password", false);
      return;   


    } 

    try {  
      const res = await axios_.post("auth/login", data);
      if (res.status === 201) {
        return showMessage("Incorrect Email or password, Please try again", false);
      }
      if (res.data?.data?.token) {
        localStorage.setItem("token", res.data.data.token);
        showMessage("Successfully logged in", true);
        router.push("/authenticated");   
   
      } else {
        showMessage("Login failed, Please try again later", false);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleLogin();  
    }
  };

  return (
    <div>
      <Header />
      <div className={styles.main}>
        <div className={styles.loginContainer}>
          {message && <Toast message={message} title="SBG Jwe" success={success} />}
          <div className={styles.box}>
            <h1 className={styles.title}>User Login</h1>
            <p className={styles.subtitle}>Please enter your credentials to login</p>
            <div className={styles.email}>
              <label>Email Address</label>
              <input type="text" name="userId" value={data.userId} placeholder="Enter your email" onChange={handleChange} onKeyDown={handleKeyDown} />
            </div>
            <div className={`${styles.email} ${styles.password}`}>
              <label>Password</label>  
              <input type={visible ? "text" : "password"} name="password" value={data.password} placeholder="Password" onChange={handleChange} onKeyDown={handleKeyDown} />
              {visible ? <BsEye className={styles.eye} onClick={() => setVisible((prev) => !prev)} /> : <BsEyeSlash className={styles.eye} onClick={() => setVisible((prev) => !prev)} />}
            </div>
            <button className={styles.button} onClick={handleLogin}>
              Login
            </button>
          </div>  
        </div>
      </div>
    </div>
  );
}
