"use client";
import { useState, useEffect, useContext } from "react";
import { axios_ } from "@/axios";
import NoPermission from "@/component/NoPermission/NoPermission";
import Mange_users from "@/pageComponents/manage_users";
import Spinner from "@/component/Spinner/Spinner";
function page() {
  const [hasPermission, setHasPermisssion] = useState(false);
  const [userPermissonArr, setUserPermissonArr] = useState([0, 0, 0, 0]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    validate();
  }, []);

  async function validate() {
    try {
      let endPoint = "/manageUser";
      let module = "manageUser";
      const data = await axios_.post("/admin/validatePermission", { endPoint, module });
      setHasPermisssion(data?.data?.havePermission);
      setUserPermissonArr(data?.data?.permissionArr);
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
  return <div className="customersContainer">{hasPermission ? <Mange_users userPermissonArr={userPermissonArr} /> : <NoPermission />}</div>;
}

export default page;
