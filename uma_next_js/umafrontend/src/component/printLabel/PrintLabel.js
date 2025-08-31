import React, { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import { useReactToPrint } from "react-to-print";
import { useRef } from "react";
import { axios_ } from "@/axios";
import { BsPrinter } from "react-icons/bs";
import ClientLabel from "./ClientLabel";
import OwnerLabel from "./OwnerLabel";

function PrintLabel({ printCheck = [], setPrintModal, selectedIndex, pageSize = "5in 3.3in ", TriggerPrint, setNoPrintContent }, ref) {
  const [allAddresses, setAllAddresses] = useState([]);
  const [printAddress, setPrintAddress] = useState([]);
  const [ownerLabels, setOwneLabels] = useState([]);
  const labelRef = useRef(null); // Single reference for content to print
  const handleLabelPrint = useReactToPrint({
    content: () => labelRef.current,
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
              size: ${pageSize};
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

  useEffect(() => {
    address_ForOwner_To_Owner();
  }, [printCheck, selectedIndex]);

  //PRINTCEHK ARGS IS THE CHEKED USER ID
  useImperativeHandle(ref, () => ({
    printLabel: handleLabelPrint,
  }));

  useEffect(() => {
    getallAddresss();
  }, [printCheck]);

  useEffect(() => {
    printAddresses();
  }, [allAddresses, selectedIndex]);

  async function address_ForOwner_To_Owner() {
    try {
      const res = await axios_.post("client/getContact_Id", { selectedClients: printCheck });
      if (selectedIndex === 2) {
        let owners = res.data.data.filter((client) => {
          return client.designation == "Owner";
        });

        setOwneLabels(owners);
      }
      if (selectedIndex === 3) {
        let owners = res.data.data.filter((client) => {
          return client.designation != "Owner";
        });
        setOwneLabels(owners);
      }
    } catch (e) {
      console.log(e);
    }
  }

  async function getallAddresss() {
    try {
      const response = await axios_.post("client/getAllAddress", { selectedClients: printCheck });
      if (response.status) {
        setAllAddresses(response?.data?.data);
      }
    } catch (e) {
      console.log(e);
    }
  }

  //   Filter addresses based on selected clients
  function printAddresses() {
    let selectedAdd = [];
    for (let i = 0; i < printCheck.length; i++) {
      for (let j = 0; j < allAddresses.length; j++) {
        if (printCheck[i] === allAddresses[j]?.clientId?._id) {
          selectedAdd.push(allAddresses[j]);
          break;
          //if we want multiple address make changes here
        }
      }
    }

    setPrintAddress(selectedAdd);
  }

  //To  SELECT MORE THAN ONE ADDRESS OF CLIENTS
  function printAdd() {
    printCheck.reduce((acc, currVal) => {
      allAddresses.forEach((ele) => {});
    }, {});
  }
  function handlePrint() {
    if (!printCheck?.length > 0) {
      setNoPrintContent(true);
      return;
    }
    setPrintModal(true);
  }

  return (
    <div>
      {/* Print Button */}

      <div onClick={() => handlePrint()} style={{ cursor: "pointer", fontSize: "13px", color: "var(--gold)", display: "flex", alignItems: "center", gap: "0.2rem" }}>
        <span style={{ cursor: "pointer", fontSize: "13px", color: "var(--gold)" }}>Print label</span>
        <BsPrinter size={20} />
      </div>
      <div ref={labelRef}>
        {selectedIndex === 1 ? <ClientLabel printAddress={printAddress} selectedIndex={selectedIndex} /> : <ClientLabel printAddress={ownerLabels} selectedIndex={selectedIndex} />}
        {/* <ClientLabel printAddress={selectedIndex === 1 ? printAddress : ownerLabels} selectedIndex={selectedIndex} /> */}
      </div>
    </div>
  );
}

export default forwardRef(PrintLabel);
