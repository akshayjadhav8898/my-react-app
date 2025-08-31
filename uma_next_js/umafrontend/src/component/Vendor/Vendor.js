"use client";
import { useContext, useEffect, useState } from "react";
import { axios_ } from "@/axios";
import DataTable from "@/component/DataTable/DataTable";
import Modal from "@/component/Modal/Modal";
import DeleteModal from "@/component/DeleteModal/DeleteModal";
import Add from "@/component/AddItem/Add";
import { debounce } from "@/util";
import { Context } from "@/store/store";
import Spinner from "@/component/Spinner/Spinner";
import VendorForm from "@/Forms/VendorForm";
import { HiDownload } from "react-icons/hi";
import { BiSync } from "react-icons/bi";
import * as XLSX from "xlsx";
import Loader from "../Loader/Loader";
import HideUnhideCol from "../HideUnhideCol/HideUnhideCol";
import { IoSettingsSharp } from "react-icons/io5";

function Vendor({ vendorPermissions }) {
  const [record, setRecord] = useState(undefined);
  const [showModal, setShowModal] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [data, setData] = useState([]);
  const [filterData, setFilterData] = useState([]);
  const [edit, setEdit] = useState(undefined);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [viewName, setViewName] = useState("");
  const [syncShow, setSyncShow] = useState(false);
  const [visibleColList, setVisibleColList] = useState([]); //lsit of col to show
  const [selectedTab, setSelectedTab] = useState([]); // FOR TAB PRINTING
  const [showSetting, setShowSetting] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);

  const { showMessage, loading, setLoading, selectedColFilter, setCurrentPage } = useContext(Context);

  useEffect(() => {
    fetchData();
  }, []);
  useEffect(() => {
    handleSubmit();
  }, [selectedColFilter]);

  async function fetchData() {
    setLoading(true);
    try {
      const data = await axios_.post("/client/getVendors");
      setFilterData({ list: data?.data?.data, permissions: vendorPermissions });
      //   setFilterData({ list: data?.data?.data, permissions: [1, 1, 1, 1] });
      setData({ list: data?.data?.data, permissions: vendorPermissions });
      //   setData({ list: data?.data?.data, permissions: [1, 1, 1, 1] });
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  }

  function handleEdit(record) {
    setRecord((prev) => record);
    setShowModal(true);
  }
  async function handleDelete() {
    if (edit.record._id === "") {
      return;
    }
    const deletedResponse = await axios_.post("client/deleteVendor", { id: edit.record._id });
    if (deletedResponse?.status === 200) {
      // update the state also

      const newData = data?.list?.filter((ele) => ele._id !== edit.record._id);

      setData({ list: newData, permissions: vendorPermissions });
      //   setData({ list: newData, permissions: [1, 1, 1, 1] });
      setFilterData({ list: newData, permissions: vendorPermissions });
      //   setFilterData({ list: newData, permissions: [1, 1, 1, 1] });
      showMessage("Vendor deleted Successfully", true);
      setShowDelete(false);
    }
  }

  function handleSave(data) {}
  function handleSaveMou(data) {}

  function handleDeleteConfirmation(record, type, ind) {
    setEdit({ record, type });
    setShowDelete(true);
  }
  //SEARCH FUN
  const handleClientFilter = (value) => {
    if (value === "") {
      setFilterData(data);
    } else {
      const searchValue = value.toLowerCase();

      const arrr = data?.list?.filter((ele) => {
        const city = ele?.city?.toLowerCase();
        const email = ele?.email?.toLowerCase();
        const state = ele?.state?.toLowerCase();
        const vendorName = ele?.vendorName?.toLowerCase();
        const companyName = ele?.companyName?.toLowerCase();
        const pan = ele?.pan?.toLowerCase();
        const status = ele?.status?.toLowerCase();
        const gst = ele?.gst?.toLowerCase();
        const paymentTerm = ele?.paymentTerm?.toLowerCase();

        return (
          city?.includes(searchValue) ||
          email?.includes(searchValue) ||
          state?.includes(searchValue) ||
          vendorName?.includes(searchValue) ||
          companyName?.includes(searchValue) ||
          pan?.includes(searchValue) ||
          status?.includes(searchValue) ||
          gst?.includes(searchValue) ||
          paymentTerm?.includes(searchValue)
        );
      });

      setFilterData({ list: arrr, permissions: vendorPermissions });
      //   setFilterData({ list: arrr, permissions: [1, 1, 1, 1] });
    }
  };
  const optimizedFun = debounce(handleChange, 1000);

  function handleChange(e) {
    const { value } = e.target;
    setSearchQuery(value);

    handleClientFilter(value);
  }

  // SAVING VIEW FUN
  async function handleSaveView() {
    const obj = { searchQuery, viewName, filter: selectedColFilter, visibleColumn: visibleColList };
    const entry = await axios_.post("client/createVendorView", { obj });
    setShowSaveModal(false);
    showMessage("View addedd successfully", true);
  }
  function mergeUniqueClients(arr1, arr2) {
    const mergedArr = [...arr1, ...arr2]; // Combine both arrays
    const uniqueClients = [];

    mergedArr.forEach((client) => {
      // Check if the client with the same id is not already in the uniqueClients array
      if (!uniqueClients.some((existingClient) => existingClient.companyName === client.companyName)) {
        uniqueClients.push(client);
      }
    });

    return uniqueClients;
  }

  // SHEET
  async function getDataFromSheet(flag) {
    try {
      setLoading(true);
      const url = "https://script.google.com/macros/s/AKfycbzL70n517bH5J16SEHcIjTXFbzKx6o7lQkIJKliMP8t2zWK8u9zqS0cw2iTRSRctrJ2/exec?apiKey=8f5c8f81-8df0-4e7c-b0f6-aca85b9c02f8";
      const res = fetch(url).then((response) =>
        response.json().then(async (sheetData) => {
          // setFilterData({ list: data?.data?.dat1a, permissions: vendorPermissions });
          let filterDataWithFlag = sheetData.slice(flag - 1, sheetData?.length);
          if (!filterDataWithFlag.length > 0) {
            showMessage(`No data found at row no ${flag}.`, false);
            setLoading(false);
            return;
          }
          // console.log("uniqyure array", mergeUniqueClients(data?.list, sheetData));
          // const uniqeData = mergeUniqueClients(data?.list, filterDataWithFlag);

          //UPLOAD TO BE
          const res = await axios_.post("client/createVendorFromSheet", { uniqeData: filterDataWithFlag });
          //  NOW UPDATE THE NEW DATA INTO THE BE
          if (res.status === 200) {
            showMessage("Sheet sync completed", true);
            setData((prev) => {
              let prevState = { ...prev };
              prevState.list = [...prevState.list, ...filterDataWithFlag];

              return prevState;
            });
            setFilterData((prev) => {
              let prevState = { ...prev };
              prevState.list = [...prevState.list, ...filterDataWithFlag];
              return prevState;
            });
            setLoading(false);
          } else {
            setLoading(false);
            showMessage("Failed to Sync sheet. Please try again", false);
          }
        })
      );
    } catch (e) {
      console.log(e);
      setLoading(false);
    }
  }

  // SHEEET TO BE DOWNLOAD
  const handleDownload = async () => {
    const newData = data?.list.map(({ createdAt, _id, __v, photos, ...rest }) => rest);
    const ws = XLSX.utils.json_to_sheet(newData); // Convert form data to a worksheet
    const wb = XLSX.utils.book_new(); // Create a new workbook
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1"); // Append the worksheet to the workbook

    // Generate buffer and save as Excel file.
    XLSX.writeFile(wb, "vendorData.xlsx");
  };
  function handleSync() {
    try {
      setSyncShow(true);
    } catch (e) {
      console.log(e);
    }
  }
  async function handleSyncSheet(flag) {
    try {
      if (flag === "") {
        return;
      }
      // const res = await axios_.post("client/getFlag");
      // const data = res.data.data;
      // const id = data[0]?._id;
      // await axios_.post("client/createFlag", { flag: rowNo, id });
      getDataFromSheet(flag);
      setSyncShow(false);
    } catch (e) {
      showMessage("Error while Sync data", false);
      setSyncShow(false);
      console.log(e);
    }
  }
  //COLUMN FILTERS
  //HECH HIDE KRETEY TABLE LIST LA
  function handleSubmit(rec) {
    const filteredList = data?.list?.filter((client) => {
      return Object.keys(selectedColFilter)?.every(
        (columnName) =>
          selectedColFilter[columnName]?.length > 0 // Ensure it's not an empty array
            ? selectedColFilter[columnName]?.includes(client?.[columnName]) // Check inclusion
            : true // If filter array is empty, ignore this key
      );
    });
    setCurrentPage(1);
    setFilterData((prev) => ({ ...prev, list: filteredList }));
  }

  if (loading) {
    return (
      <>
        <Spinner />
      </>
    );
  }

  return (
    <div className="customersContainer">
      <DeleteModal visible={showDelete} handleDelete={handleDelete} handleCancel={() => setShowDelete(false)} />
      <DeleteModal handleCancel={setSyncShow} title="Enter the row no of sheet" inputFlag={true} handleSyncSheet={handleSyncSheet} visible={syncShow} />
      {/* SETTING */}
      <Modal visible={showSetting} onClose={() => setShowSetting(false)} title="Hide / Unhide Column " maxWidth={"40rem"} minHeight="25rem">
        {data?.list?.length > 0 && (
          <HideUnhideCol
            data={data?.list?.[0]}
            setShowSetting={setShowSetting}
            setVisibleColList={setVisibleColList}
            visibleColList={visibleColList}
            endPoint="getSelectedCol_Vendor"
            tableName="Vendor List"
          />
        )}
      </Modal>
      {/* MAIN */}
      <Modal visible={showModal} maxWidth="90%" minHeight={"90%"} title={`${record ? "Update" : "Add"} Vendor Information`} onClose={() => setShowModal(false)}>
        <VendorForm record={record} setShowModal={setShowModal} vendorPermissions={vendorPermissions} handleSave={handleSave} handleSaveMou={handleSaveMou} />
      </Modal>
      {/* MODAL FOR VIEW */}
      <Modal visible={showSaveModal} maxWidth="30%" minHeight="30%" title="Add View" onClose={() => setShowSaveModal(false)}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "8rem", textAlign: "center" }}>
          <input type="text" placeholder="Enter a view name" value={viewName} onChange={(e) => setViewName(e.target.value)} />
          <button onClick={handleSaveView}>Save</button>
        </div>
      </Modal>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", alignItems: "center" }}>
        <IoSettingsSharp size={20} style={{ cursor: "pointer", color: "rgb(255, 227, 175)" }} onClick={() => setShowSetting(true)} />

        <div>
          <input type="text" onChange={optimizedFun} placeholder="Search..." style={{ color: "var(--gold)" }} />
        </div>
        <div style={{ color: "var(--gold)", display: "flex", alignItems: "center", gap: "5px", cursor: "pointer" }}>
          <span onClick={handleDownload} style={{ cursor: "pointer", fontSize: "13px", color: "var(--gold)" }}>
            Download
          </span>
          <HiDownload size={15} />
        </div>
        <span onClick={handleSync} style={{ fontSize: "12px", color: "var(--gold", cursor: "pointer", display: "flex", alignItems: "center" }}>
          <BiSync size={17} />
          Sync Data
        </span>

        <div style={{ cursor: "pointer", fontSize: "13px", color: "var(--gold)" }} onClick={() => setShowSaveModal(true)}>
          <span>Save view</span>
        </div>
        {vendorPermissions[0] === 1 && (
          <span style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
            <span style={{ fontSize: "12px" }}>
              <Add
                title="Add Vendor"
                onClick={() => {
                  setRecord(undefined);
                  setShowModal(true);
                }}
              />
            </span>
          </span>
        )}
      </div>

      <DataTable
        data={filterData}
        handleDelete={(record, index) => handleDeleteConfirmation(record, "", index)}
        showOptions={true}
        itemsPerPage={15}
        handleEdit={handleEdit}
        onRefresh={fetchData}
        tableName="client" //new
        filter={true}
        orignalData={data}
        showFilterModal={showFilterModal}
        setShowFilterModal={setShowFilterModal}
        hideColumns={true}
        visibleColList={visibleColList}
        handleSubmit={handleSubmit}
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
        style={{ minHeight: "60rem" }}
      />
    </div>
  );
}

export default Vendor;
