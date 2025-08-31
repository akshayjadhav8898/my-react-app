import React, { useEffect, useRef, useState } from "react";
import { BsEyeSlash } from "react-icons/bs";
import styles from "./style.module.css";
import { axios_ } from "@/axios";

function Select({
  value = "",
  required = false,
  name = "",
  disabled = false,
  options = [],
  selectName = "",
  title = "Enter Title",
  onChange = () => {},
  showTitle = true,
  permission = [1, 1, 1, 1],
  style,
  api = "",
  showModal = false,
  filter = "",
}) {
  const [val, setVal] = useState("");
  const [option, setOptions] = useState([]);
  const [filteredOptions, setFilteredOptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState();
  const [refIndex, setRefIndex] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);

  const ref = useRef();

  useEffect(() => {
    getData();
  }, []);

  useEffect(() => {
    getData();
  }, [name, showModal]);

  useEffect(() => {
    setSearchTerm(value);
  }, [value]);

  useEffect(() => {
    getDropDownByApi();
  }, [api, filter]);

  useEffect(() => {
    if (searchTerm === "") {
      setFilteredOptions(option);
    } else {
      setFilteredOptions(option.filter((opt) => opt?.text?.toString()?.toLowerCase()?.includes(searchTerm?.toLowerCase())));
    }
  }, [searchTerm, option]);

  useEffect(() => {
    if (selectName) {
      setOptions(options);
      setFilteredOptions(options);
    }
  }, [options]);

  //  IF API IS NOT PRESENT
  async function getData() {
    try {
      if (api == "") {
        let opt;
        if (!name || name == "") return;
        let res = await axios_.post("common/GET", { use: "DropDownsValues", query: { name } });
        if (res.status == 200) {
          opt = res.data.data.map((item) => {
            return { value: item.value, text: item.value, data: item };
          });
        }

        setOptions(opt);
        setFilteredOptions(opt);
        setLoading(false);
      }
    } catch (e) {
      console.log(e);
    }
  }

  async function getDropDownByApi() {
    try {
      if (api) {
        let res = await axios_.post(api, { filter });
        if (res.status === 200) {
          let data = res.data.data.map((item) => {
            return { value: item.name, text: item.displayName, data: item };
          });
          setOptions(data);
          setFilteredOptions(data);
        }
      }
    } catch (e) {}
  }
  useEffect(() => {
    ref.current && ref.current.scrollIntoView({ behavior: "instant", block: "nearest" });
  }, [ref.current]);

  function handleChange(opt) {
    if (!opt) return;
    onChange({ target: { name, value: opt?.value, data: opt } });
    setVal(opt.value);
    setSearchTerm(option.filter((o) => o.value === opt.value)[0]?.text);
    setShowDropdown(false);
  }

  function handleSearch(e) {
    setRefIndex(0);
    setSearchTerm(e.target.value);
    setShowDropdown(true);
  }

  return (
    <div className={styles.inputContainer} style={{ fontSize: "10px", position: "relative" }} onMouseLeave={() => setShowDropdown(false)}>
      {showTitle && (
        <span className={styles.title}>
          {title} {required && <span style={{ color: "red" }}>*</span>}
        </span>
      )}
      {permission[1] === 1 ? (
        <>
          <input
            onKeyDownCapture={(e) => {
              if (e.key === "ArrowDown") {
                setShowDropdown(true);
                setFilteredOptions((prev) => {
                  return prev.length != option.length ? option : prev;
                });
                setRefIndex((prev) => {
                  if (prev < filteredOptions.length - 1) {
                    return prev + 1;
                  } else {
                    return prev;
                  }
                });
              } else if (e.key === "ArrowUp") {
                setRefIndex((prev) => {
                  if (prev > 0) {
                    return prev - 1;
                  } else {
                    return prev;
                  }
                });
              } else if (e.key === "Enter") {
                handleChange(filteredOptions[refIndex]);
              } else if (e.key === "Tab") {
                setShowDropdown(false);
              }
            }}
            type="text"
            placeholder={`Search`}
            value={searchTerm || ""}
            onChange={handleSearch}
            onClick={() => {
              setFilteredOptions(option);
              setShowDropdown(true);
            }}
            disabled={disabled}
            style={{ marginBottom: "5px", fontSize: "12px", width: "85%", marginLeft: "6px", ...style }}
          />

          {/* DROPDOWN  */}
          {showDropdown && (
            <div className={`${styles.hidden} ${styles.ddn}`} name={name} value={val}>
              {filteredOptions.length > 0 ? (
                filteredOptions.map((option, index) => {
                  return (
                    <span
                      ref={index == refIndex ? ref : null}
                      onClick={(e) => {
                        e.preventDefault();
                        handleChange(option);
                      }}
                      className={`${styles.ddnListOption} ${index === refIndex ? styles.active : ""}`}
                      style={{ cursor: "pointer", fontSize: "10px", outline: "none", width: "85%" }}
                      key={`${option.value}-${index}`}
                    >
                      {option.text}
                    </span>
                  );
                })
              ) : (
                <span style={{ padding: "5px" }}>No Option</span>
              )}
            </div>
          )}
        </>
      ) : permission[1] === 0 && permission[0] === 1 ? (
        <span className={styles.hidden}>{option.length > 0 ? option.find((o) => o.value === value)?.text || "--" : "NA"}</span>
      ) : (
        <span className={styles.hidden}>
          <BsEyeSlash />
        </span>
      )}
    </div>
  );
}

export default Select;
