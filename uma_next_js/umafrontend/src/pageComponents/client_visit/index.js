import Form from "@/component/Form/Form";
import styles from "./style.module.css";
import Toggle from "@/component/toggle/Toggle";
import { useState } from "react";
import Info from "@/Forms/TabContents/Info";
import InputRow from "@/component/InputRow/InputRow";
import Select from "@/component/Select/Select";
import TextArea from "@/component/TextArea/TextArea";
import { dateFormat } from "@/util";
import Button from "@/component/Button/Button";
import CustomrForm from "@/Forms/CustomrForm";
import NoPermission from "@/component/NoPermission/NoPermission";

function Customer_Visits({ permissionArr }) {
  const [isNew, setIsNew] = useState(false);
  const [client, setClient] = useState(false);

  function getClient() {}
  function selectClient() {}
  return (
    <div className={styles.container}>
      <span style={{ marginBottom: "1rem", fontSize: "10px" }}>Date : {dateFormat(new Date())}</span>
      <Form>
        <span style={{ marginBottom: "1rem", textDecoration: "underline" }}>Customer</span>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", height: "2rem" }}>
          <Toggle
            title={"New Customer"}
            value={isNew}
            onChange={() => {
              setIsNew((prev) => !prev);
            }}
          />
          {!isNew && (
            <Select
              title="Select Customer"
              showTitle={false}
              onChange={(e) => {
                selectClient();
              }}
            />
          )}
        </div>
        {isNew && <CustomrForm record={undefined} permissionArr={permissionArr} />}
        {client && (
          <>
            <CustomrForm record={undefined} showTabs={[1, 4]} />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ marginBottom: "1rem", textDecoration: "underline" }}>Visit Information</span>
              <TextArea title="Visit Outcome" />
              <TextArea title="Visit Remark" />
              <InputRow>
                <Button title={"Save"} />
              </InputRow>
            </div>
          </>
        )}
      </Form>
    </div>
  );
}

export default Customer_Visits;
