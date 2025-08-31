"use client";
import { useContext, useEffect, useState } from "react";
import { axios_ } from "@/axios";
import NoPermission from "@/component/NoPermission/NoPermission";
import GForm from "@/component/GoogleForm/GForm";
import Spinner from "@/component/Spinner/Spinner";

const GoogleForms = () => {
  const [hasPermission, setHasPermisssion] = useState(false);
  const [formPermissins, setFormPermissions] = useState([0, 0, 0, 0]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    validate();
  }, []);

  async function validate() {
    try {
      let endPoint = "/getFormData";
      let module = "googlForm";
      const data = await axios_.post("/client/validatePermission", { endPoint, module });
      setHasPermisssion(data?.data?.havePermission);
      setFormPermissions(data?.data?.permissionArr);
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

  return <div className="customersContainer">{hasPermission ? <GForm formPermissins={formPermissins} /> : <NoPermission />}</div>;
};

export default GoogleForms;
