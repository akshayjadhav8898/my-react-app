"use client";
import Image from "next/image";
import styles from "./page.module.css";
import { useContext, useEffect, useState } from "react";
import { Context } from "@/store/store";
import { useRouter } from "next/navigation";
import HeaderAuthenticated from "@/component/HeaderAuthenticated/HeaderAuthenticated";

 function Home() {
  const { user } = useContext(Context);
  const router = useRouter();
  // if loggedin send to protected, else Signin
  useEffect(() => {
    if (!user) {
      router.push("/login");
    }  
    if (user) {
      router.push("/authenticated");
    }
  }, [user]);
  return <>

  </>;
}   
export default Home;
