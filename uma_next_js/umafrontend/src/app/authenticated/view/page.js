"use client";
import { useContext, useEffect, useState } from "react";
import { axios_ } from "@/axios";
import { Context } from "@/store/store";
import NoPermission from "@/component/NoPermission/NoPermission";
import ViewsComponent from "@/component/Views/ViewsComponent";
import Spinner from "@/component/Spinner/Spinner";

function View() {
  const [hasPermission, setHasPermisssion] = useState(false);
  const { setViewPermisions } = useContext(Context);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    validate();
  }, []);

  async function validate() {
    try {
      let endPoint = "/getAllViews";
      let module = "client_View";
      const data = await axios_.post("/client/validatePermission", { endPoint, module });
      setHasPermisssion(data?.data?.havePermission);
      setViewPermisions(data?.data?.permissionArr);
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
  return <div className="customersContainer">{hasPermission ? <ViewsComponent /> : <NoPermission />}</div>;
}

export default View;
