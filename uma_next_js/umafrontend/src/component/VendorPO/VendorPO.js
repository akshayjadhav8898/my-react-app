import React, { useEffect, useState } from "react";

function VendorPO({ record }) {
  const [vendiorEmail, setVendorEmail] = useState("");
  useEffect(() => {
    getVendorPO();
  }, [record]);

  async function getVendorPO() {
    try {
    } catch (e) {
      console.log(e);
    }
  }
  return <div>{/* //HEADER */}</div>;
}

export default VendorPO;
