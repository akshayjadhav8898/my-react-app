import { useContext, useEffect, useState } from "react";
import styles from "./../style.module.css";
import Button from "@/component/Button/Button";
import InputRow from "@/component/InputRow/InputRow";
import Select from "@/component/Select/Select";
import Input from "@/component/Input/Input";
import MainLoader from "@/component/MainLoader/MainLoader";
import { axios_ } from "@/axios";
import { Context } from "@/store/store";
import { hasPermission } from "@/util";

function Info(
  { record, setShowModal, fetchData, setRecord }) {
  const [loading, setLoading] = useState(false);
  const [customerRecord, setCustomerRecord] = useState({});
  const { permissonArr = [1, 1, 1, 1], showMessage, user } = useContext(Context);
  
  useEffect(() => {
    if (record) {
      const { companyType, companyName, status, priority, accountManager, followUpBy, _id } = record;
      setCustomerRecord({ companyType, companyName, status, priority, accountManager, followUpBy, _id });
    } else {
      setCustomerRecord({}); 
    }
  }, [record]);

  async function handleSave(){
    try {
      let obj = { ...customerRecord, createdBy: user?.name };
      const res = await axios_.post("client/createInfo", { record: obj });
      if (res.status === 200) {
        setRecord(res?.data?.data);
        fetchData(); //TO GET THE UPDATED CLIENTS IN THE CUSTOMER LIST
        showMessage("Info Created/Updated Successfully", true);
      }
    } catch (e) {
      console.log(e);
    }
  }
  async function handleChange(e) {
    const { name, value } = e.target;
    setCustomerRecord((prev) => ({ ...prev, [name]: value }));
  }
  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", width: "80%", height: "70%" }}>
        <MainLoader />
      </div>
    );
  }

  return (
    <div className={styles.customerForm} style={{ height: "20rem" }}>
      <div style={{ display: "flex", justifyContent: "end", marginRight: "3rem" }}>
        {hasPermission(permissonArr, "Create_Update") && (
          <InputRow>
            <Button title={"Save"} onClick={handleSave} />
          </InputRow>
        )}
      </div>
      {/* BASIC INFO */}
      <InputRow col={6}>
        <Select name="companyType" required={true} title="Company Type" value={customerRecord?.companyType || ""} onChange={handleChange} />
        <Input name="companyName" required={true} title="Company Name" value={customerRecord?.companyName || ""} onChange={handleChange} />
        <Select name="status" title="Status" value={customerRecord?.status || ""} onChange={handleChange} />
        <Select name="priority" title="Priority" value={customerRecord?.priority || ""} onChange={handleChange} />
        {/* <Select name="accountManager" title="Account Manager" value={customerRecord?.accountManager} onChange={handleChange} /> */}
        <Select name="accountManager" title="Account Manager" api="client/getAccountManager" value={customerRecord?.accountManager || ""} onChange={handleChange} />
        <Select name="followUpBy" title="Follow Up By" value={customerRecord?.followUpBy || ""} onChange={handleChange} />
        {/* <Input name="followUpBy" title="Follow Up By" value={custo  merRecord?.followUpBy} onChange={handleChange} /> */}
      </InputRow>
    </div>
  );
}

export default Info;
