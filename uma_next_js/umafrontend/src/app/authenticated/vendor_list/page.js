"use client";
import NoPermission from "@/component/NoPermission/NoPermission";
import Vendor from "@/component/Vendor/Vendor";
import { axios_ } from "@/axios";
import { useState, useEffect, useCallback, useContext } from "react";
import Spinner from "@/component/Spinner/Spinner";
import { Context } from "@/store/store";

function VendorList() {
  const [hasPermission, setHasPermisssion] = useState(false);
  const [loading, setLoading] = useState(true);
  const { vendorPermissions, setVendorePermission } = useContext(Context);

  useEffect(() => {
    validate();
  }, []);

  async function validate() {
    try{
      let endPoint = "/getVendors";
      let module = "vendorList";
      const data = await axios_.post("/client/validatePermission", { endPoint, module });
      setHasPermisssion(data?.data?.havePermission);
      setVendorePermission(data?.data?.permissionArr);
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

  return <div className="customersContainer">{hasPermission ? <Vendor vendorPermissions={vendorPermissions} /> : <NoPermission />}</div>;
}

export default VendorList;
