import { useEffect, useRef, useState } from "react";
import { RiDeleteBin2Line, RiFileLine } from "react-icons/ri";
import styles from "./style.module.css";
import { axios_ } from "@/axios";
import Link from "next/link";
import { IoAttach } from "react-icons/io5";

function FileSelectInput({ value = { val: "", file: "" }, required = false, name = "", type = "text", title = "Enter Title", onChange, showTitle = true, permission = [1, 1], style }) {
  const [data, setData] = useState();
  const [fileName, setFileName] = useState();
  const [uploading, setUploading] = useState(false);

  const fileRef = useRef();

  useEffect(() => {
    setData(value);
    setFileName(value?.file || "");
  }, [JSON.stringify(value)]);

  function handleChange(e) {
    if (data?.file) {
      onChange({ target: { name, value: e.target.value, file: data.file, type: "fileInput" } });
    } else {
      onChange({ target: { name, value: e.target.value, type: "fileInput" } });
    }
    setData((prev) => {
      let data = { ...prev };
      data.val = e.target.value;
      return data;
    });
  }

  function handleDelete() {}

  async function handleUpload(e) {
    try {
      setUploading(true);
      let formData = new FormData();
      formData.append("file", e.target.files[0]);
      let res = await axios_.post("common/upload", formData);
      setFileName(res.data.data.filename);
      onChange({ target: { name, value: data?.val || "", file: res.data?.data?.filename || "", type: "fileInput" } });
      setData((prev) => {
        return { ...prev, file: res.data.data.filename };
      });
      setUploading(false);
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <div className={styles.inputContainer} style={{ fontSize: "12px" }}>
      <input style={{ position: "absolute", height: 0, width: 0, visibility: "hidden" }} type="file" onChange={handleUpload} ref={fileRef} />
      {showTitle && (
        <span style={{ display: "flex", position: "relative" }}>
          {title} {required && <span style={{ color: "red" }}> *</span>}
          <span style={{ display: "flex", gap: "5px", position: "absolute", right: "15px" }}>
            {fileName && (
              // <Link href={`http://localhost:3035/files/${fileName}`} target="_blank" tabIndex={-1}>
              //   <RiFileLine size={12} color="red" style={{ cursor: "pointer" }} />
              // </Link>
              <Link href={`https://umaapi.theofficeapps.com//files/${fileName}`} target="_blank" tabIndex={-1}>
                <RiFileLine size={12} color="red" style={{ cursor: "pointer" }} />
              </Link>
            )}
            {fileName != "" ? (
              <RiDeleteBin2Line
                tabIndex={-1}
                size={14}
                style={{ cursor: "pointer" }}
                onClick={() => {
                  setFileName("");
                }}
              />
            ) : uploading ? (
              <span className="loader"></span>
            ) : (
              <IoAttach
                tabIndex={-1}
                size={15}
                color="green"
                style={{ cursor: "pointer" }}
                onClick={() => {
                  fileRef.current.click();
                }}
              />
            )}
          </span>
        </span>
      )}
      <input type={type} placeholder={title} name={name} onChange={handleChange} value={data?.val || ""} />
    </div>
  );
}

export default FileSelectInput;
