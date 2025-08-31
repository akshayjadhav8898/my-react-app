import React, { useEffect, useState } from "react";
import { BiSearch, BiUpload } from "react-icons/bi";
import { BsEyeSlash } from "react-icons/bs";
import styles from "./style.module.css";

import { RiDeleteBin2Line, RiFileLine } from "react-icons/ri";
import { SiAdobeacrobatreader } from "react-icons/si";

function SearchInput({ value = "", name = "", type = "text", title = "Enter Title", onSearch = () => {}, onChange = () => {}, showTitle = true, permission = [1, 1], style }) {
  const [val, setVal] = useState();

  useEffect(() => {
    setVal(value);
  }, [value]);

  function handleSearch() {
    onSearch();
  }
  function handleChange(e) {
    setVal(e.target.value);
    onChange(e);
  }
  return (
    <div className={styles.inputContainer} style={{ fontSize: "12px" }}>
      <span style={{ display: "flex", alignItems: "center", position: "relative" }}>
        {title}
        <span style={{ display: "flex", gap: "5px", position: "absolute", right: "15px", top: "160%" }}>
          <BiSearch size={18} color="var(--gold)" style={{ cursor: "pointer" }} onClick={handleSearch} />
        </span>
      </span>

      {permission[1] == 1 ? (
        <input type={type} placeholder={title} name={name} onChange={handleChange} value={val} />
      ) : permission[1] == 0 && permission[0] == 1 ? (
        <span className={styles.hidden}>{data?.val}</span>
      ) : (
        <span className={styles.hidden}>
          <BsEyeSlash />
        </span>
      )}
    </div>
  );
}

export default SearchInput;
