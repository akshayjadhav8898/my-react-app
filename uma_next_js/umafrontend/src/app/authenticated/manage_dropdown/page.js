"use client";
import Manage_Dropdowns from "@/pageComponents/manage_dropdown";
import { useState, useEffect, useContext } from "react";
import { axios_ } from "@/axios";
import NoPermission from "@/component/NoPermission/NoPermission";
import Spinner from "@/component/Spinner/Spinner";

function page() {
  const [hasPermission, setHasPermisssion] = useState(false);
  const [dropDPermissions, setDropDPermissions] = useState([0, 0, 0, 0]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    validate();
  }, []);

  async function validate() {
    try {
      let endPoint = "/dropDown";
      let module = "dropDown";
      const data = await axios_.post("/admin/validatePermission", { endPoint, module });
      setHasPermisssion(data?.data?.havePermission);
      setDropDPermissions(data?.data?.permissionArr);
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

  return <div className="customersContainer">{hasPermission ? <Manage_Dropdowns dropDPermissions={dropDPermissions} /> : <NoPermission />}</div>;
}

export default page;
