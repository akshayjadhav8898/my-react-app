"use client";
import { useEffect, useState } from "react";
import { axios_ } from "@/axios";
import NoPermission from "@/component/NoPermission/NoPermission";
import Spinner from "@/component/Spinner/Spinner";
import VendorDocument from "@/component/VenodorDocument/VendorDocument";

function Vendor_Document() {
  const [hasPermission, setHasPermisssion] = useState(false);
  const [docPermissionArr, setDocPermissionArr] = useState([0, 0, 0, 0]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    validate();
  }, []);

  async function validate() {
    try {
      let endPoint = "/getVendorForDoc";
      let module = "vendorDocument";
      const data = await axios_.post("/client/validatePermission", { endPoint, module });
      setHasPermisssion(data?.data?.havePermission);
      setDocPermissionArr(data?.data?.permissionArr);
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

  return <div className="customersContainer">{hasPermission ? <VendorDocument docPermissionArr={docPermissionArr} /> : <NoPermission />}</div>;
}

export default Vendor_Document;
