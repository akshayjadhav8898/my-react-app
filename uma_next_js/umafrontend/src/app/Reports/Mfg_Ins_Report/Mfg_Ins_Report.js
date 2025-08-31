import React, { forwardRef, useCallback, useContext } from "react";
import "./handleLabelPrint.css";
import { Context } from "@/store/store";
import { camelCaseToEnglish } from "@/util";
import Image from "next/image";
import ClientDocumentLibrary from "@/Forms/TabContents/clientDocumentLibrary";
function Mfg_Ins_Report({ data = {}, document, record, title = "" }, ref) {
  delete data?._id;
  delete data?.__v;
  const { formatDateTime } = useContext(Context);
  // const url = "http://localhost:3035/files/" + encodeURIComponent(data?.documentFile);
  const url = "https://umaapi.theofficeapps.com/files/" + encodeURIComponent(data.documentFile);
  return (
    <div className="mfg_container" ref={ref}>
      <div className="mfg_header">
        <div style={{ textAlign: "center", marginBottom: "1rem" }}>
          <img src="https://www.umaornaments.com/images/logo.png" />
        </div>
        <div className="mfg_Cli_Name">
          <p>Client Name: {record?.companyName}</p>
          <p>Date:{formatDateTime(Date.now())}</p>
        </div>
      </div>
      <div>
        <h3 className="head">{title}</h3>
      </div>
      <div className="mfg_MainContent">
        {Object.entries(data).map(([key, value]) => {
          if (key == "documentFile") {
            return;
          }
          return (
            <p className="instructions">
              <b className="title">{camelCaseToEnglish(key)} : </b>
              <span> {value}</span>
            </p>
          );
        })}
      </div>
      {/* <div className="imgs">
        <p>Attachment : </p>
        <Image
          onClick={() => handleClick(ind)}
          src={`${url}`} // Encode the file name
          height={500}
          width={500}
          alt="Image"
          style={{
            maxWidth: "100%",
            maxHeight: "100%",
            width: "98%",

            paddingRight: "5px",
            objectFit: "cover",
            marginBottom: "12px",
            cursor: "pointer",
          }}
        />
      </div> */}
    </div>
  );
}

export default forwardRef(Mfg_Ins_Report);
