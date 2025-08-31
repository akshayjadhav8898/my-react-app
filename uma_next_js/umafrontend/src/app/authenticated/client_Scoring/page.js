"use client";
import { useState, useEffect } from "react";
import { axios_ } from "@/axios";

import Scoring from "@/component/Scoring/Scoring";
import NoPermission from "@/component/NoPermission/NoPermission";
import Spinner from "@/component/Spinner/Spinner";

function CleintScoring() {
  const [hasPermission, setHasPermisssion] = useState(false);
  const [loading, setLoadig] = useState(true);
  // const { setPermissionArr, permissonArr } = useContext(Context);

  useEffect(() => {
    validate();
  }, []);

  async function validate() {
    try {
      let endPoint = "/getAllClientScores";
      let module = "clientScoring";
      const data = await axios_.post("/client/validatePermission", { endPoint, module });
      setHasPermisssion(data?.data?.havePermission);
    } catch (e) {
      console.log(e);
    } finally {
      setLoadig(false);
    }
  }
  if (loading) {
    return (
      <>
        <Spinner />
      </>
    );
  }

  return <div className="customersContainer">{hasPermission ? <Scoring /> : <NoPermission />}</div>;
}

export default CleintScoring;
