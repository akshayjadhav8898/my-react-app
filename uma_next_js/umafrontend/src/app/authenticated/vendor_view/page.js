"use client";
import React from "react";
import { useState, useContext, useEffect } from "react";
import NoPermission from "@/component/NoPermission/NoPermission";
import VendorViews from "@/component/VendorView/VendorViews";
import { Context } from "@/store/store";
import Spinner from "@/component/Spinner/Spinner";
import { axios_ } from "@/axios";

function Vendor_view() {
  const [hasPermission, setHasPermisssion] = useState(true);
  const { setViewPermisions } = useContext(Context);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    validate();
  }, []);

  async function validate() {
    try {
      let endPoint = "/getAllVendorViews";
      let module = "Vendor view";
      const data = await axios_.post("/client/validatePermission", { endPoint, module });
      setHasPermisssion(data?.data?.havePermission);
      setViewPermisions(data?.data?.permissionArr);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <>
        <Spinner />
      </>
    );
  }
  return <div className="customersContainer">{hasPermission ? <VendorViews /> : <NoPermission />}</div>;
}

export default Vendor_view;
