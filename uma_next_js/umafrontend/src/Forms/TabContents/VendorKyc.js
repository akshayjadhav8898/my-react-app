import { axios_ } from "@/axios";
import Button from "@/component/Button/Button";
import FileSelectInput from "@/component/FileSelectInput/FileSelectInput";
import Input from "@/component/Input/Input";
import InputRow from "@/component/InputRow/InputRow";
import Select from "@/component/Select/Select";
import { Context } from "@/store/store";
import { hasPermission } from "@/util";
import React, { useContext, useEffect, useState } from "react";
import { SiShowtime } from "react-icons/si";

function VendorKyc({ record }) {
  const [vendorInfo, setVendorInfo] = useState({});
  const { showMessage, user, vendorPermissions } = useContext(Context);

  useEffect(() => {
    if (record) {
      setVendorInfo(record);
    }
  }, [record]);

  function handleChange(e) {
    try {
      const { name, value, file } = e.target;
      setVendorInfo((prev) => (file ? { ...prev, [name]: value, [name + "File"]: file } : { ...prev, [name]: value }));
    } catch (e) {
      console.log(e);
    }
  }
  async function handleSubmit() {
    try {
      let obj = { ...vendorInfo };
      obj.updatedBy = user?.name;
      let res = await axios_.post("/client/updateVendor", { vendorInfo: obj });
      if (res.status == 200) {
        showMessage("Vendor info Updated Successfully", true);
      } else {
        showMessage("Failed, to Update Vendor info , Please try again", false);
      }
    } catch (e) {
      console.log(e);
    }
  }
  return (
    <div style={{ marginTop: "2rem", width: "100%", height: "1005" }}>
      <InputRow col={4}>
        <Input name="ownerName" title="Owner Name" value={vendorInfo?.ownerName || ""} onChange={handleChange} />
        <Input name="ownerContactNumber" title="Owner Contact Number" value={vendorInfo?.ownerContactNumber || ""} onChange={handleChange} />
        <Input name="contactPerson" title="Contact Person" value={vendorInfo?.contactPerson || ""} onChange={handleChange} />
        <Input name="contactNumber" title="Contact Number" value={vendorInfo?.contactNumber || ""} onChange={handleChange} />
      </InputRow>
      <InputRow col={4}>
        <Input name="email" title="Email" value={vendorInfo?.email} onChange={handleChange} />
        <Input name="address" title="Address" value={vendorInfo?.address} onChange={handleChange} />
        <FileSelectInput name="pan" title="PAN No" value={{ val: vendorInfo?.pan, file: vendorInfo?.panFile }} onChange={handleChange} />
        <FileSelectInput name="gst" title="GST No" value={{ val: vendorInfo?.gst, file: vendorInfo?.gstFile }} onChange={handleChange} />
      </InputRow>
      <InputRow col={4}>
        <FileSelectInput name="bankDetails" title="Bank Details (Upload Cancelled Cheque)" value={{ val: vendorInfo?.bankDetails, file: vendorInfo?.bankDetailsFile }} onChange={handleChange} />
        <Input name="bankName" title="Bank Name" value={vendorInfo?.bankName} onChange={handleChange} />
        <Input name="bankAccountNumber" title="Bank Account Number" value={vendorInfo?.bankAccountNumber} onChange={handleChange} />
        <Input name="ifscCode" title="IFSC Code" value={vendorInfo?.ifscCode} onChange={handleChange} />
      </InputRow>
      <InputRow col={4}>
        <Input name="beneficiaryName" title="Beneficiary Name" value={vendorInfo?.beneficiaryName} onChange={handleChange} />
        <Input name="msme" title="MSME" value={vendorInfo?.msme} onChange={handleChange} />
        <Select name="approvedBy" title="Approved By" value={vendorInfo?.approvedBy} onChange={handleChange} />
      </InputRow>
      <InputRow col={6} align="end">
        {hasPermission(vendorPermissions, "Create_Update") && <Button title="Submit" onClick={handleSubmit} />}
      </InputRow>
    </div>
  );
}

export default VendorKyc;
