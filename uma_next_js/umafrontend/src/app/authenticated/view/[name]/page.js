"use client";
import React, { useContext, useEffect, useState } from "react";
import styles from "./style.module.css";
import DataTable from "@/component/DataTable/DataTable";
import { FaArrowLeft } from "react-icons/fa";
import { axios_ } from "@/axios";
import { BsCheckLg } from "react-icons/bs";
import { Context } from "@/store/store";
import MainLoader from "@/component/MainLoader/MainLoader";
import { BiLeftArrow, BiPencil, BiRefresh, BiRightArrow } from "react-icons/bi";
import { IoClose } from "react-icons/io5";
import Modal from "@/component/Modal/Modal";
import Form from "@/component/Form/Form";
import InputRow from "@/component/InputRow/InputRow";
import Input from "@/component/Input/Input";
import Button from "@/component/Button/Button";
import DeleteModal from "@/component/DeleteModal/DeleteModal";
import { useRouter } from "next/navigation";
import Spinner from "@/component/Spinner/Spinner";
import { all } from "axios";

const ViewTable = ({ params }) => {
  const { showMessage, viewPermissions } = useContext(Context);
  viewPermissions[2] = 0;
  const [viewList, setViewList] = useState([]);
  const [viewTableData, setViewTableData] = useState({ list: [], permissions: viewPermissions });
  const { loading, setLoading } = useContext(Context);
  const [currentTab, setCurrentTab] = useState("");
  const [combindeContact, setCombindeContact] = useState([]);
  const [selectedContactList, setSelectedContactList] = useState({});
  const [allClients, setAllClients] = useState({ list: [], permissions: viewPermissions });
  const [contactFormData, setContactFormData] = useState({ name: "", designation: "", contact_1: "", contact_2: "", mail: "" });
  const [showContactModal, setShowContactModal] = useState(false);
  const [record, setRecord] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [showDelete, setShowDelete] = useState(false);

  const router = useRouter();
  useEffect(() => {
    fetchData();
    groupClientByClientId();
  }, []);

  // WHENEVER CURRENTTAB CHANGES GET THE CLIENT CONTACT
  useEffect(() => {
    //GETTING THE SELECTED CLIENTS IDSf
    const clientIds = viewTableData.list.map(({ _id, companyName }) => {
      return { _id, companyName };
    });

    const selectedContacts = clientIds.reduce((acc, curr) => {
      if (!acc[curr.companyName]) {
        acc[curr.companyName] = combindeContact[curr._id] || [];
      }
      return acc;
    }, {});
    setSelectedContactList(selectedContacts);
  }, [currentTab]);

  useEffect(() => {
    if (viewList.length > 0) {
      handleClientFilter(decodeURIComponent(params.name)); // Call handleClientFilter only after viewList is updated
    }
  }, [viewList, params.name]);

  // SHOWING THE TABLE LIST OF CLIENT ACCORDING TO THE PARAMS RECIVED
  const handleClientFilter = async (value) => {
    //  1------>  NEED TO SHOW STTOCK WISE CLIENTS

    if (value === "sample" || value === "stock" || value == "design") {
      const data = await axios_.post("client/getPreferenceWithClient");
      const allClients = data?.data?.data;

      const sampleClients = [];
      const designClients = [];
      const stockClients = [];

      if (value === "sample") {
        allClients.forEach((ele, ind) => {
          if (ele.type.includes("sample")) {
            if (ele.clientId) {
              sampleClients.push(ele.clientId);
            }
          }
        });
        setLoading(false);
        setViewTableData({ list: sampleClients, permissions: viewPermissions });
        // setViewTableData({ list: sampleClients, permissions: [1, 1, 2, 1] });

        return;
      }
      if (value === "stock") {
        allClients.forEach((ele, ind) => {
          if (ele.type.includes("stock")) {
            if (ele.clientId) {
              stockClients.push(ele.clientId);
            }
          }
        });
        setLoading(false);
        setViewTableData({ list: stockClients, permissions: viewPermissions });
        // setViewTableData({ list: stockClients, permissions: [1, 1, 2, 1] });
        return;
      }
      if (value === "design") {
        allClients.forEach((ele, ind) => {
          if (ele.type.includes("design")) {
            if (ele.clientId) {
              designClients.push(ele.clientId);
            }
          }
        });
        setLoading(false);
        setViewTableData({ list: designClients, permissions: viewPermissions });
        // setViewTableData({ list: designClients, permissions: [1, 1, 2, 1] });
        return;
      }
    }

    // { name: "18 kt clients", clients: clients18kt?.length },
    // { name: "14 kt clients", clients: clients14kt?.length },
    // { name: "18 & 14 kt clients ", clients: BothKtClients?.length },
    //18 KT CLIENTS / 14KT CLIENTS
    if (value === "18 kt clients" || value === "14 kt clients" || value === "18 & 14 kt clients") {
      //  8----> 18/14KT BOTH CLIENTS                                 4----> goldandlaborPurity18kt,, goldandlaborPurity14kt

      const mouRes = await axios_.post("client/getAllMouForView");
      const mouAllData = mouRes?.data?.data;

      if (value === "18 kt clients") {
        const client = mouAllData.filter((ele, ind) => ele.goldAndLabor_Purity === "Yes");
        const clients18kt = client.map(({ clientId }) => clientId);
        setLoading(false);
        setViewTableData({ list: clients18kt, permissions: viewPermissions });
        // setViewTableData({ list: clients18kt, permissions: [1, 1, 2, 1] });
        return;
      }
      if (value === "14 kt clients") {
        const client = mouAllData.filter((ele, ind) => ele.diamond_Purity === "Yes");
        const clients14kt = client.map(({ clientId }) => clientId);
        setLoading(false);
        setViewTableData({ list: clients14kt, permissions: viewPermissions });
        // setViewTableData({ list: clients14kt, permissions: [1, 1, 2, 1] });
        return;
      }
      if (value === "18 & 14 kt clients") {
        const client = mouAllData.filter((ele, ind) => ele.goldAndLabor_Purity === "Yes" && ele.diamond_Purity === "Yes");
        const BothKtClients = client.map(({ clientId }) => clientId);

        setLoading(false);
        setViewTableData({ list: BothKtClients, permissions: viewPermissions });
        // setViewTableData({ list: BothKtClients, permissions: [1, 1, 2, 1] });
        return;
      }
    }

    //  CLIENT VISITS
    if (value == "Visit_not_done over_30_days" || value == "Visit_not_done over_15_days" || value === "Visit_not_done over_10_days") {
      // VISIT CLIENT LIST
      //get all visit with populating the user
      setLoading(true);
      const res = await axios_.post("client/getVisitWithClients");

      const allVisits = res.data.data;

      //GROUP THE VISIT BY CLIENTID-->clientId
      const groupedVisit = allVisits?.reduce((acc, curr) => {
        if (!acc[curr?.clientId?._id]) {
          acc[curr?.clientId?._id] = [];
        }
        acc[curr?.clientId?._id].push(curr);
        return acc;
      }, {});

      //   SORT THE VISIT OF EACH CLIENT
      Object.keys(groupedVisit).forEach((ele) => {
        groupedVisit[ele]?.sort((a, b) => new Date(b?.dateOfVisit) - new Date(a?.dateOfVisit));
      });
      //NOW GET THE LAST VISIT OF EACH CLIENT
      // let clientLastVisit = groupedVisit?.map((ele, ind) => {
      //   return ele[0];
      // });
      let clientLastVisit = Object.keys(groupedVisit).map((ele) => {
        return groupedVisit[ele][0];
      });

      const today = new Date();
      //  CLIENT LIST WHICH HAVE MORE THAN 30 DAYS AGO LIST
      const countMoreThan30DaysAgo = clientLastVisit?.filter((visit) => {
        const visitDate = new Date(visit?.dateOfVisit);
        return today - visitDate > 30 * 24 * 60 * 60 * 1000;
      });

      let client30Days = countMoreThan30DaysAgo.map(({ clientId, dateOfVisit, visitedBy }) => ({ ...clientId, dateOfVisit, visitedBy }));

      const countMoreThan15DaysAgo = clientLastVisit?.filter((visit) => {
        const visitDate = new Date(visit?.dateOfVisit);
        return today - visitDate > 15 * 24 * 60 * 60 * 1000; //Day/Hour/Min/Sec/MiliSec
      });

      let client15Days = countMoreThan15DaysAgo.map(({ clientId, dateOfVisit, visitedBy }) => ({ ...clientId, dateOfVisit, visitedBy }));
      const countMoreThan10DaysAgo = clientLastVisit?.filter((visit) => {
        const visitDate = new Date(visit?.dateOfVisit);
        return today - visitDate > 10 * 24 * 60 * 60 * 1000;
      });
      let client10Days = countMoreThan10DaysAgo.map(({ clientId, dateOfVisit, visitedBy }) => ({ ...clientId, dateOfVisit, visitedBy }));

      if (value == "Visit_not_done over_30_days") {
        setLoading(false);
        setViewTableData({ list: client30Days, permissions: viewPermissions });
        // setViewTableData({ list: client30Days, permissions: [1, 1, 2, 1] });
        return;
      }
      if (value == "Visit_not_done over_15_days") {
        setLoading(false);
        setViewTableData({ list: client15Days, permissions: viewPermissions });
        // setViewTableData({ list: client15Days, permissions: [1, 1, 2, 1] });
        return;
      }
      if (value == "Visit_not_done over_10_days") {
        setLoading(false);
        setViewTableData({ list: client10Days, permissions: viewPermissions });
        // setViewTableData({ list: client10Days, permissions: [1, 1, 2, 1] });
        return;
      }

      //
      setLoading(false);
    }
    if (value === "Key & Prospective") {
      //  2-------> NEDD TO SHOW priority Key && status Existing CLIENTS  || LOW AND ACTIVE ----------------------------------------------------------------
      const listOfHigh_ActiveClietns = viewList.filter((ele) => ele.status === "Prospective" && ele.priority === "Key");
      setLoading(false);
      setViewTableData({ list: listOfHigh_ActiveClietns, permissions: viewPermissions });
      // setViewTableData({ list: listOfHigh_ActiveClietns, permissions: [1, 1, 2, 1] });
      return;
    }
    if (value === "Key & Existing") {
      const listOfHigh_ActiveClietns = viewList.filter((ele) => ele.status === "Existing" && ele.priority === "Key");
      setLoading(false);
      setViewTableData({ list: listOfHigh_ActiveClietns, permissions: viewPermissions });
      // setViewTableData({ list: listOfHigh_ActiveClietns, permissions: [1, 1, 2, 1] });
      return;
    }
    if (value === "") {
      setFilterData(viewList);
    } else {
      const searchValue = value.toLowerCase();
      const arrr = viewList?.filter((ele) => {
        const city = ele?.city?.toLowerCase();
        const email = ele?.email?.toLowerCase();
        const state = ele?.state?.toLowerCase();
        const clientName = ele?.clientName?.toLowerCase();
        const reference = ele?.reference?.toLowerCase();
        const accountManager = ele?.accountManager?.toLowerCase();
        const pan = ele?.pan?.toLowerCase();
        const status = ele?.status?.toLowerCase();
        const companyName = ele?.companyName?.toLowerCase();
        const gst = ele?.gst?.toLowerCase();
        const priority = ele?.priority?.toLowerCase();

        return (
          city?.includes(searchValue) ||
          email?.includes(searchValue) ||
          state?.includes(searchValue) ||
          clientName?.includes(searchValue) ||
          reference?.includes(searchValue) ||
          accountManager?.includes(searchValue) ||
          pan?.includes(searchValue) ||
          status?.includes(searchValue) ||
          companyName?.includes(searchValue) ||
          gst?.includes(searchValue) ||
          priority?.includes(searchValue)
        );
      });
      setLoading(false);

      setViewTableData({ list: arrr, permissions: viewPermissions });
      // setViewTableData({ list: arrr, permissions: [1, 1, 2, 1] });
    }
  };

  //--------------- To get the data----------------------------

  async function fetchData() {
    try {
      const [clients, addresses] = await Promise.all([getList(), getAddress()]);
      const combineData = clients?.map((ele) => {
        const address = addresses.find((add) => add.clientId === ele._id);
        if (address) {
          let data = { ...ele };
          data.city = address.city;
          data.state = address.state;
          data.country = address.country;
          delete data.clientId;
          delete data?.createdAt;
          delete data?.updatedAt;

          return { ...data };
        }
        return ele;
      });
      setAllClients({ list: combineData, permissions: viewPermissions });
      // setAllClients({ list: combineData, permissions: [1, 1, 2, 1] });
      setViewList(combineData);
    } catch (e) {
      console.log(e);
    }
  }
  async function getAddress() {
    try {
      let res = await axios_.post("/client/gettAddressForDView");
      return res.data.data;
    } catch (e) {
      console.log(e);
    }
  }
  async function getList() {
    try {
      let res = await axios_.post("/client/getClientsForNesView");

      return res.data.data;
    } catch (e) {
      console.log(e);
    }
  }
  //  GET CLIENT AS PER VISIT
  async function getVisitClient(value) {
    //get all visit with populating the user
    setLoading(true);
    const res = await axios_.post("client/getAllVisitsForView");

    const allVisits = res.data.data;
    //GROUP THE VISIT BY CLIENTID-->clientId
    const groupedVisit = allVisits?.reduce((acc, curr) => {
      if (!acc[curr?.clientId]) {
        acc[curr?.clientId] = [];
      }
      acc[curr?.clientId].push(curr);
      return acc;
    }, {});
    //   SORT THE VISIT OF EACH CLIENT
    Object.keys(groupedVisit).forEach((ele) => {
      groupedVisit[ele]?.sort((a, b) => new Date(b?.createdAt) - new Date(a?.createdAt));
    });
    //NOW GET THE LAST VISIT OF EACH CLIENT
    let clientLastVisit = groupedVisit?.map((ele, ind) => {
      return ele[0];
    });

    const today = new Date();
    //  CLIENT LIST WHICH HAVE MORE THAN 30 DAYS AGO LIST
    const countMoreThan30DaysAgo = clientLastVisit?.filter((visit) => {
      const visitDate = new Date(visit?.createdAt);
      return today - visitDate > 30 * 24 * 60 * 60 * 1000;
    });

    const countMoreThan15DaysAgo = clientLastVisit?.filter((visit) => {
      const visitDate = new Date(visit?.createdAt);
      return today - visitDate > 15 * 24 * 60 * 60 * 1000; //Day/Hour/Min/Sec/MiliSec
    });
    const countMoreThan10DaysAgo = clientLastVisit?.filter((visit) => {
      const visitDate = new Date(visit?.createdAt);
      return today - visitDate > 10 * 24 * 60 * 60 * 1000;
    });

    if (value == "Visit_not_done over_30_days") {
      return countMoreThan30DaysAgo;
    }
    if (value == "Visit_not_done over_15_days") {
      return countMoreThan15DaysAgo;
    }
    if (value == "Visit_not_done over_10_days") {
      return countMoreThan10DaysAgo;
    }
  }
  async function handleDelete(ele) {
    setRecord(ele);

    setShowDelete(true);
  }
  async function deleteRecord() {
    const res = await axios_.post("client/deleteClientForNesView", { clientId: record._id });
    if (res.status === 200) {
      setViewTableData((prev) => {
        const obj = { ...prev };
        obj.list = obj.list.filter((element) => element._id !== record._id);
        return obj;
      });
      showMessage("Record deleted successfully", true);
      setShowDelete(false);
    }
  }
  function handleEdit(record) {
    setRecord((prev) => record);
    setShowModal(true);
  }
  // HANDLING THE CONTACT AND CLIENT LIST
  function handleChange(e) {
    setCurrentTab(e.target.value);
  }

  //tabledate.map-----> client --->
  async function groupClientByClientId() {
    let res = await axios_.post("client/getAllContactForView");
    const clientList = res.data.data;

    const combindeData = clientList.reduce((acc, curr) => {
      if (!acc[curr.clientId]) {
        acc[curr.clientId] = [];
      }
      acc[curr.clientId].push(curr);
      return acc;
    }, {});

    setCombindeContact(combindeData);
  }

  //   DELETE FUNCTION FOR THE CONTACT TAB
  function handleContactDelete(contact, companyName, ind) {
    const contactList = selectedContactList[companyName];
    contactList.splice(ind, 1);
    setSelectedContactList((prev) => {
      const obj = { ...prev };
      obj[companyName] = contactList;
      return obj;
    });
  }

  //   EDIT FUNCTION FOR THE CONTACT TAB
  function handleContactEdit(contact, companyName, ind) {
    contact.companyName = companyName;
    contact.index = ind;
    setContactFormData(contact);

    setShowContactModal(true);

    //in contact we have the  contact id we can updated in db by this
  }
  async function handleContactSave() {
    const data = await axios_.post("client/updateContactForView", { contactFormData });
    const contactList = selectedContactList[contactFormData?.companyName];
    contactList.splice(contactFormData.ind, 1, contactFormData);
    setSelectedContactList((prev) => {
      const obj = { ...prev };
      obj[contactFormData?.companyName] = contactList;
      return obj;
    });
    setShowContactModal(false);
    showMessage("Contact updated successfully", true);
  }

  //  CONTACT CHANGE FUN
  function handleChangeContact(e) {
    setContactFormData((prev) => {
      return { ...prev, [e.target.name]: e.target.value };
    });
  }
  function handleModalClose() {
    setShowContactModal(false);
    // setContactEdit(false);
    setContactFormData({ name: "", designation: "", contact_1: "", contact_2: "", mail: "" });
    // setIndex(null);
  }

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", width: "100%", height: "100%" }}>
        {/* <MainLoader /> */}
        <Spinner />
      </div>
    );
  }
  const list = Object.keys(selectedContactList);
  return (
    <div style={{ overflowX: "scroll", scrollbarWidth: "none" }}>
      {/* MODAL */}
      <DeleteModal handleCancel={setShowDelete} handleDelete={deleteRecord} visible={showDelete} />

      {/* Contact */}
      <Modal visible={showContactModal} onClose={handleModalClose} modalTransaprent={true} maxWidth="40rem" minHeight={"15rem"} title="Add/Edit Contact">
        <Form>
          <InputRow col={2}>
            <Input name="name" title="Name" onChange={handleChangeContact} value={contactFormData.name} />
            <Input name="designation" title="Designation" onChange={handleChangeContact} value={contactFormData.designation} />
            <Input name="contact_1" title="contact_1" onChange={handleChangeContact} value={contactFormData.contact_1} />
            <Input name="contact_2" title="contact_2" onChange={handleChangeContact} value={contactFormData.contact_2} />
            <Input name="mail" title="Email" onChange={handleChangeContact} value={contactFormData.mail} />
            <Button title={"Submit"} onClick={handleContactSave} />
          </InputRow>
        </Form>
      </Modal>
      <div style={{ display: "flex", gap: "0.8rem", marginBottom: "1rem", marginTop: "1rem", alignItems: "center", cursor: "pointer" }} onClick={() => router.back()}>
        <FaArrowLeft style={{ cursor: "pointer" }} name="left" />
        <p style={{ fontSize: "0.9rem" }}>Back</p>
        {/* <div>{`Records of ${viewTableData.list[0].viewName} view`}</div> */}
      </div>

      {viewTableData.list.length > 0 ? (
        <div className={styles.table}>
          <div style={{ display: "flex", justifyContent: "space-between", marginLeft: "1rem", marginRight: "2rem" }}>
            <div
              style={{
                display: "flex",
                width: "100vw",
                justifyContent: "space-between",
                gap: "0.8rem",
                marginBottom: "2rem",
                alignItems: "center",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "1.3rem",
              }}
            >
              <p style={{ fontSize: "1rem" }}> {decodeURIComponent(params.name).toUpperCase()} clients list</p>
              <div>
                <select style={{ width: "8rem", padding: "0.6rem", outline: "none", borderRadius: "1rem", cursor: "pointer" }} onChange={handleChange} value={currentTab}>
                  <option value="client" style={{ cursor: "pointer" }}>
                    Client{" "}
                  </option>
                  <option value="contact" style={{ cursor: "pointer" }}>
                    Contact
                  </option>
                  <option value="all" style={{ cursor: "pointer" }}>
                    All
                  </option>
                </select>
              </div>
              {/* <div>{`Records of ${viewTableData.list[0].viewName} view`}</div> */}
            </div>
          </div>

          {currentTab === "contact" ? (
            <div style={{ marginLeft: "1rem" }}>
              <table>
                <thead>
                  <tr>
                    <th>Action</th>
                    <th>Company Name</th>
                    <th>Name</th>
                    <th>Contact 1</th>
                    <th>Contact 2</th>
                    <th>Mail</th>
                    <th>Designation</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.keys(selectedContactList).map((companyName) => {
                    return selectedContactList[companyName].map((col, ind) => {
                      return (
                        <tr key={ind}>
                          <td>
                            <p>
                              {viewPermissions[2] === 1 && <BiPencil size={15} color="#bf9f65" style={{ cursor: "pointer" }} onClick={() => handleContactEdit(col, companyName, ind)} />}{" "}
                              {viewPermissions[3] === 1 && (
                                <IoClose
                                  size={15}
                                  color="#ff0000d2"
                                  style={{ cursor: "pointer" }}
                                  onClick={() => {
                                    handleContactDelete(col, companyName, ind);
                                  }}
                                />
                              )}
                            </p>
                          </td>
                          <td>{companyName}</td>
                          <td>{col.name}</td>
                          <td>{col.contact_1}</td>
                          <td>{col.contact_2}</td>
                          <td>{col.mail}</td>
                          <td>{col.designation}</td>
                        </tr>
                      );
                    });
                  })}
                </tbody>
              </table>
            </div>
          ) : currentTab === "all" ? (
            <DataTable data={allClients} handleDelete={handleDelete} itemsPerPage={12} handleEdit={handleEdit} showOptions={true} showButton={true} />
          ) : (
            <DataTable data={viewTableData} handleDelete={handleDelete} handleEdit={handleEdit} itemsPerPage={12} showButton={true} showOptions={true} />
          )}
        </div>
      ) : (
        <div style={{ width: "70vw", display: "flex", justifyContent: "center", fontSize: "1.5rem" }}>
          <h1>No client of this view</h1>
        </div>
      )}
    </div>
  );
};

export default ViewTable;
