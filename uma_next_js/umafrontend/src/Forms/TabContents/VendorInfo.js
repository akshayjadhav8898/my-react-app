import { useContext, useEffect, useState, useRef } from "react";
import FileSelectInput from "@/component/FileSelectInput/FileSelectInput";
import Button from "@/component/Button/Button";
import { Context } from "@/store/store";
import InputRow from "@/component/InputRow/InputRow";
import Select from "@/component/Select/Select";
import Input from "@/component/Input/Input";
import { axios_ } from "@/axios";
import "./labelPrint.css";
import { useRouter } from "next/navigation";
import { hasPermission } from "@/util";
function VendorInfo({ record, setShowModal }) {
  const [editMode, setEditMode] = useState(false);
  const [vendorInfo, setVendorInfo] = useState({});
  const { showMessage, user, vendorPermissions } = useContext(Context);

  useEffect(() => {
    if (record) {
      setVendorInfo(record);
    } else {
      setVendorInfo({});
    }
  }, [record]);

  useEffect(() => {
    setEditMode(record !== undefined);
  }, [record]);

  async function handleSave() {
    try {
      //Edit Info
      let obj = { ...vendorInfo };
      obj.createdBy = user?.name;
      obj.updatedBy = user?.name;
      if (editMode) {
        // Need vendor id to update
        let res = await axios_.post("/client/updateVendor", { vendorInfo: obj });
        if (res.status == 200) {
          showMessage("Vendor info Updated Successfully", true);
        } else {
          showMessage("Failed, to Update Vendor info , Please try again", false);
        }
      } else {
        let res = await axios_.post("/client/createVendor", { vendorInfo: obj });
        if (res.status == 200) {
          showMessage("Vendor info saved Successfully", true);
        } else {
          showMessage("Failed, to save Vendor info , Please try again", false);
        }
      }
    } catch (e) {
      console.log(e);
    } finally {
      setShowModal(false);
    }
  }

  //vendor
  function handleChange(e) {
    try {
      const { name, value } = e.target;
      setVendorInfo((prev) => ({ ...prev, [name]: value }));
    } catch (e) {
      console.log(e);
    }
  }
  return (
    <div style={{ marginTop: "1rem" }}>
      <InputRow col={4}>
        <Input name="vendorName" title="Vendor Name" value={vendorInfo?.vendorName} onChange={handleChange} />
        <Select name="vendorManager" title="Vendor Manager" value={vendorInfo?.vendorManager} onChange={handleChange} />
        <Select name="vendorCategory" title="Vendor Category" api="vendor/getCategory" value={vendorInfo?.vendorCategory} onChange={handleChange} />
        <Select name="vendorType" title="Vendor Type" api="vendor/getType" filter={vendorInfo?.vendorCategory} value={vendorInfo?.vendorType} onChange={handleChange} />
      </InputRow>

      <InputRow col={6} align="end">
        {hasPermission(vendorPermissions, "Create_Update") && <Button title={"Save"} onClick={handleSave} />}
      </InputRow>
    </div>
  );
}

export default VendorInfo;
