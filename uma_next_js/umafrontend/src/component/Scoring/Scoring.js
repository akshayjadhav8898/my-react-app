"use client";
import React, { useEffect, useState } from "react";
import styles from "./style.module.css";
import { axios_ } from "@/axios";
import { debounce } from "@/util";
function Scoring() {
  const [clientScores, setClientsScores] = useState([]);
  const [filterScores, setFilteredScores] = useState([]);

  useEffect(() => {
    getClientScore();
  }, []);
  async function getClientScore() {
    try {
      const data = await axios_.post("client/getAllClientScores");
      setClientsScores(data?.data?.data);
      setFilteredScores(data?.data?.data);
    } catch (e) {
      console.log(e);
    }
  }
  const optimizedFun = debounce(handleChangeScore, 1000);

  function handleChangeScore(e) {
    const { value } = e.target;
    handleClientScoringFilter(value);
  }
  async function handleClientScoringFilter(value) {
    if (value === "") {
      setFilteredScores(clientScores);
      return;
    }
    const searchedValue = value.toLowerCase();
    const filteredData = clientScores.filter((ele) => {
      const company = ele?.clientId?.companyName.toLocaleLowerCase();
      const manager = ele?.clientId?.accountManager.toLocaleLowerCase();

      return company?.includes(searchedValue) || manager.includes(searchedValue);
    });

    setFilteredScores(filteredData);
  }

  return (
    <div style={{ width: "100%", margin: "2rem" }}>
      <div style={{ fontWeight: "bold", width: "78%", fontSize: "1.4rem", display: "flex", justifyContent: "space-between" }}>
        <h2>Client Scoring</h2>
        <div>
          <input type="text" placeholder="Seach..." onChange={optimizedFun} />
        </div>
      </div>
      <div style={{ marginTop: "1rem" }} className={styles.mouTable}>
        {filterScores.length > 0 ? (
          <table>
            <thead>
              <tr className={styles.trr}>
                <th colSpan={2}>Weightage</th>

                <th>20% </th>
                <th>15%</th>
                <th>15%</th>
                <th>10%</th>
                <th>17%</th>
                <th>13%</th>
                <th>10%</th>
                <th colSpan={2}>Overall</th>
              </tr>

              <tr>
                <th>Clinet Name</th>
                <th>Account Manager </th>
                <th>Margin(0 to 10)</th>
                <th>Volume(0 to 10)</th>
                <th>Returns(0 to -10)</th>
                <th>BandWidth(0 to -10)</th>
                <th>Payments(0 to 10)</th>
                <th>Potential(0 to 10)</th>
                <th>Reputation(0 to 10)</th>
                <th>Total Score(out of 7.5)</th>
                <th>Total(%)</th>
              </tr>
            </thead>
            <tbody>
              {filterScores?.length > 0 &&
                filterScores.map((ele, ind) => {
                  return (
                    <tr key={ind}>
                      <td>{ele?.clientId?.companyName}</td>
                      <td>{ele?.clientId?.accountManager}</td>
                      <td>{ele?.margin || 0} </td>
                      <td>{ele?.volume || 0}</td>
                      <td>{ele?.returns || 0}</td>
                      <td>{ele?.bandWidth || 0}</td>
                      <td>{ele?.payments || 0} </td>
                      <td>{ele?.potential || 0}</td>
                      <td>{ele?.reputation || 0}</td>
                      <td>
                        {(
                          Number(ele?.margin || 0) * 0.2 +
                          Number(ele?.volume || 0) * 0.15 +
                          Number(ele?.returns || 0) * 0.15 +
                          Number(ele?.bandWidth || 0) * 0.1 +
                          Number(ele?.payments || 0) * 0.17 +
                          Number(ele?.potential || 0) * 0.13 +
                          Number(ele?.reputation || 0) * 0.1
                        ).toFixed(2)}
                      </td>
                      <td>
                        {Math.ceil(
                          ((Number(ele?.margin || 0) * 0.2 +
                            Number(ele?.volume || 0) * 0.15 +
                            Number(ele?.returns || 0) * 0.15 +
                            Number(ele?.bandWidth || 0) * 0.1 +
                            Number(ele?.payments || 0) * 0.17 +
                            Number(ele?.potential || 0) * 0.13 +
                            Number(ele?.reputation || 0) * 0.1) /
                            7.5) *
                            100
                        )}{" "}
                        %
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        ) : (
          <div style={{ display: "flex", justifyContent: "center" }}>
            {" "}
            <h1 style={{ fontSize: "1.5rem" }}>No data to show </h1>
          </div>
        )}
      </div>
    </div>
  );
}

export default Scoring;
