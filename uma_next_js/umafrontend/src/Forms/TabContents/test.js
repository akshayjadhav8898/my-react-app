import { useContext, useEffect, useState, useRef } from "react";

import styles from "./../style.module.css";
import DeleteModal from "@/component/DeleteModal/DeleteModal";
import FileSelectInput from "@/component/FileSelectInput/FileSelectInput";
import SearchInput from "@/component/SearchInput/SearchInput";
import Button from "@/component/Button/Button";
import Modal from "@/component/Modal/Modal";
import Form from "@/component/Form/Form";
import DataTable from "@/component/DataTable/DataTable";
import { Context } from "@/store/store";
import InputRow from "@/component/InputRow/InputRow";
import Select from "@/component/Select/Select";
import Input from "@/component/Input/Input";
import Add from "@/component/AddItem/Add";
import { axios_ } from "@/axios";
import MainLoader from "@/component/MainLoader/MainLoader";
import { useReactToPrint } from "react-to-print";
import "./labelPrint.css";
import { uploadFile } from "@/util";
import VisitingCards from "@/component/VisitingCards/VisitingCards";

function Info({ record, setShowModal, fetchData }) {
  const { showMessage, user, permissonArr } = useContext(Context);
  let userName = user?.name;
  const [contactFormData, setContactFormData] = useState({ name: "", designation: "", mobile_Number: "", alternate_Mobile_Number: "", mail: "", address: "", state: "", city: "", country: "" });
  const [showContactModal, setShowContactModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [contact, setContact] = useState([]); //
  const [contactEdit, setContactEdit] = useState(false);
  const [index, setIndex] = useState(null);
  const [showSelecteAddress, setShowSelectAddress] = useState(false);
  // Print address
  const [printAddressList, setPrintAddressList] = useState({ list: [], permissions: [1, 1, 1, 1, 1] });
  const [checkedAddress, setCheckedAddress] = useState({});
  const labelRef = useRef(null);
  const handleLabelPrint = useReactToPrint({ content: () => labelRef.current });

  const [addresss, setAddress] = useState([]);
  const [addressFormData, setAddressFormData] = useState({
    addressType: "",
    addressLine1: "",
    addressLine2: "",
    country: "",
    state: "",
    city: "",
    zipCode: "",
  });

  const [showAddressModal, setShowAddressModal] = useState(false);
  const [edit, setEdit] = useState(undefined);
  const [editMode, setEditMode] = useState(false);
  const [customerRecord, setCustomerRecord] = useState();
  const [showDelete, setShowDelete] = useState(false);
  const [visitingCard, setVisitingCard] = useState({ documentName: "", File: "" });
  const [visitingCards, setVisitingCards] = useState([]);

  useEffect(() => {
    const checkedAdd = Object.entries(checkedAddress).filter((arr) => arr[1] === true);
    const checkedIds = checkedAdd.map((ele) => ele[0]);
    const selectedAddresses = addresss?.list?.filter((ele) => checkedIds.includes(ele._id)) || [];
    const per = permissonArr.length > 0 ? permissonArr : [1, 1, 1, 1];
    // setPrintAddressList({ list: [...selectedAddresses], permissions: [2, 2, 2, 2, 2] });
    setPrintAddressList({ list: [...selectedAddresses], permissions: per });
  }, [checkedAddress, addresss?.list]);

  useEffect(() => {
    setEditMode(record !== undefined);

    setCustomerRecord(record);
    setVisitingCards(record?.visitingCards || []);
    getCustomerContacts();
    getCustomerAddress();
  }, [record]);

  async function handleSave() {
    try {
      let newContacts = [];
      if (contact?.list) {
        // update the only contact which are not already in db , if the id is not present means not saved in db
        newContacts = contact.list
          .filter((c) => c._id === "")
          .map((c) => {
            return {
              mobile_Number: c.mobile_Number,
              alternate_Mobile_Number: c.alternate_Mobile_Number,
              mail: c.mail,
              name: c.name,
              designation: c.designation,
              address: c?.address,
              city: c?.city,
              state: c?.state,
              country: c?.country,
            };
          });
      }

      let newAddress = [];
      if (addresss?.list) {
        newAddress = addresss.list
          .filter((c) => c._id === "")
          .map((c) => {
            return { addressType: c.addressType, addressLine1: c.addressLine1, addressLine2: c.addressLine2, country: c.country, state: c.state, city: c.city, zipCode: c.zipCode };
          });
      }

      let cards = visitingCards?.filter((card) => !card?._id).map(({ _id, ...rest }) => ({ ...rest }));
      if (editMode) {
        //
        let clientData = { ...customerRecord };
        clientData.updatedBy = user?.name;
        clientData.updatedAt = Date.now();
        let res = await axios_.post("/client/updateClient", { client: clientData, contact: newContacts, address: newAddress, userId: user?._id, visitingCards: cards });

        if (res.status == 200) {
          showMessage("Success", true);
          //make entry in the editHistory
          const contactList = [...contact?.list];
          const addressList = [...addresss.list];
          const obj = { ...customerRecord, contactList, addressList };
          const obj2 = { recordId: record._id, jsonData: obj, tableName: "info", userId: user._id };
          let response = await axios_.post("/client/createHistory", { obj2 });
          setEdit(false);
        } else {
          showMessage("Failed , Try again", false);
        }
      } else {
        let customerData = customerRecord;
        customerData.createdBy = user?.name;
        customerData.createdBy = userName;
        let res = await axios_.post("/client/createClient", { client: customerData, contact: newContacts, address: newAddress, visitingCards: cards });

        if (res.status == 200) {
          showMessage("Success", true);
          await fetchData();
          setShowModal(false);
        } else {
          showMessage("Failed , Try again", false);
        }
      }
    } catch (e) {
      console.log(e);
    }
  }
  function handleChange(e) {
    try {
      let file;
      if (e.target?.type === "fileInput") {
        file = e.target.file;
      }
      setCustomerRecord((prev) => {
        if (file) {
          return { ...prev, [e.target.name]: e.target.value, [e.target.name + "File"]: file };
        } else {
          return { ...prev, [e.target.name]: e.target.value };
        }
      });
    } catch (e) {
      console.log(e);
    }
  }
  async function getCustomerContacts() {
    try {
      if (record) {
        let res = await axios_.post("client/getClientContacts", { clientId: record._id });

        if (res.status === 200) {
          const per = permissonArr.length > 0 ? permissonArr : [1, 1, 1, 1, 1];
          // setContact({ list: res.data.data, permissions: [1, 1, 1, 1] });
          setContact({ list: res.data.data, permissions: per });
        } else {
          setContact([]);
        }
      } else {
        setContact([]);
      }
    } catch (e) {
      setContact([]);
    }
  }

  async function getCustomerAddress() {
    try {
      if (record) {
        setLoading(true);
        let res = await axios_.post("client/getClientAddress", { clientId: record._id });

        if (res.status === 200) {
          const per = permissonArr.length > 0 ? permissonArr : [1, 1, 1, 1];
          setAddress({ list: res.data.data, permissions: per });
          // setAddress({ list: res.data.data, permissions: [1, 1, 1, 1] });

          setLoading(false);
        } else {
          setAddress([]);
        }
      } else {
        setAddress([]);
      }
    } catch (e) {
      setLoading(false);
      setAddress([]);
    }
  }
  async function saveContacts() {
    if (!contactFormData.name || !contactFormData.address) {
      showMessage("Please fill required fields", false);
      return;
    }

    // contact.list.splice(contactFormData.ind, 1, contactFormData);
    if (contactEdit) {
      const editIndex = index;
      delete contactFormData.ind;
      setContact((prev) => {
        let obj = { ...prev };
        obj.list.splice(editIndex, 1, contactFormData);
        return obj;
      });

      const data = await axios_.post("client/updateContact", { contactFormData });
      if (data.status === 200) {
        showMessage("Contact updated Successfully", true);
      }
      setContactFormData({ name: "", designation: "", mobile_Number: "", alternate_Mobile_Number: "", mail: "", address: "", city: "", state: "", country: "" });
      setShowContactModal(false);
      setContactEdit(false);
      return;
    }
    setContact((prev) => {
      let obj = { ...prev };
      if (!obj?.list) {
        obj.list = [
          {
            _id: "",
            name: contactFormData.name,
            mobile_Number: contactFormData.mobile_Number,
            alternate_Mobile_Number: contactFormData.alternate_Mobile_Number,
            mail: contactFormData.mail,
            address: contactFormData?.address,
            designation: contactFormData.designation,
            city: contactFormData?.city,
            state: contactFormData?.state,
            country: contactFormData?.country,
          },
        ];
        // obj.permissions = [1, 1, 1, 1];
        obj.permissions = permissonArr.length > 0 ? permissonArr : [1, 1, 1, 1];
      } else {
        obj.list = [
          {
            _id: "",
            name: contactFormData.name,
            mobile_Number: contactFormData.mobile_Number,
            alternate_Mobile_Number: contactFormData.alternate_Mobile_Number,
            mail: contactFormData.mail,
            designation: contactFormData.designation,
            city: contactFormData?.city,
            state: contactFormData?.state,
            country: contactFormData?.country,
          },
          ...obj.list,
        ];
      }
      return obj;
    });
    setShowContactModal(false);
    setContactFormData({ name: "", designation: "", mobile_Number: "", alternate_Mobile_Number: "", mail: "", address: "", city: "", state: "", country: "" });
  }
  async function saveAddress() {
    if (!addressFormData.addressType || !addressFormData.addressLine1 || !addressFormData.country || !addressFormData.state || !addressFormData.city) {
      return showMessage("Please fill all fields", false);
    }

    //if user want to edit then this block will run
    if (contactEdit) {
      // const editIdex = addressFormData.index;
      // delete addressFormData.index;

      setAddress((prev) => {
        let obj = { ...prev };
        obj?.list.splice(index, 1, addressFormData); // delete the older record and update the new one
        return obj;
      });
      const data = await axios_.post("client/updateAddress", { addressFormData });
      if (data.status === 200) {
        showMessage("Address updated Successfully", true);
      }

      setIndex(null);
      setAddressFormData({ addressType: "", addressLine1: "", addressLine2: "", country: "", state: "", city: "", zipCode: "" });
      setShowAddressModal(false);
      setContactEdit(false);
      return;
    }

    // new record
    setAddress((prev) => {
      let obj = { ...prev };
      if (!obj?.list) {
        obj.list = [{ _id: "", ...addressFormData }];
        // obj.permissions = [1, 1, 1, 1];
        obj.permissions = permissonArr.length > 0 ? permissonArr : [1, 1, 1, 1];
      } else {
        obj.list = [{ _id: "", ...addressFormData }, ...obj.list];
      }
      return obj;
    });
    setShowAddressModal(false);
    setAddressFormData({
      addressType: "",
      addressLine1: "",
      addressLine2: "",
      country: "",
      state: "",
      city: "",
      zipCode: "",
    });
  }
  function handleDeleteConfirmation(record, type, ind) {
    setEdit({ record, type });
    setShowDelete(true);
  }
  async function handleDelete() {
    if (edit.type === "contact") {
      setContact((prev) => {
        let obj = { ...prev };
        obj.list = obj.list.filter(
          (c) =>
            c.mobile_Number != edit.record.mobile_Number &&
            c.alternate_Mobile_Number != edit.record.alternate_Mobile_Number &&
            c.mail != edit.record.mail &&
            c.name != edit.record.name &&
            c?.address != edit?.record?.address &&
            c?.city != edit?.record?.city &&
            c?.state !== edit?.record?.state &&
            c?.country != edit?.record?.country
        );
        // city: "", state: "", country: ""
        return obj;
      });
      if (edit.record?._id !== "") {
        await axios_.post("client/deleteClientContact", { contactId: edit.record?._id });
      }
    } else if (edit.type === "address") {
      setAddress((prev) => {
        let obj = { ...prev };
        obj.list = obj.list.filter((c) => c.addressType != edit.record.addressType && c.addressLine1 != edit.record.addressLine1 && c.addressLine2 != edit.record.addressLine2);
        return obj;
      });
      if (edit.record?._id !== "") {
        // await axios_.post("client/deleteClientContact", { addressId: edit.record?._id });
        await axios_.post("client/deleteClientAddress", { addressId: edit.record?._id });
      }
    }
    setShowDelete(false);
    setEdit(undefined);
  }
  function handleChangeContact(e) {
    setContactFormData((prev) => {
      return { ...prev, [e.target.name]: e.target.value };
    });
  }
  function handleChangeAddress(e) {
    setAddressFormData((prev) => {
      return { ...prev, [e.target.name]: e.target.value };
    });
  }
  function handleContactEdit(rec, index) {
    setShowContactModal(true);
    setContactEdit(true);
    setIndex(index);
    setContactFormData(rec);
  }
  function handleModalClose() {
    setShowContactModal(false);
    setContactEdit(false);
    setContactFormData({ name: "", designation: "", mobile_Number: "", alternate_Mobile_Number: "", mail: "", address: "", city: "", state: "", country: "" });
    setIndex(null);
  }

  //here we get row index /// in
  function handleAddresEdit(rec, index) {
    // rec.index = index;
    delete rec._v;
    setIndex(index); //so we get that in the list of address which obj we need to edit
    setShowAddressModal(true); //opeinig the modal with edit values
    setContactEdit(true); // so that on the save btn we have a check if the contact edit is true then change in the existing list else create one obj and save.
    setAddressFormData(rec); // to get the value is modal
  }

  async function handleFileChange(e) {
    const fileName = await uploadFile(e.target.files[0]);
    if (!fileName) return showMessage("Failed to upload document, Please try again", false);
    setVisitingCard((prev) => ({ documentName: fileName, File: e.target.files[0] }));
    setVisitingCards((prev) => [...prev, { name: "Visiting Card", fileName }]);
  }

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", width: "80%", height: "70%" }}>
        <MainLoader />
      </div>
    );
  }

  return (
    <div className={styles.customerForm}>
      {/*LABEL PRINTING  */}
      <div ref={labelRef} className="labelContainer">
        {/* 1 Company info */}

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ textAlign: "center", marginBottom: "1rem" }}>
            <div style={{}}>
              <img src="https://www.umaornaments.com/images/logo.png" />
              {/* <p style={{ textAlign: "right", marginBottom: "1rem" }}>{getDate()}</p> */}
            </div>
            <div className="hrLine"></div>
          </div>
          <div>
            <p style={{ display: "flex", gap: "1.5rem", fontSize: "1.1rem" }}>
              <span className="label"> From</span> <span>Uma Ornaments</span>
            </p>
            <p style={{ display: "flex", gap: "1.4rem", fontSize: "1.1rem" }}>
              <span className="label">Address</span>

              <span style={{ marginTop: "0.5rem" }}>B-40, Nandbhavan Industrial Estate, Mahakali Caves Road, Andheri (E) Mumbai 400 093 , Maharashtra, India.</span>
            </p>
          </div>
          <div>
            <p style={{ display: "flex", gap: "1rem", fontSize: "1.1rem" }}>
              <span className="label">Contacts </span>
              <span style={{ marginTop: "0.5rem" }}>+91 77383 62009</span>
            </p>
          </div>
          <div className="hrLine"></div>
        </div>

        {/*2  Selected Multiple Address */}
        <div style={{ display: "flex", flexDirection: "column", marginTop: "1rem", fontSize: "1.1rem", gap: "0.8rem" }}>
          <p style={{ display: "flex", gap: "1.7rem" }}>
            <span className="label"> To </span> <span>{customerRecord?.companyName}</span>
          </p>

          <div>
            {printAddressList.list.map((ele, ind) => {
              return (
                <div style={{ display: "flex", gap: "1.5rem", fontSize: "1.1rem", marginBottom: "1rem" }}>
                  {printAddressList?.list?.length > 1 ? <p className="label">Address {ind + 1}</p> : <p className="label">Address </p>}

                  {
                    <p>
                      <span>{ele.addressLine1} </span>
                      <span>{ele.addressLine2} </span>
                      <span>
                        {ele.city} {ele.state} {ele.country} {ele.zipCode}
                      </span>
                    </p>
                  }
                </div>
              );
            })}
          </div>
          {/* <DataTable data={printAddressList} /> */}
        </div>
      </div>

      {/* {Select address for label} */}
      <Modal
        visible={showSelecteAddress}
        onClose={() => {
          setShowSelectAddress(false), setCheckedAddress({});
        }}
        maxWidth="80%"
        minHeight="80%"
        title="Select address"
      >
        <div style={{ marginTop: "1.2rem" }}>
          <DataTable
            data={addresss}
            showOptions={true}
            handleEdit={handleAddresEdit}
            handleDelete={(record, index) => handleDeleteConfirmation(record, "address", index)}
            itemsPerPage={5}
            onRefresh={getCustomerContacts}
            check={true}
            checkedAddress={checkedAddress}
            setCheckedAddress={setCheckedAddress}
          />
        </div>

        <Button title={"Print"} onClick={handleLabelPrint} />
      </Modal>

      {/* Contact */}
      <Modal visible={showContactModal} onClose={handleModalClose} modalTransaprent={true} maxWidth="40rem" minHeight={"15rem"} title="Add/Edit Contact">
        <Form>
          <InputRow col={2}>
            <Input name="name" required={true} title="Name" onChange={handleChangeContact} value={contactFormData.name} />
            <Input name="designation" title="Designation" onChange={handleChangeContact} value={contactFormData.designation} />
            {/* <Select name="contactType" title="Type" onChange={handleChangeContact} value={contactFormData.contactType} /> */}
            <Input name="mobile_Number" title="Mobile Number" onChange={handleChangeContact} value={contactFormData.mobile_Number} />
            <Input name="alternate_Mobile_Number" title="Alternate Mobile Number" onChange={handleChangeContact} value={contactFormData.alternate_Mobile_Number} />
            <Input name="mail" title="Email" onChange={handleChangeContact} value={contactFormData.mail} />
            <Input required={true} name="address" title="Address" onChange={handleChangeContact} value={contactFormData.address} />
            <Select name="city" title="City" value={contactFormData?.city} onChange={handleChange} />
            <Select name="state" title="State" value={contactFormData?.state} onChange={handleChange} />
            <Select name="country" title="Country" value={contactFormData?.country} onChange={handleChange} />
            <Button title={"Submit"} onClick={saveContacts} />
          </InputRow>
        </Form>
      </Modal>

      {/* Address */}
      <Modal visible={showAddressModal} onClose={() => setShowAddressModal(false)} modalTransaprent={true} maxWidth="40rem" minHeight={"10rem"} title="Add/Edit Contact">
        <Form>
          <InputRow col={2}>
            {/* <Input name="addressType" title="Address Type" onChange={handleChangeAddress} value={addressFormData.addressType} /> */}
            <Select required={true} name="addressType" title="Address Type" value={addressFormData?.addressType} onChange={handleChangeAddress} />
            <Input required={true} name="addressLine1" title="Address Line 1" onChange={handleChangeAddress} value={addressFormData.addressLine1} />
            <Input name="addressLine2" title="Address Line 2" onChange={handleChangeAddress} value={addressFormData.addressLine2} />
            <Input required={true} name="zipCode" title="Zip/Pin Code" onChange={handleChangeAddress} value={addressFormData.zipCode} />
            <Select required={true} name="country" title="Country" value={addressFormData?.country} onChange={handleChangeAddress} />
            <Select required={true} name="state" title="State" value={addressFormData?.state} onChange={handleChangeAddress} />
            <Select required={true} name="city" title="City" value={addressFormData?.city} onChange={handleChangeAddress} />
            <Button title={"Submit"} onClick={saveAddress} />
          </InputRow>
        </Form>
      </Modal>

      <DeleteModal visible={showDelete} handleDelete={handleDelete} handleCancel={() => setShowDelete(false)} />
      <div style={{ display: "flex", justifyContent: "end", marginRight: "3rem" }}>
        {(permissonArr[0] === 1 || permissonArr[2] === 1) && (
          <InputRow>
            <Button title={"Save"} onClick={handleSave} />
          </InputRow>
        )}
      </div>
      {/* BASIC INFO */}
      <InputRow>
        <Select name="companyType" required={true} title="Company Type" value={customerRecord?.companyType} onChange={handleChange} />
        <Input name="companyName" required={true} title="Company Name" value={customerRecord?.companyName} onChange={handleChange} />
        <Input name="email" title="Client Email" value={customerRecord?.email} onChange={handleChange} />
        <Select name="status" title="Status" value={customerRecord?.status} onChange={handleChange} />
        <Select name="priority" title="Priority" value={customerRecord?.priority} onChange={handleChange} />
        <Select name="accountManager" title="Account Manager" value={customerRecord?.accountManager} onChange={handleChange} />
        <Select name="city" title="City" value={customerRecord?.city} onChange={handleChange} />
        <Select name="state" title="State" value={customerRecord?.state} onChange={handleChange} />
        <Select name="country" title="Country" value={customerRecord?.country} onChange={handleChange} />
        <Input name="followUpBy" title="Follow Up By" value={customerRecord?.followUpBy} onChange={handleChange} />
        <FileSelectInput name="pan" title="PAN" value={{ val: customerRecord?.pan, file: customerRecord?.panFile }} onChange={handleChange} />
        <FileSelectInput name="gst" title="GST" value={{ val: customerRecord?.gst, file: customerRecord?.gstFile }} onChange={handleChange} />
        <Input name="limit" title="Limit" value={customerRecord?.limit} onChange={handleChange} />
        <Input name="paymentReminderWpNo" title="Payment Remidner Whatsapp No" type="number" value={customerRecord?.paymentReminderWpNo} onChange={handleChange} />
        <Input name="paymentReminderMail" title="Payment Reminder Mail" value={customerRecord?.paymentReminderMail} onChange={handleChange} />
        <Input name="reference" title="Reference" value={customerRecord?.reference} onSearch={handleChange} onChange={handleChange} />
        <Input type="file" title="Visiting card" onChange={handleFileChange} />
      </InputRow>

      <VisitingCards data={visitingCards} />

      {/* Contacts */}
      <div style={{ display: "flex", width: "100%", flexDirection: "column" }}>
        <span style={{ paddingBlock: "10px", display: "flex", alignItems: "center", gap: "10px" }}>
          Contacts <Add onClick={() => setShowContactModal(true)} />
        </span>

        {contact?.list?.length == 0 || contact.length == 0 ? (
          <p style={{ fontSize: "13px", marginBottom: "2rem" }}>{`${editMode ? "No Contact Found, " : ""} Please Click Add New to add contacts.`}</p>
        ) : (
          <DataTable
            data={contact}
            showOptions={true}
            handleEdit={handleContactEdit}
            handleDelete={(record) => handleDeleteConfirmation(record, "contact")}
            itemsPerPage={5}
            onRefresh={getCustomerContacts}
          />
        )}
      </div>

      {/* Address */}
      <div style={{ display: "flex", width: "73rem", flexDirection: "column" }}>
        <span style={{ paddingBlock: "10px", display: "flex", alignItems: "center", gap: "10px" }}>
          Addresses <Add onClick={() => setShowAddressModal(true)} />
        </span>

        {addresss?.list?.length == 0 || addresss.length == 0 ? (
          <p style={{ fontSize: "13px", marginBottom: "2rem" }}>{`${editMode ? "No Address Found, " : ""} Please Click Add New to add address.`}</p>
        ) : (
          <DataTable
            data={addresss}
            showOptions={true}
            handleEdit={handleAddresEdit}
            handleDelete={(record, index) => handleDeleteConfirmation(record, "address", index)}
            itemsPerPage={5}
            onRefresh={getCustomerContacts}
          />
        )}
      </div>

      {/* <InputRow>
        <Button title={"Print"} onClick={handleLabelPrint} />
      </InputRow> */}
    </div>
  );
}

export default Info;
