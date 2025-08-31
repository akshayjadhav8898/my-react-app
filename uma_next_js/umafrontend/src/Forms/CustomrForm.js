import Tabs from "@/component/tabs/tabs";
import Tab from "@/component/tab/tab";

import Info from "./TabContents/Info";
import Mou from "./TabContents/mou";
import Visits from "./TabContents/visits";
import ClientDocumentLibrary from "./TabContents/clientDocumentLibrary";
import Client from "./TabContents/clientPreference";
import ClientScoring from "./TabContents/ClientScoring";
import NewMou from "./TabContents/NewMou";
import Order_QuatationInst from "./TabContents/Order_QuatationInst";
import DispatchInstruction from "./TabContents/DispatchInstruction";
import MftInstruction from "./TabContents/MftInstruction";
import { useContext, useEffect, useState } from "react";
import { axios_ } from "@/axios";
import { Context } from "@/store/store";
import KYC from "./TabContents/KYC";

function CustomrForm({ permissonArr, setRecord, setShowModal, fetchData, record, style, handleSave = () => {}, showTabs = [] }) {
  const [tabAccess, setTabAccess] = useState([0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
  const { user, selectedMou, clientTabPermissions } = useContext(Context);
  const [selected, setSelected] = useState(true);

  // const mouToshow = selectedMou?.index === 2 && (
  //   <Tab title={"Jobwork MOU"}>
  //     <NewMou record={record} />
  //   </Tab>
  // );
  const mouToshow = selected && (
    <Tab title={"Jobwork MOU"}>
      <NewMou record={record} />
    </Tab>
  );

  function isVisible(field = "", tabName) {
    if (tabName) {
      let hasAccessFromAdmin = field;
      if (hasAccessFromAdmin) {
        return clientTabPermissions?.View[3];
      }
      return false;
    }

    return field;
  }

  const tabs = [
    <Tab title={"Basic Info"}>
      <Info record={record} setRecord={setRecord} setShowModal={setShowModal} fetchData={fetchData} />
    </Tab>,
    <Tab title={"KYC"}>
      <KYC record={record} setRecord={setRecord} />
    </Tab>,
    isVisible(record?.showMou) ? (
      <Tab title="Mou">
        <Mou record={record} />
      </Tab>
    ) : null,
    isVisible(record?.showJobWorkMou, "jobWork") ? (
      <Tab title={"Jobwork MOU"}>
        <NewMou record={record} />
      </Tab>
    ) : null,
    <Tab title={"visits"}>
      <Visits record={record} />
    </Tab>,
    <Tab title={"Order Instructions"}>
      <Order_QuatationInst record={record} />
    </Tab>,
    <Tab title={"Quotation Instruction"}>
      <MftInstruction record={record} />
    </Tab>,
    <Tab title={"Dispatch Instructions"}>
      <DispatchInstruction record={record} />
    </Tab>,
    <Tab title={"Client Preference"}>
      <Client record={record} />
    </Tab>,
    <Tab title={"Client Documents"}>
      <ClientDocumentLibrary record={record} />
    </Tab>,
    <Tab title={"Client Scoring"}>
      <ClientScoring record={record} />
    </Tab>,
  ];

  let currUserId = user?._id;
  useEffect(() => {
    getPermission();
  }, []);

  async function getPermission() {
    try {
      const res = await axios_.post("admin/getTabPermission");
      if (res.status === 200) {
        const access = res?.data?.data?.filter((ele) => ele?.userId === currUserId);
        if (access?.length > 0) {
          setTabAccess(access?.[0]?.list?.[0]?.View);
        } else {
          setTabAccess([1, 1, 1, 1, 1, 1, 1, 1, 1, 1]);
        }
      }
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <>
      <Tabs style={{ ...style }} showTabs={showTabs}>
        {tabs.filter((_, index) => _ !== null && tabAccess[index] === 1)}
      </Tabs>
    </>
  );
}

export default CustomrForm;
