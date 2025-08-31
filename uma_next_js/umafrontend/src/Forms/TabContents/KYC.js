import { useContext, useEffect, useState, useRef } from "react";
import DeleteModal from "@/component/DeleteModal/DeleteModal";
import FileSelectInput from "@/component/FileSelectInput/FileSelectInput";
import Modal from "@/component/Modal/Modal";
import DataTable from "@/component/DataTable/DataTable";
import { Context } from "@/store/store";
import Add from "@/component/AddItem/Add";
import { axios_ } from "@/axios";
import styles from "./style.module.css";
import Form from "@/component/Form/Form";
import InputRow from "@/component/InputRow/InputRow";
import Input from "@/component/Input/Input";
import Button from "@/component/Button/Button";
import Select from "@/component/Select/Select";
import "./labelPrint.css";
import { hasAccess, hasBtnAccess, hasPermission, uploadFile } from "@/util";
import VisitingCards from "@/component/VisitingCards/VisitingCards";
import PrintOtherLabel from "@/component/PrintOtherLabel/PrintOtherLabel";
import { useReactToPrint } from "react-to-print";
import PrintContactList from "@/component/PrintContactList/PrintContactList";
import axios from "axios";

function KYC({ record, setRecord }) {
  const { showMessage, user, permissonArr } = useContext(Context);
  const [contactFormData, setContactFormData] = useState({ name: "", designation: "", mobile_Number: "", alternate_Mobile_Number: "", mail: "", address: "", state: "", city: "", country: "" });
  const [showContactModal, setShowContactModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [contact, setContact] = useState({ list: [], permissions: [1, 1, 1, 1] }); //
  const [contactEdit, setContactEdit] = useState(false);
  const [index, setIndex] = useState(null);
  const [addresss, setAddress] = useState({ list: [], permissions: [1, 1, 1, 1] });
  const [addressFormData, setAddressFormData] = useState({
    addressType: "",
    addressLine1: "",
    addressLine2: "",
    country: "",
    state: "",
    city: "",
    zipCode: "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [edit, setEdit] = useState(undefined);
  const [editMode, setEditMode] = useState(false);
  const [customerRecord, setCustomerRecord] = useState();
  const [showDelete, setShowDelete] = useState(false);
  const [visitingCard, setVisitingCard] = useState({ documentName: "", File: "" });
  const [visitingCards, setVisitingCards] = useState([]);
  const [showPrint, setShowPrint] = useState(false);
  const [printContact, setPrintContact] = useState([]);
  const [selectedContact, setSelectedContact] = useState([]);

  let userName = user?.name;
  const printRef = useRef(null);

  useEffect(() => {
    setEditMode(record !== undefined);
    setCustomerRecord(record || []);
    setVisitingCards(record?.visitingCards || []);
    getCustomerContacts();
    getCustomerAddress();
    setSelectedContact([]);
  }, [record]);

  useEffect(() => {
    const filteredContacts = contact?.list?.filter((cont) => cont?.designation?.toLowerCase() !== "owner");
    setPrintContact(filteredContacts);
  }, [showPrint]);

  function handleChange(e) {
    try {
      const { name, value, file } = e.target;
      setCustomerRecord((prev) => (file ? { ...prev, [name]: value, [name + "File"]: file } : { ...prev, [name]: value }));
    } catch (e) {
      console.log(e);
    }
  }
  async function handleSave() {
    try {
      setLoading(true);

      const newContacts = contact?.list?.filter((c) => !c?._id) || [];
      const newAddress = addresss?.list?.filter((c) => !c?._id) || [];
      const cards = (visitingCards || []).filter((card) => !card?._id).map(({ _id, ...rest }) => rest);

      if (editMode) {
        const clientData = { ...customerRecord, updatedBy: user?.name, updatedAt: Date.now() };
        const res = await axios_.post("/client/updateClient", {
          client: clientData,
          contact: newContacts,
          address: newAddress,
          userId: user?._id,
          visitingCards: cards,
        });

        if (res.status === 200) {
          showMessage("KYC Successfully updated", true);
          setEdit(false);
        } else {
          showMessage("Failed to update KYC, Try again", false);
        }
      } else {
        const customerData = {
          ...customerRecord,
          createdBy: user?.name || userName,
        };

        const res = await axios_.post("/client/createClient", {
          client: customerData,
          contact: newContacts,
          address: newAddress,
          visitingCards: cards,
        });

        if (res.status === 200) {
          showMessage("KYC Submitted Successfully", true);
          await fetchData();
          setShowModal(false);
        } else {
          showMessage("Failed to create KYC , Try again", false);
        }
      }
    } catch (e) {
      showMessage("Failed to save the client data. Please try again.", false);
      console.error("Error in handleSave:", e);
    } finally {
      setLoading(false);
    }
  }

  async function getCustomerContacts() {
    try {
      if (record) {
        let res = await axios_.post("client/getClientContacts", { clientId: record._id });

        if (res.status === 200) {
          const per = permissonArr.length > 0 ? permissonArr : [1, 1, 1, 1, 1];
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
        // setLoading(true);
        let res = await axios_.post("client/getClientAddress", { clientId: record._id });

        if (res.status === 200) {
          const per = permissonArr.length > 0 ? permissonArr : [1, 1, 1, 1];
          setAddress({ list: res.data.data, permissions: per });
          // setAddress({ list: res.data.data, permissions: [1, 1, 1, 1] });

          // setLoading(false);
        } else {
          setAddress([]);
        }
      } else {
        setAddress([]);
      }
    } catch (e) {
      // setLoading(false);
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
      setContactFormData({ name: "", designation: "", mobile_Number: "", alternate_Mobile_Number: "", mail: "", address: "", state: "", city: "", country: "" });
      setShowContactModal(false);
      setContactEdit(false);
      return;
    }
    const res = await axios_.post("client/createContact", { contactFormData, clientId: record?._id });
    if (res.status === 200) {
      setContact((prev) => ({ ...prev, list: [...prev.list, res.data.data] }));
      showMessage("Contact added successfully", true);
    }

    // setContact((prev) => {
    //   let obj = { ...prev };
    //   if (!obj?.list) {
    //     obj.list = [
    //       {
    //         // _id: "",
    //         name: contactFormData.name,
    //         mobile_Number: contactFormData.mobile_Number,
    //         alternate_Mobile_Number: contactFormData.alternate_Mobile_Number,
    //         mail: contactFormData.mail,
    //         address: contactFormData?.address,
    //         designation: contactFormData.designation,
    //         city: contactFormData?.city,
    //         state: contactFormData?.state,
    //         country: contactFormData?.country,
    //         address: contactFormData?.address,
    //       },
    //     ];
    //     // obj.permissions = [1, 1, 1, 1];
    //     obj.permissions = permissonArr.length > 0 ? permissonArr : [1, 1, 1, 1];
    //   } else {
    //     obj.list = [
    //       {
    //         // _id: "",
    //         name: contactFormData.name,
    //         mobile_Number: contactFormData.mobile_Number,
    //         alternate_Mobile_Number: contactFormData.alternate_Mobile_Number,
    //         mail: contactFormData.mail,
    //         designation: contactFormData.designation,
    //         city: contactFormData?.city,
    //         state: contactFormData?.state,
    //         country: contactFormData?.country,
    //         address: contactFormData?.address,
    //       },
    //       ...obj.list,
    //     ];
    //   }
    //   return obj;
    // });
    setShowContactModal(false);
    setContactFormData({ name: "", designation: "", mobile_Number: "", alternate_Mobile_Number: "", mail: "", address: "", city: "", state: "", country: "" });
  }
  async function saveAddress() {
    // if (!addressFormData.addressType || !addressFormData.addressLine1 || !addressFormData.country || !addressFormData.state || !addressFormData.city) {
    //   return showMessage("Please fill all fields", false);
    // }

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
    const res = await axios_.post("client/crateAddress", { addressFormData, clientId: record?._id });
    if (res.status === 200) {
      setAddress((prev) => ({ ...prev, list: [...prev.list, res.data.data] }));
      showMessage("Address added successfully", true);
    }

    // new record
    // setAddress((prev) => {
    //   let obj = { ...prev };
    //   if (!obj?.list) {
    //     obj.list = [{ ...addressFormData }];
    //     // obj.permissions = [1, 1, 1, 1];
    //     obj.permissions = permissonArr.length > 0 ? permissonArr : [1, 1, 1, 1];
    //   } else {
    //     obj.list = [{ ...addressFormData }, ...obj.list];
    //   }
    //   return obj;
    // });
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
  function getModifiedDate(date) {
    if (!date) return;
    return date?.split("T")[0];
  }
  async function handleDelete() {
    if (!edit?.type || !edit?.record) return; // Prevent errors if edit is undefined

    if (edit.type === "contact") {
      setContact((prev) => {
        let obj = { ...prev };

        obj.list = obj.list.filter((c) => {
          if (edit.record?._id) {
            return c._id !== edit.record._id; // If ID exists, use it
          }
          return !(c.name === edit.record?.name && c.mobile_Number === edit.record?.mobile_Number && c.mail === edit.record?.mail);
        });
        return obj; // Ensure we return the modified state
      });

      if (edit.record?._id) {
        try {
          await axios_.post("client/deleteClientContact", { contactId: edit.record._id });
        } catch (error) {
          console.error("Error deleting contact:", error);
        }
      }
    } else if (edit.type === "address") {
      setAddress((prev) => {
        let obj = { ...prev };

        obj.list = obj.list.filter((c) => {
          if (edit.record?._id) {
            return c._id !== edit.record._id; // If ID exists, use it
          }
          return !(c.addressType === edit.record?.addressType && c.addressLine1 === edit.record?.addressLine1 && c.addressLine2 === edit.record?.addressLine2);
        });

        return obj;
      });

      if (edit.record?._id) {
        try {
          await axios_.post("client/deleteClientAddress", { addressId: edit.record._id });
        } catch (error) {
          console.error("Error deleting address:", error);
        }
      }
    }

    setShowDelete(false);
    setEdit(undefined);
  }

  function handleChangeContact(e) {
    const { name, value } = e.target;
    setContactFormData((prev) => ({ ...prev, [name]: value }));
  }
  function handleChangeAddress(e) {
    setAddressFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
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
    // setVisitingCard((prev) => ({ documentName: fileName, File: e.target.files[0] }));
    setVisitingCards((prev) => [...prev, { name: "Visiting Card", fileName }]);
  }

  //PRINT
  const handleLabelPrint = useReactToPrint({
    content: () => printRef.current,
    onBeforeGetContent: () => {
      return new Promise((resolve) => {
        // Remove old style if any
        const oldStyle = document.getElementById("dynamic-print-style");
        if (oldStyle) oldStyle.remove();

        // Inject style
        const style = document.createElement("style");
        style.id = "dynamic-print-style";
        style.innerHTML = `
            @media print {
              @page {
                size:5in 3.3in;
                margin: 0;
              }
              .MulLabelPrintContainer {
                width: 100%;
                height: 100vh;
                box-sizing: border-box;
    
                background-image: url('/label_baground.jpg');
                background-size: cover;
                background-repeat: no-repeat;
                background-position: center;
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
              }
            }
          `;
        document.head.appendChild(style);

        // Preload background image before printing
        const img = new Image();
        img.src = "/label_baground.jpg";
        img.onload = () => {
          resolve(); // Proceed to print after image is loaded
        };
        img.onerror = () => {
          console.warn("Failed to load background image.");
          resolve(); // Still proceed, fallback to printing without it
        };
      });
    },
    onAfterPrint: () => {
      const style = document.getElementById("dynamic-print-style");
      if (style) style.remove();
    },
  });
  function handlePrint() {}

  return (
    <div className={styles.kycContainer}>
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
            <Select name="city" title="City" value={contactFormData?.city} onChange={handleChangeContact} />
            <Select name="state" title="State" value={contactFormData?.state} onChange={handleChangeContact} />
            <Select name="country" title="Country" value={contactFormData?.country} onChange={handleChangeContact} />
            {hasPermission(permissonArr, "Create_Update") && <Button title={"Submit"} onClick={saveContacts} />}
          </InputRow>
        </Form>
      </Modal>

      {/* Address */}
      <Modal visible={showAddressModal} maxWidth="40rem" minHeight={"10rem"} title="Add/Edit Contact" onClose={() => setShowAddressModal(false)} modalTransaprent={true}>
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
            {hasPermission(permissonArr, "Create_Update") && <Button title={"Submit"} onClick={saveAddress} />}
          </InputRow>
        </Form>
      </Modal>
      {/* SELECT CONTACT FOR PRINT */}
      <Modal visible={showPrint} maxWidth="90%" minHeight={"20rem"} title="Select Contact" style={{ top: "35%" }} onClose={() => setShowPrint(false)}>
        <PrintContactList contact={printContact} handlePrint={handlePrint} setSelectedContact={setSelectedContact} />
        {selectedContact?.length > 0 && <Button title="Print" onClick={handleLabelPrint} />}
      </Modal>

      <DeleteModal visible={showDelete} handleDelete={handleDelete} handleCancel={() => setShowDelete(false)} />

      {/* new */}

      <div className={styles.buttons}>
        {hasBtnAccess("print", user?.btnPermissions) && (
          <div className={styles.saveBtn}>{hasPermission(permissonArr, "Create_Update") && <Button title="Print" onClick={() => setShowPrint(true)} />}</div>
        )}
        <div className={styles.saveBtn}>{hasPermission(permissonArr, "Create_Update") && <Button title="Save" onClick={handleSave} isBusy={loading} />}</div>
      </div>

      <Form>
        <InputRow col={5}>
          <Input name="email" title="Client Email" value={customerRecord?.email || ""} onChange={handleChange} />
          <Select name="city" title="City" value={customerRecord?.city || ""} onChange={handleChange} />
          <Select name="state" title="State" value={customerRecord?.state || ""} onChange={handleChange} />
          <Select name="country" title="Country" value={customerRecord?.country || ""} onChange={handleChange} />
          <FileSelectInput name="pan" title="PAN" value={{ val: customerRecord?.pan, file: customerRecord?.panFile }} onChange={handleChange} />
        </InputRow>
        <InputRow col={5}>
          <FileSelectInput name="gst" title="GST" value={{ val: customerRecord?.gst, file: customerRecord?.gstFile }} onChange={handleChange} />
          <Input name="paymentReminderWpNo" title="Payment Remidner Whatsapp No" type="number" value={customerRecord?.paymentReminderWpNo || ""} onChange={handleChange} />
          <Input name="paymentReminderMail" title="Payment Reminder Mail" value={customerRecord?.paymentReminderMail || ""} onChange={handleChange} />
          <Input name="reference" title="Reference" value={customerRecord?.reference || ""} onSearch={handleChange} onChange={handleChange} />
          <Input name="limit" title="Limit" value={customerRecord?.limit || ""} onChange={handleChange} />
        </InputRow>

        <InputRow col={5}>
          <Input name="remark" title="Remark" value={customerRecord?.remark || ""} onChange={handleChange} />
          <Input type="date" title="Birth Date" name="birthDate" value={getModifiedDate(customerRecord?.birthDate) || ""} onChange={handleChange} />
          <Input type="date" title="Anniversary" name="anniversary" value={getModifiedDate(customerRecord?.anniversary) || ""} onChange={handleChange} />
          <Input title="Client Tag" name="tag" value={customerRecord?.tag || ""} onChange={handleChange} />
          <Select name="clientType" title="client Type" value={customerRecord?.clientType || ""} onChange={handleChange} />
        </InputRow>
        <InputRow col={5}>
          <Input name="phoneNumber" title="Company Phone Number" value={customerRecord?.phoneNumber} onChange={handleChange} />
          {/* <Input name="companyEmail" title="Company Email" value={customerRecord?.companyEmail} onChange={handleChange} /> */}
          <Input name="website" title="Company Website" value={customerRecord?.website} onChange={handleChange} />
          <Input type="file" title="Visiting card" onChange={handleFileChange} />
        </InputRow>
      </Form>
      <VisitingCards data={visitingCards} setRecord={setRecord} record={record} />

      {/* Contacts */}
      <div style={{ display: "flex", width: "100%", flexDirection: "column" }}>
        <span style={{ paddingBlock: "10px", display: "flex", alignItems: "center", gap: "10px" }}>Contacts {hasAccess(0, permissonArr) && <Add onClick={() => setShowContactModal(true)} />}</span>

        {contact?.list?.length == 0 || contact?.length == 0 ? (
          <p style={{ fontSize: "13px", marginBottom: "2rem" }}>{`${editMode ? "No Contact Found, " : ""} Please Click Add New to add contacts.`}</p>
        ) : (
          <DataTable
            data={contact}
            showOptions={true}
            handleEdit={handleContactEdit}
            handleDelete={(record) => handleDeleteConfirmation(record, "contact")}
            itemsPerPage={5}
            onRefresh={getCustomerContacts}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        )}
      </div>

      {/* Address */}
      <div style={{ display: "flex", width: "73rem", flexDirection: "column" }}>
        <span style={{ paddingBlock: "10px", display: "flex", alignItems: "center", gap: "10px" }}>Addresses {hasAccess(0, permissonArr) && <Add onClick={() => setShowAddressModal(true)} />}</span>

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
      <PrintOtherLabel ref={printRef} contact={selectedContact} />
    </div>
  );
}

export default KYC;
