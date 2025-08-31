import React from "react";
import Select from "../Select/Select";

function PrintVendorPo() {
  return (
    <div>
      <div>
        <p>PURCHASE ORDER</p>
        <h2>UMA ORNAMENTS</h2>
        <span>B-40, 1 St Floor Nand Bhavan Ind.Estate,Mahakali Caves Road, Andheri(E)Mumbai- 400 093</span>
        <Select name="vendorEmail" title="Email" />
      </div>
    </div>
  );
}

export default PrintVendorPo;
