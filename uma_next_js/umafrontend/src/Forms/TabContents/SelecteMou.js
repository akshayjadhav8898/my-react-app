import SelecteOption from "@/component/SelecteOption/SelecteOption";
import { Context } from "@/store/store";
import React, { useContext, useEffect } from "react";
import Mou from "./mou";
import NewMou from "./NewMou";

function SelecteMou({ record }) {
  const { setSelectedMou, selectedMou } = useContext(Context);
  function handleSelecteMou(selectedTitle, index) {
    setSelectedMou({ title: selectedTitle, index });
  }

  useEffect(() => {
    setSelectedMou(null);
  }, [record]);
  return (
    <div>
      {!selectedMou && <SelecteOption options={["Mou", "JobWork Mou", "Both"]} onClick={handleSelecteMou} />}
      {selectedMou?.index === 0 && <Mou record={record} />}
      {selectedMou?.index === 1 && <NewMou record={record} />}
      {selectedMou?.index === 2 && <Mou record={record} />}
    </div>
  );
}

export default SelecteMou;
