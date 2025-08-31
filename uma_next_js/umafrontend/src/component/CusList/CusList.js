"use client";
import { useContext, useEffect, useRef, useState } from "react";
import { axios_ } from "@/axios";
import DataTable from "@/component/DataTable/DataTable";
import Modal from "@/component/Modal/Modal";
import DeleteModal from "@/component/DeleteModal/DeleteModal";
import CustomrForm from "@/Forms/CustomrForm";
import Add from "@/component/AddItem/Add";
import { BiSync } from "react-icons/bi";
import { debounce, hasAccess, hasBtnAccess, isAdmin } from "@/util";
import * as XLSX from "xlsx";
import { HiDownload } from "react-icons/hi";
import { Context } from "@/store/store";
import Spinner from "@/component/Spinner/Spinner";
import PrintLabel from "@/component/printLabel/PrintLabel";
import { IoSettingsSharp } from "react-icons/io5";
import HideUnhideCol from "../HideUnhideCol/HideUnhideCol";
import styles from "./style.module.css";
import { BsFillInfoCircleFill } from "react-icons/bs";
import MissingClients from "../MissingClients/MissingClients";
import TabPrint from "../TabPrint/TabPrint";
import { BiSolidFilePdf } from "react-icons/bi";
import DiamondReport from "../DiamondReport/DiamondReport";
import { useReactToPrint } from "react-to-print";
import SelectPaymentTerm from "../SelectPaymentTerm/SelectPaymentTerm";
import ComparisonClients from "../ComparisonClients/ComparisonClients";
import { hasPermission } from "@/util";

async function validate() {
  let endPoint = "/getClients";
  let module = "customerList";
  const data = await axios_.post("/client/validatePermission", {
    endPoint,
    module,
  });
  if (data.status === 202) {
    return false;
  } else {
    return true;
  }
}

function CusList({ permissonArr }) {
  const [hasPermission, setHasPermission] = useState(null);
  const [record, setRecord] = useState(undefined);
  const [data, setData] = useState({ list: [], permissions: permissonArr });
  const [filterData, setFilterData] = useState({ permissions: permissonArr });
  const [showModal, setShowModal] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [addressList, setAddressList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [viewName, setViewName] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [printCheck, setPrintCheck] = useState([]);
  const [syncShow, setSyncShow] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showSetting, setShowSetting] = useState(false);
  const [visibleColList, setVisibleColList] = useState([]); //lsit of col to show
  const [showMissingClient, setShowMissingClient] = useState(false);
  const [missingFieldClients, setMissingFieldClients] = useState([]);
  const [selectedTab, setSelectedTab] = useState([]); // FOR TAB PRINTING
  const [showPrintTab, setShowPrintTab] = useState(false);
  const [printModal, setPrintModal] = useState(false);
  const [selectedIndex, seSelectedIndex] = useState(null);
  const [showPaymentTerm, setShowPaymentTerm] = useState(false);
  const [showComparisonReprt, setComparisonReport] = useState(false);
  const [TriggerPrint, setTriggerPrint] = useState(false);
  const [noPrintContent, setNoPrintContent] = useState(false);

  const childRef = useRef(null);

  const { showMessage, setMisingClients, selectedColFilter, setSelectedColFilter, user, currentPage, setCurrentPage } = useContext(Context);
 
  useEffect(() => {
    handleSubmit();
  }, [selectedColFilter]);  

  useEffect(() => {
    if (TriggerPrint && selectedIndex !== null) {
      setTimeout(() => {
        if (childRef.current) {
          childRef.current.printLabel();
        }
      }, 1000);
      setTriggerPrint(false);
    }
  }, [selectedIndex, TriggerPrint]);

  useEffect(() => {
    const checkPermissions = async () => {
      const permissionStatus = await validate(); // Wait for the result of the validation
      setHasPermission(permissionStatus); // Set permission status based on validation
    };
    checkPermissions(); // Trigger permission check when component mounts
    fetchData();
    getMissingClients();
    // getPaymentTermClient();
  }, []);

  async function getList() {
    try {
      let res = await axios_.post("/client/getClients", { user, managers: user?.canViewClientOf });

      if (res.status == 200) {
        const data = JSON.parse(JSON.stringify(res.data, null, 2));
        setData((prev) => ({ ...prev, list: JSON.parse(JSON.stringify(res.data)).data }));
        setFilterData((prev) => ({ ...prev, list: JSON.parse(JSON.stringify(res.data)).data }));
      }
    } catch (e) {
      console.log(e);
    }
  }

  useEffect(() => {
    getList();
  }, []);
  // useEffect(() => {
  //   if (data.list && addressList.length > 0) {
  //     const combinedData = data.list.map((ele) => {
  //       const address = addressList.find((address) => address.clientId === ele._id);
  //       if (address) {
  //         let data = { ...ele };
  //         data.city = address.city;
  //         data.state = address.state;
  //         data.country = address.country;
  //         delete data.clientId;
  //         return { ...data };
  //       }
  //       return ele;
  //     });
  //     setData((prev) => ({ ...prev, list: combinedData }));
  //     setFilterData((prev) => ({ ...prev, list: combinedData }));
  //   }
  // }, [addressList]);

  async function updateFlage(flag = 0, id = "") {
    const response = await axios_.post("client/createFlag", { flag, id });
  }

  async function getDataFromSheet() {
    // setLoading(true);
    const url = "https://script.google.com/macros/s/AKfycbzytRtq5L1E7ZTE7SkbpqsMCFNvBt_kVJD1VGQ1Rbrjkfnqn_jjNN-qn9bKUzdoBBOW1g/exec?apiKey=2a646b54-99f8-494d-a38f-2e356ace820d";
    const res = fetch(url)
      .then((response) => response.json())
      .then(async (data) => {
        const response = await axios_.post("client/getFlag");
        //flag id to update the flag
        const flagId = response?.data?.data[0]?._id;
        const flag = response.data.data[0].flag;
        //filter out the data by  flag index
        const updatedData = data.slice(flag - 1, data.length);
        if (updatedData.length > 0) {
          // update the data in db
          const res = await axios_.post("/client/uploadSheetData", {
            sheetData: updatedData,
          });
          // update the flag -> old flag + filterdata length+1

          if (res.status === 200) {
            let newFlag = flag + updateFlage.length;
            updateFlage(flag + updatedData.length, flagId);
            // setSheetData(data);
            await getList();
            setLoading(false);
            showMessage("Sheet data Sync completed", true);
          }
        } else {
          getList();
          setLoading(false);
          showMessage("Sheet data already updated", true);
        }
      })
      .catch((error) => {
        setLoading(false);
        console.error("Error:", error);
      });
  }

  function handleSave(data) {}
  function handleSaveMou(data) {}
  function handleEdit(record) {
    setRecord((prev) => record);
    setShowModal(true);
  }
  function handleDelete(record) {
    setRecord((prev) => record);
    setShowDelete(true);
  }
  async function deleteRecord() {
    try {
      await axios_.post("client/deleteClient", { clientId: record._id });
      setData((prev) => {
        let obj = { ...prev };
        obj.list = obj.list.filter((rec) => rec._id != record._id);
        return obj;
      });
      setFilterData((prev) => {
        let obj = { ...prev };
        obj.list = obj.list.filter((rec) => rec._id != record._id);
        return obj;
      });
      setRecord(undefined);
      setShowDelete(false);
    } catch (e) {
      console.log(e);
    }
  }

  //search based on all field of table
  const handleClientFilter = (value) => {
    if (value === "") {
      setFilterData(data);
    } else {
      const searchValue = value.toLowerCase();

      const arrr = data?.list?.filter((ele) => {
        const companyName = ele?.companyName?.toLowerCase();
        const city = ele?.city?.toLowerCase();
        const email = ele?.email?.toLowerCase();
        const state = ele?.state?.toLowerCase();
        const companyType = ele?.companyType?.toLowerCase();
        const accountManager = ele?.accountManager?.toLowerCase();
        const pan = ele?.pan?.toLowerCase();
        const status = ele?.status?.toLowerCase();

        const gst = ele?.gst?.toLowerCase();
        const priority = ele?.priority?.toLowerCase();

        return (
          companyName?.includes(searchValue) ||
          city?.includes(searchValue) ||
          email?.includes(searchValue) ||
          state?.includes(searchValue) ||
          companyType?.includes(searchValue) ||
          accountManager?.includes(searchValue) ||
          pan?.includes(searchValue) ||
          status?.includes(searchValue) ||
          gst?.includes(searchValue) ||
          priority?.includes(searchValue)
        );
      });

      setFilterData({
        list: arrr,
        permissions: permissonArr.length > 0 ? permissonArr : [1, 1, 1, 1],
      });
    }
  };

  const optimizedFun = debounce(handleChange, 1000);

  function handleChange(e) {
    const { value } = e.target;
    setSearchQuery(value);

    handleClientFilter(value);
  }

  //EXCEL SHEET DOWNLOAD
  const handleDownload = async () => {
    const excludFields = ["createdAt", "panFile", "updatedBy", "updatedAt", "createdBy", "_id", "gstFile"];
    const list = visibleColList.filter((column) => !excludFields.includes(column));
    // list.push("_id");
    const dataWithHideCol = data.list.map((obj) => Object.fromEntries(Object.entries(obj).filter(([key]) => list.includes(key))));

    // console.log("data with hide columns---------------------->", dataWithHideCol);
    const ws = XLSX.utils.json_to_sheet(dataWithHideCol); // Convert form data to a worksheet
    const wb = XLSX.utils.book_new(); // Create a new workbook
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1"); // Append the worksheet to the workbook

    // // Generate buffer and save as Excel file.
    XLSX.writeFile(wb, "clientData.xlsx");

    return;

    // get the contacts
    // get the address

    const response = await axios_.post("client/getAllContact");
    const contactList = response?.data?.data;

    //saved address and contact in this format
    // addressLine1$1
    // Contact_no_1
    const combinedData = [];

    filterData.list.forEach((ele, ind) => {
      const contactOfEle = contactList.filter((contact) => ele._id === contact.clientId);
      const addressOfEle = addressList.filter((add) => ele._id === add.clientId);

      let obj = {};
      delete ele.__v;
      delete ele.viewName;

      obj = { ...ele };

      //combining for address

      const addressRefArr = Object.keys(addressList[0]).filter((ele) => ele !== "_id" && ele !== "clientId" && ele !== "__v");
      const contactRefArr = Object.keys(contactList[0]).filter((ele) => ele !== "_id" && ele !== "__v" && ele !== "clientId");

      contactOfEle.forEach((ele, ind) => {
        delete ele.clientId;
        if (ind === 0) {
          delete ele?.__v;
          delete ele?._id;
          obj = { ...obj, ...ele };
        } else {
          for (let i = 0; i < contactRefArr.length; i++) {
            if (ele[contactRefArr[i]] !== "undefined") {
              obj[`${contactRefArr[i]}$${ind}`] = ele[contactRefArr[i]];
            }
          }
        }
      });

      //combining contacts

      addressOfEle.forEach((ele, ind) => {
        delete ele.clientId;
        if (ind === 0) {
          delete ele?.__v;
          delete ele?._id;
          obj = { ...obj, ...ele };
        } else {
          for (let i = 0; i < addressRefArr.length; i++) {
            if (ele[addressRefArr[i]] !== "undefined") {
              obj[`${addressRefArr[i]}_${ind}`] = ele[addressRefArr[i]];
            }
          }
        }
      });
      combinedData.push(obj);
    });

    // const ws = XLSX.utils.json_to_sheet(combinedData); // Convert form data to a worksheet
    // const wb = XLSX.utils.book_new(); // Create a new workbook
    // XLSX.utils.book_append_sheet(wb, ws, "Sheet1"); // Append the worksheet to the workbook

    // // // Generate buffer and save as Excel file.
    // XLSX.writeFile(wb, "clientData.xlsx");
  };

  async function fetchData() {
    setLoading(true);
    try {
      const [clients, addresses] = await Promise.all([getList(), getAddress()]);
      const perm = permissonArr.length > 0 ? permissonArr : [1, 1, 1, 1];
      // setData({ list: clients, permissions: perm });
      // setFilterData({ list: clients, permissions: perm });
      setAddressList(addresses);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  }

  async function getAddress() {
    try {
      let res = await axios_.post("/client/getAddress");
      return res.data.data;
    } catch (e) {
      console.log(e);
    }
  }

  function handleClick() {
    setShowSaveModal(true);
  }

  async function handleSaveView() {
    const obj = { searchQuery, viewName, filter: selectedColFilter, visibleColumn: visibleColList };
    await axios_.post("client/createView", { obj });
    setShowSaveModal(false);
    showMessage("View addedd successfully", true);
  }

  //CHECK UNCHEK THE CLIENT FOR PRINT
  function handleCheckBoxChange(rec, tab) {
    if (tab) {
      setSelectedTab((prev) => {
        if (prev.includes(rec?._id)) {
          return prev.filter((id) => id !== rec?._id);
        } else {
          return [...prev, rec?._id];
        }
      });
    } else {
      setPrintCheck((prev) => {
        if (prev.includes(rec?._id)) {
          return prev.filter((id) => id != rec?._id);
        } else {
          return [...prev, rec?._id];
        }
      });
    }
  }

  //DYNAMIC SHEET SYNC . ONLY SELECT THE ROW NO OF SHEET FORM WHICH YOU WANT TO UPLOAD DATA TO CRM.
  async function handleSync() {
    try {
      setSyncShow(true);
    } catch (e) {}
  }
  async function handleSyncSheet(rowNo) {
    try {
      if (rowNo === "") {
        return;
      }
      setLoading(true);
      try {
        const res = await axios_.post("client/getFlag");
        const data = res.data.data;
        const id = data[0]?._id;
        let response = await axios_.post("client/createFlag", {
          flag: rowNo,
          id,
        });
        await getDataFromSheet();
        setSyncShow(false);
      } catch (e) {
        console.log(e);
      }
    } catch (e) {
      setLoading(false);
      showMessage("Error while Sync data", false);
      setSyncShow(false);
      console.log(e);
    }
  }

  async function getMissingClients() {
    try {
      const res = await axios_.post("client/missingFieldUser");
      setMissingFieldClients(res?.data?.data);
    } catch (e) {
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
  if (hasPermission === false) {
    return (
      <div>
        <h1>No permission</h1>
      </div>
    );
  }

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          height: "100%",
        }}
      >
        {/* <MainLoader /> */}
        <Spinner />
      </div>
    );
  }
  async function handlePrint(index) {
    seSelectedIndex((prev) => index);
    setPrintModal(false);
    setTriggerPrint(true);
  }

  async function handleDownloadMissingClients() {
    try {
      // Step 1: Get all unique fields that were ever missing
      const allMissingFields = new Set();
      missingFieldClients.forEach(({ missingFields }) => {
        missingFields.forEach((field) => allMissingFields.add(field));
      });

      // Step 2: Transform each client row
      const transformedData = missingFieldClients.map(({ companyName, email, missingFields }) => {
        const fieldStatus = {};
        [...allMissingFields].forEach((field) => {
          fieldStatus[field] = missingFields.includes(field) ? "Missing" : "Available";
        });

        return {
          companyName,
          email,
          ...fieldStatus,
        };
      });

      const ws = XLSX.utils.json_to_sheet(transformedData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
      XLSX.writeFile(wb, "Missing_Client_List.xlsx");
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <div className="customersContainer" style={{ position: "relative" }}>
      {/* PAYMENT TERM MODLE */}
      {showPaymentTerm && (
        <Modal visible={showPaymentTerm} onClose={() => setShowPaymentTerm(false)} minHeight="30%" maxWidth="30%" title="Select Payment Term">
          <SelectPaymentTerm setShowPaymentTerm={setShowPaymentTerm} />
        </Modal>
      )}
      {/* COMPARISON REPORT */}
      <Modal visible={false} onClose={() => setComparisonReport(false)} minHeight="30%" maxWidth="30%" title="Select Shape/Size/range ">
        <ComparisonClients />
      </Modal>
      <Modal visible={noPrintContent} onClose={() => setNoPrintContent(false)} minHeight="30%" maxWidth="30%" title="Warning  ">
        <div style={{ width: "100%", marginTop: "2rem", fontSize: "1rem", display: "flex", justifyContent: "center", alignItems: "center" }}>
          <h3>Please Select client</h3>
        </div>
      </Modal>

      {/* TAB PRINTING */}
      {showPrintTab && (
        <Modal visible={showPrintTab} onClose={() => setShowPrintTab(false)} style={{ height: "10rem", width: "20rem" }}>
          <TabPrint selectedClientsIDs={selectedTab} />
        </Modal>
      )}
      {/* PRINT MODAL */}
      <Modal visible={printModal} onClose={() => setPrintModal(false)} title="Select Label type" maxWidth="50%" minHeight="20%">
        <div className={styles.lableType}>
          <p className={styles.lbl} onClick={() => handlePrint(1)}>
            Company To Company
          </p>
          <p className={styles.lbl} onClick={() => handlePrint(2)}>
            Owner to Owner
          </p>
          {/* <p className={styles.lbl} onClick={() => handlePrint(3)}>
            Company To Contact
          </p> */}
        </div>
      </Modal>

      {/* TABS  */}
      {
        <Modal visible={showModal} maxWidth="90%" minHeight={"90%"} style={{ marginTop: "2rem" }} title={`${record ? "Update" : "Add"} Customer Information`} onClose={() => setShowModal(false)}>
          <CustomrForm
            record={record}
            setRecord={setRecord}
            setShowModal={setShowModal}
            fetchData={getList}
            permission={[1, 1]}
            handleSave={handleSave}
            handleSaveMou={handleSaveMou}
            permissonArr={permissonArr}
          />
        </Modal>
      }
      {/* view modal */}
      {
        <Modal visible={showSaveModal} maxWidth="30%" minHeight="30%" title="Add View" onClose={() => setShowSaveModal(false)}>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "8rem",
              textAlign: "center",
            }}
          >
            <input type="text" placeholder="Enter a view name" value={viewName} onChange={(e) => setViewName(e.target.value)} />
            <button onClick={handleSaveView}>Save</button>
          </div>
        </Modal>
      }

      {/* MISSING CLIENT */}
      <Modal visible={showMissingClient} onClose={() => setShowMissingClient(false)} title="Missing Field client" maxWidth="90%">
        <MissingClients missingFieldClients={missingFieldClients} />
      </Modal>
      {/* SETTING */}
      <Modal visible={showSetting} onClose={() => setShowSetting(false)} title="Hide / Unhide Column " maxWidth={"50rem"} minHeight="25rem">
        {data?.list?.length > 0 && <HideUnhideCol data={data?.list?.[0]} setShowSetting={setShowSetting} setVisibleColList={setVisibleColList} visibleColList={visibleColList} />}
      </Modal>
      <DeleteModal handleCancel={setShowDelete} title="Are you sure you want to delete?" handleDelete={deleteRecord} visible={showDelete} />
      <DeleteModal handleCancel={setSyncShow} title="Enter the row no of sheet" inputFlag={true} handleSyncSheet={handleSyncSheet} visible={syncShow} />

      <div className={styles.customerListHeader}>
        <div className={styles.missingClinet} onClick={() => setShowPaymentTerm(true)}>
          <p>Payment Term Report</p>
          <BiSolidFilePdf />
        </div>

        <div className={styles.missingClinet} onClick={() => handleDownloadMissingClients()}>
          <BsFillInfoCircleFill />
          <span>Missing Client Info</span>
        </div>
        {/* isAdmin(user?.role) && */}
        <IoSettingsSharp size={20} style={{ cursor: "pointer" }} onClick={() => setShowSetting(true)} />
        {hasBtnAccess("print", user?.btnPermissions) && (
          <PrintLabel ref={childRef} TriggerPrint={TriggerPrint} setNoPrintContent={setNoPrintContent} printCheck={printCheck} setPrintModal={setPrintModal} selectedIndex={selectedIndex} />
        )}
        {hasBtnAccess("download", user?.btnPermissions) && (
          <div className={styles.download}>
            <span onClick={handleDownload}>Download</span>
            <HiDownload size={15} />
          </div>
        )}
        <div>
          <input type="text" onChange={optimizedFun} placeholder="Search..." style={{ color: "var(--gold)" }} />
        </div>
        <div style={{ cursor: "pointer", fontSize: "13px", color: "var(--gold)" }} onClick={handleClick}>
          <span>Save view</span>
        </div>

        {permissonArr[0] === 1 && (
          <span style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
            <span style={{ fontSize: "12px" }}>
              <Add
                title="Add Client"
                onClick={() => {
                  setRecord(undefined);
                  setShowModal(true);
                }}
              />
            </span>
          </span>
        )}
        <span
          onClick={handleSync}
          style={{
            fontSize: "12px",
            color: "var(--gold",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
          }}
        >
          <BiSync size={17} />
          Sync Data
        </span>
      </div>

      <DataTable
        print={true}
        handleCheckBoxChange={handleCheckBoxChange}
        data={filterData}
        orignalData={data}
        handleDelete={handleDelete}
        handleEdit={handleEdit}
        onRefresh={getList}
        // onRefresh2={fetchData}
        showButton={true}
        printCheck={printCheck}
        setPrintCheck={setPrintCheck}
        showOptions={true}
        itemsPerPage={15}
        tableName="client"
        showFilterModal={showFilterModal}
        setShowFilterModal={setShowFilterModal}
        filter={true}
        style={{ minHeight: "60rem" }}
        hideColumns={true}
        visibleColList={visibleColList}
        handleSubmit={handleSubmit}
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
        scrollbar="block"
      />
    </div>
  );
}

export default CusList;
