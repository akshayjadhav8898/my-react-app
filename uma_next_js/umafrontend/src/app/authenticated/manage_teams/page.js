"use client";
import Manage_Dropdowns from "@/pageComponents/manage_dropdown";
import { useState, useEffect, useContext } from "react";
import { axios_ } from "@/axios";
import NoPermission from "@/component/NoPermission/NoPermission";
import Manage_Teams from "@/pageComponents/manage_teams";
import Spinner from "@/component/Spinner/Spinner";
function page() {
  const [hasPermission, setHasPermisssion] = useState(false);
  const [teamPermissionArr, setTeamPermissionArr] = useState([0, 0, 0, 0]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    validate();
  }, []);

  async function validate() {
    try {
      let endPoint = "/manageTeams";
      let module = "manageTeams";
      const data = await axios_.post("/admin/validatePermission", { endPoint, module });
      setHasPermisssion(data?.data?.havePermission);
      setTeamPermissionArr(data?.data?.permissionArr);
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
  return <div className="customersContainer">{hasPermission ? <Manage_Teams teamPermissionArr={teamPermissionArr} /> : <NoPermission />}</div>;
}

export default page;
