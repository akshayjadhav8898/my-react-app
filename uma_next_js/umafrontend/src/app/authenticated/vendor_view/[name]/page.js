"use client";
import { axios_ } from "@/axios";
import DataTable from "@/component/DataTable/DataTable";
import { FaArrowLeft } from "react-icons/fa";
import React, { useState, useEffect, useContext } from "react";
import { useRouter } from "next/navigation";
import Modal from "@/component/Modal/Modal";
import VendorForm from "@/Forms/VendorForm";
import DeleteModal from "@/component/DeleteModal/DeleteModal";
import { Context } from "@/store/store";
//GET THE FULL LIST OF ALL VENDORS NEED TO FILTER OUT ON MONDAY
function VendorViewTable({ params }) {
  const [viewList, setViewList] = useState([]);
  const [allVendors, setAllVendors] = useState({ list: [], permissions: [1, 1, 1, 1] });
  const [filterData, setFilterData] = useState({});
  const [record, setRecord] = useState(undefined);
  const [showModal, setShowModal] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [edit, setEdit] = useState(null);

  const { vendorPermissions, showMessage } = useContext(Context);

  const router = useRouter();

  useEffect(() => {
    fetchData();
  }, [params.name]);
  useEffect(() => {
    handleClientFilter(decodeURIComponent(params.name));
  }, [allVendors, params.name]);

  const handleClientFilter = (value) => {
    if (value === "") {
      setFilterData(allVendors);
    } else {
      const searchValue = value.toLowerCase();

      const arrr = allVendors?.list?.filter((ele) => {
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

      setFilterData({ list: arrr, permissions: [1, 1, 1, 1] });
      //   setFilterData({ list: arrr, permissions: [1, 1, 1, 1] });
    }
  };
  async function fetchData() {
    try {
      const res = await axios_.post("client/getAllVendors");
      setAllVendors({ list: res?.data?.data, permissions: [1, 1, 1, 1] });
      setViewList(res?.data?.data);
    } catch (e) {
      console.log(e);
    }
  }
  function handleTblRefresh() {
    fetchData();
    handleClientFilter(decodeURIComponent(params.name));
  }
  function handleDeleteConfirmation(record, type, ind) {
    setEdit({ record, type });
    setShowDelete(true);
  }
  async function handleDelete() {
    if (edit.record._id === "") {
      return;
    }
    const deletedResponse = await axios_.post("client/deleteVendor", { id: edit.record._id });
    if (deletedResponse?.status === 200) {
      // update the state also

      const newData = filterData?.list?.filter((ele) => ele._id !== edit.record._id);

      // setData({ list: newData, permissions: vendorPermissions });
      //   setData({ list: newData, permissions: [1, 1, 1, 1] });
      setFilterData({ list: newData, permissions: vendorPermissions });
      //   setFilterData({ list: newData, permissions: [1, 1, 1, 1] });
      showMessage("Vendor deleted Successfully", true);
      setShowDelete(false);
    }
  }
  function handleEdit(rec) {
    setShowModal(true);
    setRecord(rec);
  }
  function handleSave() {}
  return (
    <div className="customersContainer">
      <DeleteModal visible={showDelete} handleDelete={handleDelete} handleCancel={() => setShowDelete(false)} />
      {
        <Modal visible={showModal} maxWidth="90%" minHeight={"90%"} title={`${record ? "Update" : "Add"} Vendor Information`} onClose={() => setShowModal(false)}>
          <VendorForm record={record} permission={[1, 1]} handleSave={handleSave} vendorPermissions={[1, 1, 1, 1]} />
        </Modal>
      }
      <div style={{ display: "flex", gap: "0.8rem", marginBottom: "1rem", marginTop: "1rem", alignItems: "center", cursor: "pointer" }} onClick={() => router.back()}>
        <FaArrowLeft style={{ cursor: "pointer" }} name="left" />
        <p style={{ fontSize: "0.9rem" }}>Back</p>
        {/* <div>{`Records of ${viewTableData.list[0].viewName} view`}</div> */}
      </div>
      {/* <DataTable /> */}
      {filterData.length == 0 ? (
        <p>No View Data</p>
      ) : (
        <DataTable
          data={filterData}
          showOptions={true}
          onRefresh={handleTblRefresh}
          handleDelete={(record, index) => handleDeleteConfirmation(record, "", index)}
          handleEdit={handleEdit}
          showButton={true}
        />
      )}{" "}
    </div>
  );
}

export default VendorViewTable;
