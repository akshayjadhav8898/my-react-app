import Tabs from "@/component/tabs/tabs";
import Tab from "@/component/tab/tab";
import VendorInfo from "./TabContents/VendorInfo";
import VisitingCard from "./TabContents/VisitingCard";
import VisitingDoc from "./TabContents/VisitingDoc";
import VendorKyc from "./TabContents/VendorKyc";
import VendorMou from "./TabContents/VendorMou";
import PurchaseOrder from "./TabContents/PurchaseOrder";
import VendorPO from "@/component/VendorPO/VendorPO";

function VendorForm({ record, vendorPermissions, setShowModal, style, handleSave = () => {}, showTabs = [] }) {
  return (
    <>
      <Tabs style={{ ...style }} showTabs={showTabs}>
        <Tab title={"Vendor Info"}>
          <VendorInfo record={record} setShowModal={setShowModal} />
        </Tab>
        <Tab title={"KYC"}>
          <VendorKyc record={record} setShowModal={setShowModal} />
        </Tab>
        <Tab title="Vendor Mou">
          <VendorMou record={record} />
        </Tab>
        <Tab title="Vendor PO">
          <VendorPO record={record} />
        </Tab>
        <Tab title={"Vendor Document"}>
          <VisitingCard record={record} vendorPermissions={vendorPermissions} />
        </Tab>
        <Tab title="Purchas Order">
          <PurchaseOrder record={record} vendorPermissions={vendorPermissions} />
        </Tab>
        <Tab title={"Visiting Card"}>
          <VisitingDoc record={record} vendorPermissions={vendorPermissions} />
        </Tab>
      </Tabs>
    </>
  );
}

export default VendorForm;
