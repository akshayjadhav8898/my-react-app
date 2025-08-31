"use client";
import { useContext, useEffect, useState } from "react";
import { axios_ } from "@/axios";
import NoPermission from "@/component/NoPermission/NoPermission";

import DashbaorCo from "@/component/Dashboard/DashbaorCo";
import Spinner from "@/component/Spinner/Spinner";

// {name:""stock"", clients:75, ele:"obj"}

function Dashboard() {
  const [hasPermission, setHasPermisssion] = useState(false);
  const [permissionArr, setPermissionArr] = useState([0, 0, 0, 0]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    validate();
  }, []);

  async function validate() {
    try {
      let endPoint = "/getClientForDash";
      let module = "dashboard";
      const data = await axios_.post("/client/validatePermission", { endPoint, module });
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
        <Spinner />
      </>
    );
  }

  return <div className="customersContainer">{hasPermission ? <DashbaorCo permissionArr={permissionArr} /> : <NoPermission />}</div>;
}

export default Dashboard;
