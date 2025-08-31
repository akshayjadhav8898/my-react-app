import React, { useContext, useEffect, useState } from "react";
import styles from "./style.module.css";
import Button from "../Button/Button";
import { camelCaseToEnglish } from "@/util";
import { axios_ } from "@/axios";
import { Context } from "@/store/store";

function HideUnhideCol({ data, setShowSetting, visibleColList, setVisibleColList, endPoint = "getSelectedCol", tableName = "Customer List" }) {
  const [settingData, setSettingData] = useState([]);
  const { showMessage, user } = useContext(Context);

  delete data?.visitingCards;
  delete data?.sheetIndex;
  const defaultAccess = Object.keys(data).filter((col) => col !== "_id" && col !== "__v" && col !== "editHistory" && col !== "visibleColumn" && col !== "visitingCards");

  useEffect(() => {
    getvisibleCol();
  }, []);

  //new
  async function getvisibleCol() {
    try {
      const userId = user?._id;
      const res = await axios_.post(`client/${endPoint}`, { userId, tableName });
      if (res.status == 200) {
        const colFields = res?.data?.data?.columFields?.filter((col) => col !== "_id");
        colFields?.length ? setVisibleColList(colFields) : setVisibleColList(defaultAccess);
        setSettingData(colFields || []);
      } else {
        setVisibleColList(defaultAccess);
      }
    } catch (e) {
      console.log(e);
    }
  }

  function handleCheckUnCheck(column) {
    isSelected(column) ? setVisibleColList(visibleColList.filter((ele) => ele !== column)) : setVisibleColList((prev) => [...prev, column]);
  }
  function isSelected(column) {
    return visibleColList.includes(column);
  }

  ///THIS IS NOT NEEDED HERE
  async function handleSubmit() {
    try {
      const res = await axios_.post("admin/validateColAccess", { userId: user?._id, tableName: "Customer List", columFields: visibleColList });
      // if (res.status === 200) {
      //   showMessage("Updated Successfully", true);
      //   setShowSetting(true);
      //   setShowSetting(false);
      // } else {
      //   showMessage("Failed to save. Please try again", false);
      // }
    } catch (e) {
      console.log(e);
    }
  }
  return (
    <div className={styles.container}>
      {settingData?.map((column, index) => {
        return (
          <div className={styles.checkConatiner} onClick={() => handleCheckUnCheck(column)}>
            <p className={`${styles.checkUncheck} ${isSelected(column) && styles.check}`}></p>
            <p>{camelCaseToEnglish(column)}</p>
          </div>
        );
      })}
      <div className={styles.btn}>{/* <Button title="Submit" onClick={handleSubmit} /> */}</div>
    </div>
  );
}

export default HideUnhideCol;
