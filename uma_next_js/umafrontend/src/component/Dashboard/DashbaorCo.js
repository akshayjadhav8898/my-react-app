import { Context } from "@/store/store";
import React, { useState, useEffect } from "react";
import { useContext } from "react";
import styles from "./style.module.css";
import PieChartt from "@/component/PieChart/PieChartt";
import Barchart from "@/component/Barchart/Barchart";
import { axios_ } from "@/axios";
import Spinner from "@/component/Spinner/Spinner";
import { MdNotificationAdd } from "react-icons/md";
import Modal from "@/component/Modal/Modal";
import DataTable from "@/component/DataTable/DataTable";
import ErrorBoundry from "@/component/ErrorBoundry/ErrorBoundry";
import ErrorMessage from "@/component/ErrorMessage/ErrorMessage";

const COLORS = ["#0088FE", "#00C49F", "#ff2828ff", "#FF8042"];
const color3 = ["#41B06E", "#FFBF00", "#3FA2F6", "#6499E9"];

function DashbaorCo() {
  const [priorityClients, setPriorityClients] = useState([]);
  const [regionData, setRegionData] = useState([]);
  // regionData:--------------> [{ name: "Maharashtra", clients: 1 }];
  const [stockChartData, setStockChartData] = useState([]);
  const [statusChartData, setStatusChartData] = useState([]);
  const [filteredChartList, setFilteredChartList] = useState([]);
  const [visitChart, setVisitChart] = useState([
    { name: "Visit_not_done over_30_days", clients: 0 },
    { name: "Visit_not_done over_15_days", clients: 0 },
    { name: "Visit_not_done over_10_days", clients: 0 },
  ]);
  const [karatsChartData, setKaratChartData] = useState([
    { name: "18 kt clients", clients: 0 },
    { name: "14 kt clients", clients: 0 },
  ]);

  // POP-UP
  const [showModal, setShowModal] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(true);
  const [error, setError] = useState();
  const { user, setLoading, misingClients, loading } = useContext(Context);

  useEffect(() => {
    getClients();
  }, []);

  let clients;
  //  1---> GET THE CLIENT PRIORITY-WISE(KEY,IMP,SECONDS)
  async function getClients() {
    try {
      setLoading(true);
      const data = await axios_.post("client/getClientForDash");
      if (data.status === 200) {
        clients = data?.data?.data;
      } else if (data.status === 202) {
        clients = [];
        setIsAuthorized(false);
      } else {
      }

      //  EXTRACT PRIOROTY-WISE CLIENTS
      const groupedByPriority = data?.data?.data?.reduce((acc, curr) => {
        if (!acc[curr.priority]) {
          acc[curr.priority] = [];
        }

        acc[curr.priority].push(curr);
        return acc;
      }, {});

      let arr = [];
      if (groupedByPriority) {
        Object.keys(groupedByPriority).forEach((ele, ind) => {
          arr[ind] = {};
          arr[ind].name = ele;
          arr[ind].clients = groupedByPriority[ele].length;
          arr[ind].ele = groupedByPriority[ele];
        });
      }

      setPriorityClients(arr);

      //  2----> GET REGION-WISE CLIENTS                               1----> GET THE FROM CLIENT ADDRESS
      const combindeData = await getCombinedData();

      //creating state as key and thair obj
      let regionWiseClients = combindeData?.reduce((acc, curr) => {
        if (!acc[curr.state]) {
          acc[curr.state] = [];
        }
        acc[curr.state].push(curr);
        return acc;
      }, {});

      let regionListChart = [];
      if (regionWiseClients) {
        Object.keys(regionWiseClients).forEach((region, ind) => {
          if (region !== "undefined") {
            regionListChart[ind] = {};
            regionListChart[ind].name = region;
            regionListChart[ind].clients = regionWiseClients[region].length;
          }
        });
      }

      setRegionData(regionListChart);
      // -----------------------------------------------------------

      //  3---->  STOCK-WISE CLIENTS                                   2----> GET THE STOCK CLIENTS FROM CLIENT_PREFERENCE

      const res = await axios_.post("client/getAllPreference");

      const stockClientData = res.data.data;

      const stockData = stockClientData?.map(({ type }) => type);

      const removeEmptyStock = stockData.filter((ele) => {
        if (!ele.length > 0) {
          return false;
        } else {
          return true;
        }
      });

      // Create an object to hold the counts
      const preferenceCount = removeEmptyStock.reduce((acc, clientPreferences) => {
        clientPreferences.forEach((preference) => {
          if (!acc[preference]) {
            acc[preference] = { name: preference, clients: 1, ele: "obj" };
          } else {
            acc[preference].clients += 1;
          }
        });
        return acc;
      }, {});

      // Convert the object into an array of objects
      setStockChartData(Object.values(preferenceCount));

      //  4---->  STATUS-WISE CLIENTS(EXISTING,PROSPECTIVE, INACTIVE)  ----> GET FROM ALL CLIENTS

      const resultt = clients.reduce((acc, curr) => {
        if (!acc[curr.status]) {
          acc[curr.status] = { name: curr.status, clients: 1 };
        } else {
          acc[curr.status].clients += 1;
        }
        return acc;
      }, {});
      setStatusChartData(Object.values(resultt));

      // //  5---->  PRIORITY && STATUS WISE(KEY && IMP PROSPECTIVE status)      ----> GET FROM EXISTING ALL CLIENTS
      // //"key" && "prospective"
      const listOfFilet = [];
      const filteredList = clients.filter((ele, ind) => ele.priority == "Key" && ele.status === "Prospective");

      listOfFilet.push({ name: "Key & Prospective", clients: filteredList.length });

      //  6---->  PRIORITY && STATUS-WISE (KEY && IMP EXISTING)        -----> GET FROM EXISTING ALL CLIENTS
      const list = clients.filter((ele, ind) => ele.priority == "Key" && ele.status === "Existing");

      listOfFilet.push({ name: "Key & Existing", clients: list.length });
      setFilteredChartList(listOfFilet);

      //  7----> VISIST NOT DONE OVER 30 DAYS                         3----> GET THE CLIENTS VISIT MODAL
      getVisistData();

      //  8----> 18/14KT BOTH CLIENTS                                 4----> goldandlaborPurity18kt,, goldandlaborPurity14kt
      const mouRes = await axios_.post("client/getAllMou");
      const mouAllData = mouRes?.data?.data;

      const clients18kt = mouAllData.filter((ele, ind) => ele.goldAndLabor_Purity === "Yes");
      const clients14kt = mouAllData.filter((ele, ind) => ele.diamond_Purity === "Yes");
      const BothKtClients = mouAllData.filter((ele, ind) => ele.goldAndLabor_Purity === "Yes" && ele.diamond_Purity === "Yes");
  
      const chartData = [
        { name: "18 kt clients", clients: clients18kt?.length },
        { name: "14 kt clients", clients: clients14kt?.length },
        { name: "18 & 14 kt clients", clients: BothKtClients?.length },
      ];

      setKaratChartData(chartData);
      setLoading(false);
      //FINALLY
    } catch (e) {
      console.log(e);
      setError(false);
    }
  }

  async function getVisistData() {
    //get all visit with populating the user
    const res = await axios_.post("client/getAllVisits");

    const allVisits = res.data.data;
    //GROUP THE VISIT BY CLIENTID-->clientId
    const groupedVisit = allVisits?.reduce((acc, curr) => {
      if (!acc[curr?.clientId]) {
        acc[curr?.clientId] = [];
      }
      acc[curr?.clientId].push(curr);
      return acc;
    }, {});
    // groupedVisit =={id:[{},{}]}
    //   SORT THE VISIT OF EACH CLIENT
    Object.keys(groupedVisit).forEach((ele) => {
      groupedVisit[ele]?.sort((a, b) => new Date(b?.createdAt) - new Date(a?.createdAt));
    });
    const clientLastVisit = Object.keys(groupedVisit).map((ele, ind) => {
      return groupedVisit[ele]?.[0];
    });

    const today = new Date();
    //  CLIENT LIST WHICH HAVE MORE THAN 30 DAYS AGO LIST
    const countMoreThan30DaysAgo = clientLastVisit?.filter((visit) => {
      const visitDate = new Date(visit?.dateOfVisit);
      return today - visitDate > 30 * 24 * 60 * 60 * 1000;
    });

    const countMoreThan15DaysAgo = clientLastVisit?.filter((visit) => {
      const visitDate = new Date(visit?.dateOfVisit);
      return today - visitDate > 15 * 24 * 60 * 60 * 1000; //Day/Hour/Min/Sec/MiliSec
    });
    const countMoreThan10DaysAgo = clientLastVisit?.filter((visit) => {
      const visitDate = new Date(visit?.dateOfVisit);
      return today - visitDate > 10 * 24 * 60 * 60 * 1000;
    });

    //    PREAPARING DATA ACCORDING TO CHART
    const visitNotDoneOver30DaysChartData = [
      { name: "Visit_not_done over_30_days", clients: countMoreThan30DaysAgo?.length },
      { name: "Visit_not_done over_15_days", clients: countMoreThan15DaysAgo?.length },
      { name: "Visit_not_done over_10_days", clients: countMoreThan10DaysAgo?.length },
    ];
    setVisitChart(visitNotDoneOver30DaysChartData);

    // get the date of latest visit
  }

  async function getCombinedData() {
    async function getAddress() {
      try {
        let res = await axios_.post("/client/getAddressForDash");
        return res.data.data;
      } catch (e) {
        console.log(e);
      }
    }
    async function getList() {
      try {
        let res = await axios_.post("/client/getClientForDash");

        if (res.status === 200) {
          return res?.data?.data;
        } else if (res.status === 202) {
          setIsAuthorized(false);
          return [];
        }
      } catch (e) {
        console.log(e);
      }
    }

    const [clients, addresses] = await Promise.all([getList(), getAddress()]);

    if (clients && addresses.length > 0) {
      const combinedData = clients.map((ele) => {
        const addList = addresses.find((address) => address.clientId === ele._id);
        if (addList) {
          let data = { ...ele };
          data.city = addList.city;
          data.state = addList.state;
          data.country = addList.country;
          return { ...data };
        }
        return ele;
      });
      return combinedData;
    }
  }

  if (!isAuthorized) {
    return (
      <div>
        <h1> You dont have permision to view this</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ height: "70vh", width: "88vw", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <div>
          <ErrorMessage />
        </div>
      </div>
    );
  }
  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", width: "100%", height: "100%" }}>
        <Spinner />
      </div>
    );
  }

  return (
    // <>
    //   <Barchart data={regionData} title="Clients By Region" name="state" COLOR={COLORS} />
    // </>
    <div className={styles.container} style={{ display: "flex", flexDirection: "column", gap: "1rem", overflowY: "scroll", scrollbarWidth: "none" }}>
      <div style={{ display: "flex", justifyContent: "space-between", cursor: "pointer" }}>
        <h2 className={styles.welcome}>Welcome, {user?.name.toUpperCase()}</h2>
        <p onClick={() => setShowModal(true)}>
          Mising Info <MdNotificationAdd />
        </p>
      </div>

      <div style={{ width: "100%", height: "45%", display: "flex" }}>
        <PieChartt data={priorityClients} title={"Clients By Priority"} name="priority" COLORS={COLORS}></PieChartt>
        <Barchart data={regionData} title="Clients By Region" name="state" COLOR={COLORS} />
      </div>
      <div style={{ width: "100%", height: "45%", display: "flex" }}>
        <PieChartt data={filteredChartList} title="Clients By Priority & Status" name="stock" COLORS={color3} />
        <PieChartt data={statusChartData} title={"Clients By Status"} name="status" COLORS={COLORS}></PieChartt>
        <PieChartt data={stockChartData} title={"Clients By Stock"} name="stock" COLORS={color3}></PieChartt>
      </div>

      <div style={{ height: "45%", display: "flex" }}>
        <Barchart data={visitChart} title="Visit not done Clients" name="state" COLOR={COLORS} />
        <PieChartt data={karatsChartData} title={"Clients By Karat"} name="stock" COLORS={color3}></PieChartt>
      </div>

      <div style={{ width: "100%", height: "33%", display: "flex" }}></div>
    </div>
  );
}

export default DashbaorCo;
