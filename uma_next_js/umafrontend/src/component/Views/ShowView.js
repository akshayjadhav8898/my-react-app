import React, { useContext, useEffect, useState } from "react";
import styles from "./style.module.css";
import axios from "axios";
import { axios_ } from "@/axios";
import { Context } from "@/store/store";
import DataTable from "../DataTable/DataTable";
import { FaBackward } from "react-icons/fa6";
import Spinner from "../Spinner/Spinner";
import SearchBox from "../searchBox/SearchBox";
function ShowView({ visible, setSelected, selectedView }) {
  const [viewData, setViewData] = useState({ list: [] });
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { showMessage } = useContext(Context);

  useEffect(() => {
    getData();
  }, [selectedView]);

  const filterData = searchTerm
    ? {
        list: viewData?.list?.filter((row) => {
          return Object.values(row)?.some((value) => {
            return value?.toString()?.toLowerCase()?.includes(searchTerm?.toLocaleLowerCase());
          });
        }),
      }
    : viewData;

  async function getData() {
    try {
      setLoading(true);
      let res;
      if (selectedView?.filter || selectedView?.visibleColumn) {
        res = await axios_.post("client/getView", { filter: selectedView?.filter, visibleColumn: selectedView?.visibleColumn });
      }

      if (res?.status == 200) {
        const viewData = res?.data?.data?.map(({ contact, address, ...rest }) => rest);
        setViewData({ list: viewData });
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  }

  function handleSearchChange(val) {
    setSearchTerm(val);
  }
  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          height: "90vh",
        }}
      >
        <Spinner />
      </div>
    );
  }
  return (
    <div style={{ display: visible == 2 ? "block" : "none" }}>
      <div className={styles.viewHeader}>
        <div style={{ display: "flex" }}>
          <div onClick={() => setSelected(1)} className={styles.backBtn}>
            <FaBackward />
            <p>Back</p>
          </div>
          <span className={styles.viewName}>View :- {selectedView?.viewName}</span>
        </div>
        <SearchBox onChange={handleSearchChange} />
      </div>
      <div>{filterData.list.length > 0 ? <DataTable data={filterData} onRefresh={getData} showOptions={true} itemsPerPage={10} /> : <p className={styles.noDataMsg}>No view Data to show </p>}</div>
    </div>
  );
}

export default ShowView;
