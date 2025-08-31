"use client";
import { useState, useEffect, useContext } from "react";
import { axios_ } from "@/axios";
import NoPermission from "@/component/NoPermission/NoPermission";
import Manage_Access from "@/pageComponents/manage_access";
import Spinner from "@/component/Spinner/Spinner";

function page() {
  const [hasPermission, setHasPermisssion] = useState(false);
  const [loading, setLoading] = useState(true);
  const [permissionArr, setPermissonArr] = useState([0, 0, 0, 0]);

  useEffect(() => {
    validate();
  }, []);

  async function validate() {
    try {
      let endPoint = "/userAccess";
      let module = "userAccess";
      const data = await axios_.post("/admin/validatePermission", { endPoint, module });
      setHasPermisssion(data?.data?.havePermission);
      setPermissonArr(data?.data?.permissionArr);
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

  return <div className="customersContainer">{hasPermission ? <Manage_Access permissionArr={permissionArr} /> : <NoPermission />}</div>;
}

export default page;
