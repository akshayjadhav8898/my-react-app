import styles from "./../style.module.css";
import { IoClose } from "react-icons/io5";
import { AiFillDelete } from "react-icons/ai";
import { BiPencil } from "react-icons/bi";
import { dateFormat } from "@/util";
import DiamondTable from "@/component/DiamondTable/DiamondTable";

let shippingChargeOptions = [
  { value: "BY PARTY", text: "BY PARTY" },
  { value: "BY CLIENT", text: "BY CLIENT" },
  { value: "BY UMA ORNAMENTS", text: "BY UMA ORNAMENTS" },
];

function MOUPrintPdf({ record, returnPolicy, mou, allColumns, colourStone, labourCharges, otherCharges, instructions, notes, colourStoneRate }) {
  return (
    <div style={{ display: "flex", flexDirection: "column" }} className={styles.print_section}>
      <div className={styles.printBtn}>
        <div>
          {/* <p>Date: {dateFormat(mou?.createdAt)}</p> */}
          <p>Date: {dateFormat(mou?.updatedAt) || dateFormat(mou?.createdAt)}</p>
        </div>
      </div>

      <div className={styles.img} style={{ textAlign: "center", marginBottom: "1rem" }}>
        <img src="https://www.umaornaments.com/images/logo.png" />
        <p>Company Name : {record?.companyName}</p>
        <p>Date: {dateFormat(mou?.updatedAt) || dateFormat(mou?.createdAt)}</p>
      </div>

      <div className={styles.mouTable} style={{ maxHeight: "40rem" }}>
        <p style={{ margin: "1rem" }}>Remark : {mou?.remark || ""}</p>

        {/* COLOURSTONE AND LABOUR RATES */}
        <div className={styles.mouTable} style={{ width: "100%", display: "flex", gap: "2rem" }}>
          {/* <ColourStone colourStoneRate={colourStoneRate} handleColurStone={handleColurStone} isPrintEnabled={isPrintEnabled} record={record} mouRef={mouRef} /> */}
          <table style={{ fontSize: "10px", width: "40%" }} className={styles.diamondTbl}>
            <thead style={{ zIndex: 100000 }}>
              <tr key={"mou_t1_h1"} style={{ position: "sticky", top: "-1px" }} className={styles.trr}>
                <th colSpan={2} className={styles.colourHeading}>
                  <span> COLOURSTONE RATES</span>
                </th>
              </tr>
              <tr key={"mou_t1_h2"} style={{ position: "sticky", top: "30px" }}>
                <th>QUALITY</th>
                <th>RATE RANGE</th>
              </tr>
            </thead>
            <tbody>
              {colourStone?.map((ele, rIndex) => {
                let { name, title } = ele;
                return (
                  <tr key={rIndex} className={styles.rowss}>
                    <td>{title}</td>
                    <td>
                      <span style={{ width: "100%", padding: "5px" }} className={styles.tblSpan}>
                        <input
                          type="number"
                          value={colourStoneRate?.[name] || ""}
                          name={name}
                          style={{ width: "80%", margin: "0px", border: "none", borderRadius: "0px", textAlign: "right" }}
                          onChange={(e) => {
                            handleColurStone(name, e.target.value);
                          }}
                        />
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <table style={{ fontSize: "10px" }} className={styles.diamondTbl}>
            <thead>
              <tr key={"mou_t1_h1"} style={{ position: "sticky", top: "-1px" }} className={styles.trr}>
                <th colSpan={4} className={styles.trr}>
                  LABOUR CHARGES
                </th>
              </tr>
              <tr key={"mou_t1_h2"} style={{ position: "sticky", top: "30px" }}>
                <th>PRODUCT TYPE</th>
                <th>LABOUR</th>
                <th>
                  Wastage %
                  <br />
                  <p className={styles.printOnly}>{mou?.wastage || ""}</p>
                </th>
                <th>
                  MINIMUM LABOUR <br />
                  <p className={styles.printOnly}>{mou?.minimumLabourOpt || ""}</p>
                </th>
              </tr>
            </thead>

            <tbody>
              {labourCharges?.map((ele, rIndex) => {
                let { name, title, n_name, w_name } = ele;
                return (
                  <tr key={rIndex} className={styles.labContainer}>
                    <td>{title}</td>
                    <td>
                      <span style={{ width: "100%", padding: "5px" }} className={styles.tblSpan}>
                        <input
                          type="number"
                          value={name || ""}
                          name={name}
                          style={{ width: "80%", margin: "0px", border: "none", borderRadius: "0px", textAlign: "right" }}
                          onChange={(e) => {
                            handleLbourChange("name", e.target.value, rIndex);
                          }}
                        />
                      </span>
                    </td>
                    {/* new added */}
                    <td>
                      <span style={{ width: "100%", padding: "5px" }} className={styles.tblSpan}>
                        <input
                          type="number"
                          value={w_name || ""}
                          name={w_name}
                          style={{ width: "80%", margin: "0px", border: "none", borderRadius: "0px", textAlign: "right" }}
                          onChange={(e) => {
                            handleLbourChange("w_name", e.target.value, rIndex);
                          }}
                        />
                      </span>
                    </td>

                    <td>
                      <span style={{ width: "100%", padding: "5px" }} className={styles.tblSpan}>
                        <input
                          type="number"
                          value={n_name || ""}
                          name={n_name}
                          style={{ width: "80%", margin: "0px", border: "none", borderRadius: "0px", textAlign: "right" }}
                          onChange={(e) => {
                            handleLbourChange("n_name", e.target.value, rIndex);
                          }}
                        />
                      </span>
                    </td>
                    <span className={styles.ocDelete} onClick={() => handleLabourFieldDelete(ele)} style={{ cursor: "pointer" }}>
                      <IoClose size={20} color="red" />
                    </span>
                  </tr>
                );
              })}
              <tr style={{ backgroundColor: "rgb(255, 227, 175)" }}>
                <th colSpan={4}>OTHER CHARGES</th>
              </tr>
              {otherCharges?.map((ele, index) => {
                const { name, title, value } = ele;
                return (
                  <>
                    <tr key={ele + index} className={styles.otherCharges}>
                      <td colSpan={2}>{title}</td>
                      <td colSpan={2}>
                        <span style={{ width: "100%", padding: "5px" }} className={styles.tblSpan}>
                          <input
                            type="number"
                            value={value || ""}
                            name={name}
                            style={{ width: "80%", margin: "0px", border: "none", borderRadius: "0px", textAlign: "right" }}
                            onChange={(e) => {
                              handleChangeOtherCharges(name, e.target.value, index);
                            }}
                          />
                        </span>
                      </td>

                      <span className={styles.ocDelete} onClick={() => handleOCDelete(ele)} style={{ cursor: "pointer" }}>
                        <IoClose size={20} color="red" />
                      </span>
                    </tr>
                  </>
                );
              })}
              <tr>
                <td colSpan={2}>SHIPPING CHARGES</td>
                {/* <td colSpan={2}>BY UMA ORNAMENTS</td> */}
                <td colSpan={3} style={{ textAlign: "center", padding: "10px" }}>
                  <select
                    style={{ width: "88%", padding: "5px", outline: "none", color: "#556e9f", border: "none" }}
                    name="shippingCharge"
                    onChange={(e) => handleLabourCharg(e.target.name, e.target.value)}
                    value={mou?.shippingCharge}
                  >
                    {shippingChargeOptions?.map((charg, ind) => {
                      return (
                        <option value={charg?.text} key={ind + charg}>
                          {charg?.text}
                        </option>
                      );
                    })}
                  </select>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Return Policy */}
        <div className={` ${styles.mouTable}`} style={{ width: "100%" }}>
          <table style={{ fontSize: "10px", width: "100%" }} className={styles.returnPolicy}>
            <tr style={{ backgroundColor: "rgb(255, 227, 175)" }}>
              <th colSpan={8}>
                <span style={{ display: "flex", justifyContent: "center", paddingInline: "1rem" }}>
                  <span className={styles.text}>Return Policy</span>
                </span>
              </th>
            </tr>
            <tr style={{ backgroundColor: "rgb(255, 227, 175)" }}>
              {returnPolicy.length > 0 && <th className={styles.deleteIcon}>Delete</th>}
              <th>Particulars</th>
              <th>Gold</th>
              <th>Diamond</th>
              <th>C.Stone</th>
              <th>Labour</th>
              <th>Hallmark</th>
              <th>Certification</th>
            </tr>

            {returnPolicy.map((policy, index) => {
              return (
                <tr key={"payment_Term" + index} className={styles.td}>
                  <td>{policy.returnPolicyParticulars || "--"}</td>
                  <td>{policy.returnPolicyGold || "--"}</td>
                  <td>{policy.returnPolicyDiamonds || "--"}</td>
                  <td>{policy.returnPolicyCstone || "--"}</td>
                  <td>{policy.returnPolicyLabour || "--"}</td>
                  <td>{policy.returnPolicyHallmark || "--"}</td>
                  <td>{policy.returnPolicyCertificates || "--"}</td>
                </tr>
              );
            })}
          </table>
        </div>

        <div style={{ width: "100%" }}>
          <table style={{ fontSize: "10px", width: "100%" }} className={styles.payment}>
            <tr style={{ backgroundColor: "rgb(255, 227, 175)" }}>
              <th colSpan={2}> Payment terms</th>
              <th colSpan={2}>Gold Purity</th>
              {/* <th>Delivery Timeline</th> */}
            </tr>
            <tr>
              <td>Gold and Labour</td>
              <td>
                <span>{mou?.goldPaymentTerms}</span>
              </td>
              <td>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "5px" }}>
                  <span>18kt :-</span>
                  <span>{mou?.goldAndLabor_Purity || "----"}</span>
                </div>
              </td>
              <td>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "5px" }}>
                  <span>Tounch :-</span>
                  <span>{mou?.goldandlaborPurity18kt || "----"}</span>
                </div>
              </td>
            </tr>

            <tr>
              <td>Diamond</td>
              <td>{mou?.diamondPaymentTerms}</td>
              <td>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "5px" }}>
                  <span>14kt :-</span>
                  <span>{mou?.diamond_Purity || "----"}</span>
                </div>
              </td>
              <td>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "5px" }}>
                  <span>Tounch :-</span>
                  <span>{mou?.goldandlaborPurity14kt || "----"}</span>
                </div>
              </td>
            </tr>

            {/* NEED TO DO DYNAMIC */}
            <span className={styles.addIns} style={{ cursor: "pointer", fontWeight: "bold" }}>
              Add Instruction{" "}
            </span>

            {instructions.length > 0 &&
              instructions.map((inst, ind) => {
                return (
                  <tr key={ind} style={{ marginTop: "0.3rem" }} className={styles.particlar}>
                    <td style={{ textAlign: "left" }} colSpan={5}>
                      * {inst?.title}
                      <span className={styles.instruction}>
                        <AiFillDelete size={15} color="red" onClick={() => handleInstructionDelete(inst)} />
                        <BiPencil size={15} color="red" onClick={() => handleInstructionUpdate(inst)} />
                      </span>
                    </td>
                  </tr>
                );
              })}
          </table>
        </div>

        <div style={{ width: "100%" }}>
          <table style={{ fontSize: "10px", width: "100%" }} className={styles.timelineTable}>
            <tr style={{ backgroundColor: "rgb(255, 227, 175)" }}>
              <th colSpan={5}>PRODUCT MANUFACTURING TIMELINE (Based on Working Days)</th>
            </tr>
            <tr style={{ backgroundColor: "rgb(255, 227, 175)" }}>
              <th>S.NO</th>
              <th>Particulars</th>
              <th>Client Stock Order</th>
              <th>Client CO Orders</th>
              <th>Client Design or Our Design with any CAD changes</th>
            </tr>
            <tr>
              <td rowSpan={2}>1</td>
              <td style={{ textAlign: "left", paddingLeft: "10px" }}>HAND LINKING PRODUCTS</td>

              <td rowSpan={2}>35 Days</td>
              <td rowSpan={2}>25 Days</td>
              <td rowSpan={2}>40 Days</td>
            </tr>
            <tr>
              <td style={{ textAlign: "left", paddingLeft: "10px" }}>HAND MADE NECKLACE SET</td>
            </tr>
            <tr>
              <td rowSpan={5}>2</td>
              <td style={{ textAlign: "left", paddingLeft: "10px" }}>OPENABLE BANGLES</td>
              <td rowSpan={5}>35 Days</td>
              <td rowSpan={5}>25 Days</td>
              <td rowSpan={5}>40 Days</td>
            </tr>
            <tr>
              <td style={{ textAlign: "left", paddingLeft: "10px" }}>BRACELETS</td>
            </tr>
            <tr>
              <td style={{ textAlign: "left", paddingLeft: "10px" }}>FANCY DANGLERS</td>
            </tr>
            <tr>
              <td style={{ textAlign: "left", paddingLeft: "10px" }}>MICRO SETTING WORK</td>
            </tr>
            <tr>
              <td style={{ textAlign: "left", paddingLeft: "10px" }}>COLORSTONE PRODUCTS</td>
            </tr>
          </table>
        </div>

        <div style={{ width: "80%" }}>
          <table style={{ width: "100%" }} className={styles.info}>
            <span className={styles.addIns} style={{ cursor: "pointer", fontWeight: "bold" }}>
              Add Note
            </span>
            <tr>
              <td style={{ fontSize: "1rem", fontWeight: "600", textAlign: "left" }}>Please Note :</td>
            </tr>
            {notes.length > 0 &&
              notes.map((ele, ind) => {
                return (
                  <tr className={styles.particlar} key={ele + ind}>
                    <td style={{ textAlign: "left", paddingLeft: "10px" }}>
                      {ind + 1} {ele?.title}
                    </td>
                  </tr>
                );
              })}
          </table>
        </div>
      </div>
    </div>
  );
}

export default MOUPrintPdf;
