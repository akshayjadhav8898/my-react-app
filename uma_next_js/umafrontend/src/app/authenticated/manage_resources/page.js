"use client";
import { useState, useEffect, useContext } from "react";
import { axios_ } from "@/axios";
import NoPermission from "@/component/NoPermission/NoPermission";
import Manage_Resource from "@/pageComponents/manage_resource";
import Spinner from "@/component/Spinner/Spinner";

function page() {
  const [hasPermission, setHasPermisssion] = useState(false);
  const [permissionArr, setPermissonArr] = useState([0, 0, 0, 0]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    validate();
  }, []);

  async function validate() {
    try {
      let endPoint = "/resource";
      let module = "resource";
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

  return <div className="customersContainer">{hasPermission ? <Manage_Resource permissionArr={permissionArr} /> : <NoPermission />}</div>;
}

export default page;
