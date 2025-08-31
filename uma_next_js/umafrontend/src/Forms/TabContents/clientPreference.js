import { useEffect, useState, useContext } from "react";
import InputRow from "@/component/InputRow/InputRow";
import Button from "@/component/Button/Button";
import styles from "./../style.module.css";

import ImageContainer from "@/component/ImageContainer/ImageContainer";
import { axios_ } from "@/axios";
import Add from "@/component/AddItem/Add";
import { IoClose } from "react-icons/io5";
import { BsPrinter, BsSave } from "react-icons/bs";
import { MdMail } from "react-icons/md";
import { hasAccess, hasPermission, uploadFile } from "@/util";
import { Context } from "@/store/store";
import { SiVelog } from "react-icons/si";
import DeleteModal from "@/component/DeleteModal/DeleteModal";

let returnPolicyTemplate = {
  category: "",
  budgetRange: "",
  ref_Image: "",
};

let seriesTemplate = {
  SeriesNo: "",
  Description: "",
};

function Client({ record }) {
  const [document, setDocument] = useState(null);
  const [image, setImage] = useState([]);

  const [returnPolicy, setReturnPolicy] = useState([{ ...returnPolicyTemplate }]);
  const [addseries, setAddSeries] = useState([{ ...seriesTemplate }]);
  const [mostSelectedSeries, setMostSelectedSeries] = useState(null);
  const { showMessage, message, success, user, permissonArr } = useContext(Context);
  const [showDelete, setShowDelete] = useState(false);
  const [imageIndex, setImagIndex] = useState();
  const userId = user?._id;

  const [checkedItems, setCheckedItems] = useState({
    stock: false,
    sample: false,
    design: false,
  });

  useEffect(() => {
    getData();
    // preferenceData();
  }, []);

  useEffect(() => {
    getPreferences();
  }, [record]);

  useEffect(() => {
    setImage((prev = []) => {
      if (document?.File) return [...prev, document?.File];
    });
  }, [document?.File]);
  async function getData() {
    let res = await axios_.post("client/getMostSelectedSeries");
    if (res?.status === 200) {
      setMostSelectedSeries(res?.data?.data);
    }
  }
  // function preferenceData() {}

  async function getPreferences() {
    const clientId = record?._id;
    let response = await axios_.post("client/getPreferences", { clientId });
    if (response?.status === 200 && response.data.data.length > 0) {
      let data = response.data.data; //array
      setReturnPolicy(data[0].categoryTable);
      setAddSeries(data[0].mostSelected);
      setImage(data[0].photos);
      //[stock]
      let check = {
        stock: false,
        sample: false,
        design: false,
      };
      data[0].type.forEach((ele, ind) => {
        check[ele] = true;
      });
      setCheckedItems(check);
      // setCheckedItems((prev) => {
      //   console.log("Previous checked item on first render", prev);
      //   let obj = { ...prev };
      //   data[0].type.map((ele, ind) => (obj[ele] = true));
      //   return obj;
      // });
    } else {
      setReturnPolicy([{ ...returnPolicyTemplate }]);
      setAddSeries([{ ...seriesTemplate }]);
      setImage([]);
      setCheckedItems({
        stock: false,
        sample: false,
        design: false,
      });
    }
  }

  // *************

  async function handleSavePreference() {
    try {
      const clientId = record._id;
      let res = await axios_.post("/client/creatPreference", {
        image,
        checkedItems,
        returnPolicy,
        addseries,
        clientId,
        userId,
        recordId: record?._id,
      });
      showMessage("Preference saved ", true);
    } catch (e) {
      console.log(e);

      showMessage("Error in saveing Preference, Please try again", false);
    }
  }
  // ****
  async function handleChangeReturnPolicy(e, name, value, index) {
    if (name == "ref_Image") {
      const fileName = await uploadFile(e.target.files[0]);
      setReturnPolicy((prev) => {
        let obj = [...prev];
        obj[index][name] = fileName;
        return obj;
      });
      // obj[index][name] = fileName;
    } else {
      setReturnPolicy((prev) => {
        let obj = [...prev];
        obj[index][name] = value;
        return obj;
      });
    }
  }
  function addNewReturnPolicy() {
    setReturnPolicy((prev) => {
      return [...prev, { ...returnPolicyTemplate }];
    });
  }

  function addNewSeries() {
    setAddSeries((prev) => {
      let obj = [...prev];
      return [...prev, { ...seriesTemplate }];
    });
  }
  function handleDelete(index) {
    setReturnPolicy((prev) => {
      return prev.filter((_, i) => i != index);
    });
  }

  function handleSeriesDelete(index) {
    setAddSeries((prev) => {
      return prev.filter((_, ind) => ind != index);
    });
  }

  function handleChangeSeries(name, value, index) {
    setMostSelectedSeries((prev) => {
      let obj = [...prev];
      obj[index][name] = value;
      return obj;
    });
  }

  function handleChange(e) {
    const { id, checked } = e.target;
    setCheckedItems((prev) => ({
      ...prev,
      [id]: checked,
    }));
  }

  function handleSelectChange(e, index) {
    const { id, value } = e.target;
    setAddSeries((prev) => {
      let obj = [...prev];
      obj[index][id] = value;
      if (id === "SeriesNo") {
        let matchedDescription = mostSelectedSeries.find((series, ind) => {
          return series.SeriesNo === value;
        });

        obj[index].Description = matchedDescription.Description;
      } else {
        let matchedSeries = mostSelectedSeries.find((series, ind) => series.Description === value);
        obj[index].SeriesNo = matchedSeries.SeriesNo;
      }
      return obj;
    });
  }
  async function imageChange(e) {
    if (e.target.files[0]) {
      let fileName = await uploadFile(e.target.files[0]);
      setDocument((prev) => {
        let obj = { ...prev };
        obj.documentName = e.target.files[0].name;
        obj.File = fileName;
        return obj;
      });
    }
  }

  // Upload image

  async function handleDeleteImage(ind) {
    setShowDelete(true);
    setImagIndex(ind);
  }

  async function deleteRecord() {
    const clientId = record?._id;
    const res = await axios_.post("client/deletePhoto", { image, imageIndex, clientId });
    if (res.data.success == true) {
      setImage((prev) => prev.filter((_, index) => index != imageIndex));
      setShowDelete(false);
      showMessage("Image deleted", true);
    } else {
      showMessage("Failed to delete, Try again", false);
      setShowDelete(false);
    }
  }

  return (
    <div style={{ width: "100vw", height: "80vh" }}>
      <DeleteModal handleCancel={setShowDelete} handleDelete={deleteRecord} visible={showDelete} />
      <div
        style={{
          alignItems: "center",
          paddingBlock: "10px",
          margin: "0px",
          display: "flex",
          justifyContent: "flex-end",
          width: "72%",
          gap: "5px",
          marginTop: "0.7rem",
          color: "var(--gold)",
        }}
      >
        {hasPermission(permissonArr, "Create_Update") && (
          <div onClick={() => handleSavePreference()} style={{ cursor: "pointer", display: "flex" }}>
            <BsSave title="Save" size={16} />
            <p>Save</p>
          </div>
        )}
        {/* <BsPrinter title="Print" size={20} style={{ cursor: "pointer", color: "var(--gold)" }} onClick={() => {}} /> */}
        {/* <MdMail title="Mail" size={20} style={{ cursor: "pointer", color: "var(--gold)" }} /> */}
      </div>
      {/* CheckBox */}
      <div>
        <form style={{ display: "flex", gap: "1rem", color: "var(--gold)" }}>
          <div>
            <input type="checkbox" id="stock" checked={checkedItems.stock} onChange={handleChange} />
            <label htmlFor="stock">Stock</label>
          </div>
          <div>
            <input type="checkbox" id="sample" checked={checkedItems.sample} onChange={handleChange} />
            <label htmlFor="sample">Sample</label>
          </div>
          <div>
            <input type="checkbox" id="design" checked={checkedItems.design} onChange={handleChange} />
            <label htmlFor="design">Design</label>
          </div>
        </form>
      </div>

      <div>
        <InputRow>
          <span style={{ marginTop: "3px" }}>
            <input type="file" multiple onChange={imageChange} />
          </span>
        </InputRow>

        <div>{image && <ImageContainer image={image} handleDeleteImage={handleDeleteImage} />}</div>
      </div>

      {/* Category Table */}

      <div>
        <div className={styles.mouTable} style={{ maxHeight: "32rem" }}>
          <div className={styles.mouTable} style={{ paddingBottom: "2rem" }}>
            <table style={{ fontSize: "10px", width: "77%" }}>
              <tr>
                <th colSpan={8}>
                  <span
                    style={{
                      display: "flex",

                      justifyContent: "flex-end",
                      width: "auto",
                      paddingInline: "6rem",
                    }}
                  >
                    <span>{hasPermission(permissonArr, "Create_Update") && <Add onClick={addNewReturnPolicy} />}</span>
                  </span>
                </th>
              </tr>
              <tr>
                {hasAccess(3, permissonArr) && returnPolicy?.length > 0 && <th>Delete</th>}
                <th>Category</th>
                <th>Budget Range</th>
                <th>Ref Image</th>
              </tr>

              {returnPolicy?.map((policy, index) => {
                return (
                  <tr key={"payment_Term" + index}>
                    {hasAccess(3, permissonArr) && (
                      <td
                        style={{ cursor: "pointer" }}
                        onClick={() => {
                          handleDelete(index);
                        }}
                      >
                        <IoClose size={20} color="#ff0000d2" />
                      </td>
                    )}

                    <td>
                      <input type="text" name="category" placeholder="" value={policy.category} onChange={(e) => handleChangeReturnPolicy(e, e.target.name, e.target.value, index)} />
                    </td>
                    <td>
                      <input type="text" name="budgetRange" placeholder="" value={policy.budgetRange} onChange={(e) => handleChangeReturnPolicy(e, e.target.name, e.target.value, index)} />
                    </td>
                    <td>
                      <input type="file" name="ref_Image" onChange={(e) => handleChangeReturnPolicy(e, e.target.name, e.target.value, index)} />
                    </td>
                  </tr>
                );
              })}
            </table>
          </div>
          {/* //////////////////// */}
          {/* Series Table */}
          <div className={styles.mouTable} style={{ paddingBottom: "2rem" }}>
            <table style={{ fontSize: "10px", width: "77%" }}>
              <tr>
                <th colSpan={8}>
                  {hasPermission(permissonArr, "Create_Update") && (
                    <span
                      style={{
                        display: "flex",

                        justifyContent: "flex-end",
                        width: "auto",
                        paddingInline: "6rem",
                      }}
                    >
                      <span>
                        <Add onClick={addNewSeries} />
                      </span>
                    </span>
                  )}
                </th>
              </tr>
              <tr>
                {hasAccess(3, permissonArr) && <th>Delete</th>}
                <th>Series No</th>
                <th>Description</th>
              </tr>
              {addseries.map((addseries, index) => {
                return (
                  <tr key={index}>
                    {hasAccess(3, permissonArr) && (
                      <td
                        style={{ cursor: "pointer" }}
                        onClick={() => {
                          handleSeriesDelete(index);
                        }}
                      >
                        <IoClose size={20} color="#ff0000d2" />
                      </td>
                    )}
                    <td>
                      <select
                        style={{
                          padding: "10px",
                          width: "auto",
                          outline: "none",
                          border: "none",
                        }}
                        value={addseries.SeriesNo}
                        onChange={(e) => handleSelectChange(e, index)}
                        id="SeriesNo"
                      >
                        <option value="">Select an option</option>
                        {mostSelectedSeries?.map((series, ind) => {
                          return (
                            <option key={ind} value={series.SeriesNo}>
                              {series.SeriesNo}
                            </option>
                          );
                        })}
                      </select>
                    </td>

                    <td>
                      <select
                        style={{
                          padding: "10px",
                          width: "auto",
                          outline: "none",
                          border: "none",
                        }}
                        value={addseries?.Description}
                        onChange={(e) => handleSelectChange(e, index)}
                        id="Description"
                      >
                        <option value="">Select an option</option>
                        {mostSelectedSeries?.map((series, ind) => {
                          return (
                            <option key={ind} value={series.Description}>
                              {series.Description}
                            </option>
                          );
                        })}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Client;
