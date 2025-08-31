"use client";
import { useContext, useEffect, useState } from "react";
import { axios_ } from "@/axios";
import { Context } from "@/store/store";
import CusList from "@/component/CusList/CusList";
import NoPermission from "@/component/NoPermission/NoPermission";
import Spinner from "@/component/Spinner/Spinner";

function CustomeList() {
  const [hasPermission, setHasPermisssion] = useState(false);
  const { setPermissionArr, permissonArr } = useContext(Context);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    validate();
  }, []);

  async function validate() {
    try {
      let endPoint = "/getClients";
      let module = "customerList";
      const data = await axios_.post("/client/validatePermission", { endPoint, module });
    
      console.log("data 1", data)
      setHasPermisssion(data?.data?.havePermission);
      setPermissionArr(data?.data?.permissionArr);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <>
        {" "}
        <Spinner />
      </>
    );
  }
  return <div className="customersContainer">{hasPermission ? <CusList permissonArr={permissonArr} /> : <NoPermission />}</div>;
}

export default CustomeList;
