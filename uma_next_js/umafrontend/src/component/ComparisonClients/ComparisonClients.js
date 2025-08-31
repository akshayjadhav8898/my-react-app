import React, { useEffect, useState } from "react";
import Select from "../Select/Select";
import InputRow from "../InputRow/InputRow";
const opt = [];

function ComparisonClients() {
  const [selectedShape, setSelectedShape] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
  }
  return (
    <div>
      <InputRow col={1}>
        <Select title="Selecte Shape" options={[]} onChange={handleChange} value={selectedShape} />
      </InputRow>
    </div>
  );
}

export default ComparisonClients;
