import React, { useState, useEffect, useContext } from "react";
import Input from "@/component/Input/Input";
import InputRow from "@/component/InputRow/InputRow";
import Button from "@/component/Button/Button";
import { axios_ } from "@/axios";
import { Context } from "@/store/store";
import { hasPermission } from "@/util";

export default function ClientScoring({ record }) {
  const [clientScore, setClientScore] = useState({});
  const [error, setError] = useState({});

  const { showMessage, permissonArr } = useContext(Context);

  //
  useEffect(() => {
    getClientScore();
  }, [record]);

  async function getClientScore() {
    try {
      const response = await axios_.post("client/getClientScore", { id: record?._id });
      setClientScore(response.data.data[0]);
    } catch (e) {
      console.log(e);
    }
  }
  function validateInput(inpuName, inputValue) {
    if (inpuName == "returns" || inpuName == "bandWidth") {
      if (inputValue === "") {
        setError((prev) => {
          let obj = { ...prev };
          obj[inpuName] = "Please enter valid value";
          return false;
        });
      }

      const numValue = Number(inputValue);
      if (numValue <= 0 && numValue >= -10) {
        setError((prev) => {
          let obj = { ...prev };
          obj[inpuName] = "Input value should be lies between 0 toi -10 only";
          return false;
        });
      }
      return true;
    }
    return true;
  }
  function handleChange(e) {
    const validInput = ["margin", "volume", "payments", "potential", "reputation"];
    const { name, value } = e.target;

    // Allow empty input (so users can backspace)
    if (value === "") {
      setClientScore((prev) => ({
        ...prev,
        [name]: value, // Allow empty values
      }));
      return;
    }

    const numericValue = parseFloat(value);

    // Validation for "returns" and "bandWidth" (must be between 0 and -10)
    if (name === "returns" || name === "bandWidth") {
      if (isNaN(numericValue) || numericValue < -10 || numericValue > 0) {
        showMessage("Value should be between 0 to -10", false);
        return;
      }
    }

    // Validation for other fields (must be between 0 and 10)
    if (validInput.includes(name)) {
      if (isNaN(numericValue) || numericValue < 0 || numericValue > 10) {
        showMessage("Value should be between 0 to 10", false);
        return;
      }
    }

    // Validate input before updating state
    let valid = validateInput(name, value);
    if (valid) {
      setClientScore((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  }

  async function handleSave() {
    if (clientScore._id) {
      const res = await axios_.post("client/updateClientScore", { clientScore });
      if (res.status === 200) {
        showMessage("Client score updated", true);
      }
      return;
    }
    if (!clientScore?.margin || !clientScore?.volume) {
      showMessage("Please fill required fields", false);
      return;
    }
    if (!record) {
      showMessage("Unable to save client score", false);
    }
    const clientScores = { ...clientScore, clientId: record?._id };
    try {
      const response = await axios_.post("client/createClientScore", { clientScores });
      if (response.status === 200) {
        showMessage("Client score saved successfully", true);
      }
    } catch (e) {
      console.log("Error while submitting client Score", e);
    }
  }
  return (
    <div style={{ marginTop: "2rem" }}>
      <InputRow col={6}>
        {/* <Input name="clientName" title="Client Name" value={customerRecord?.clientName} onChange={handleChange} /> */}
        <Input name="margin" min="0" max="10" type="number" title="Margin (0 to 10)" value={clientScore?.margin} onChange={handleChange} />
        <Input name="volume" type="number" title="Volume (0 to 10)" value={clientScore?.volume} onChange={handleChange} />
        <Input name="returns" type="number" title="Returns (0 to -10)" value={clientScore?.returns} onChange={handleChange} min="0" max="-10" />
        <Input name="bandWidth" type="number" title="Bandwidth (0 to -10)" value={clientScore?.bandWidth} onChange={handleChange} />
        <Input name="payments" type="number" title="Payments (0 to 10)" value={clientScore?.payments} onChange={handleChange} />
        <Input name="potential" type="number" title="Potential (0 to 10)" value={clientScore?.potential} onChange={handleChange} />
        <Input name="reputation" type="number" title="Reputation (0 to 10)" value={clientScore?.reputation} onChange={handleChange} />
      </InputRow>
      <div style={{ display: "flex", justifyContent: "flex-end", margin: "2rem" }}>
        <InputRow>{hasPermission(permissonArr, "Create_Update") && <Button title={"Save"} onClick={handleSave} />}</InputRow>
      </div>
    </div>
  );
}
