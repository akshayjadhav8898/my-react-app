"use client";
import Customer_Visits from "@/pageComponents/client_visit";
import { useState, useEffect, useContext } from "react";
import { axios_ } from "@/axios";
import NoPermission from "@/component/NoPermission/NoPermission";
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
      let endPoint = "/ClientVisit";
      let module = "ClientVisit";
      const data = await axios_.post("/client/validatePermission", { endPoint, module });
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

  return <div className="customersContainer">{hasPermission ? <Customer_Visits permissionArr={permissionArr} /> : <NoPermission />}</div>;
}

export default page;
