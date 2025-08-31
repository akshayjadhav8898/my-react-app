"use client";
import { useContext, useEffect, useState } from "react";
import { Context } from "@/store/store";
import { axios_ } from "@/axios";
import NoPermission from "@/component/NoPermission/NoPermission";
import Documents from "@/component/Documents/Documents";
import Spinner from "@/component/Spinner/Spinner";

const Manage_documents = () => {
  const [hasPermission, setHasPermisssion] = useState(false);
  const [docPermissionArr, setDocPermissionArr] = useState([0, 0, 0, 0]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    validate();
  }, []);

  async function validate() {
    try {
      let endPoint = "/getClientForDoc";
      let module = "document";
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

  return <div className="customersContainer">{hasPermission ? <Documents docPermissionArr={docPermissionArr} /> : <NoPermission />}</div>;
};

export default Manage_documents;
