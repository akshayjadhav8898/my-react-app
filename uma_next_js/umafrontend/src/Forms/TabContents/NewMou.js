import { BsPrinter, BsSave } from "react-icons/bs";
import { MdMail } from "react-icons/md";
import styles from "./../style.module.css";
import { useReactToPrint } from "react-to-print";
import Add from "@/component/AddItem/Add";
import Input from "@/component/Input/Input";
import { useContext, useEffect, useRef, useState } from "react";
import Select from "@/component/Select/Select";
import { IoClose } from "react-icons/io5";
import { Context } from "@/store/store";
import { axios_ } from "@/axios";
import ColourStone from "./ColourStone";
import JobWorkDiamondTable from "@/component/JobWorkDiamondTable/JobWorkDiamondTable";
import { hasBtnAccess, hasPermission } from "@/util";
import Modal from "@/component/Modal/Modal";
import Button from "@/component/Button/Button";
import JobWorkColourStone from "./JobWorkColourStone";

let defaultCharges = [
  {
    title: "REGULAR",
    name: "",
    n_name: "",
    w_name: "",
  },
  {
    title: "EX PRODUCT",
    name: "",
    n_name: "",
    w_name: "",
  },
  {
    title: "BABU",
    name: "",
    n_name: "",
    w_name: "",
  },
  {
    title: "INTERNATIONAL",
    name: "",
    n_name: "",
    w_name: "",
  },
];
let minLabouroptions = ["BELOW 1GMS", "BELOW 1.5GMS", "BELOW 2GMS", "BELOW 2.5GMS", "BELOW 3GMS"];

let defaultOtherCharges = [
  {
    title: "HALLMARKING & STAMPING",
    name: "HALLMARKING",
    value: null,
  },
  {
    title: "CERTIFICATION CHARGES",
    name: "CERTIFICATION",
    value: null,
  },
];
let wastageOptions = ["On pure gold", "On 14 kt", "On 18 kt"];
let shippingChargeOptions = [
  { value: "BY PARTY", text: "BY PARTY" },
  { value: "BY CLIENT", text: "BY CLIENT" },
  { value: "BY UMA ORNAMENTS", text: "BY UMA ORNAMENTS" },
];
let mouTableRow = [
  ["Round", "-2", "0.002-0.010"],
  ["Round", "+2-8", "0.011-0.069"],
  ["Round", "+8-11", "0.070-0.086"],
  ["MQ/Pear", "-7", "0.01-0.034"],
  ["MQ/Pear", "+7", "0.035-0.059"],
  ["MQ/Pear", "1/10", "0.06-0.11"],
  ["MQ/Pear", "1/6", "0.12-0.15"],
  ["MQ/Pear", "1/5", "0.16-0.20"],
  ["MQ/Pear", "1/4", "0.21-0.25"],
  ["MQ/Pear", "1/3", "0.26-0.33"],
  ["BG", "-2", "N/A"],
  ["BG", "2-2.5", "N/A"],
  ["BG", "2.5-3", "N/A"],
];

let formTable = [
  [
    "Round__-2__0#002-0#010__IJ_SI",
    "Round__-2__0#002-0#010__HI_SI",
    "Round__-2__0#002-0#010__HI_VS-SI",
    "Round__-2__0#002-0#010__GH_VS-SI",
    "Round__-2__0#002-0#010__GH_VVS-VS",
    "Round__-2__0#002-0#010__FG_VVS-VS",
    "Round__-2__0#002-0#010__FG_VVS",
    "Round__-2__0#002-0#010__EF_VVS",
    "Round__-2__0#002-0#010__GH_VVS-VS(LC)",
    "Round__-2__0#002-0#010__HI_VVS-VS",
    "Round__-2__0#002-0#010__IJ_VS-SI",

    "Round__-2__0#002-0#010__EF_VVS_A",
    "Round__-2__0#002-0#010__EF_VVS_AA",
    "Round__-2__0#002-0#010__EF_VVS_AAA",
  ],
  [
    "Round__+2-8__0#011-0#069__IJ_SI",
    "Round__+2-8__0#011-0#069__HI_SI",
    "Round__+2-8__0#011-0#069__HI_VS-SI",
    "Round__+2-8__0#011-0#069__GH_VS-SI",
    "Round__+2-8__0#011-0#069__GH_VVS-VS",
    "Round__+2-8__0#011-0#069__FG_VVS-VS",
    "Round__+2-8__0#011-0#069__FG_VVS",
    "Round__+2-8__0#011-0#069__EF_VVS",
    "Round__+2-8__0#011-0#069__GH_VVS-VS(LC)",
    "Round__+2-8__0#011-0#069__HI_VVS-VS",
    "Round__+2-8__0#011-0#069__IJ_VS-SI",

    "Round__+2-8__0#011-0#069__EF_VVS_A",
    "Round__+2-8__0#011-0#069__EF_VVS_AA",
    "Round__+2-8__0#011-0#069__EF_VVS_AAA",
  ],

  [
    "Round__+8-11__0#070-0#086__IJ_SI",
    "Round__+8-11__0#070-0#086__HI_SI",
    "Round__+8-11__0#070-0#086__HI_VS-SI",
    "Round__+8-11__0#070-0#086__GH_VS-SI",
    "Round__+8-11__0#070-0#086__GH_VVS-VS",
    "Round__+8-11__0#070-0#086__FG_VVS-VS",
    "Round__+8-11__0#070-0#086__FG_VVS",
    "Round__+8-11__0#070-0#086__EF_VVS",
    "Round__+8-11__0#070-0#086__GH_VVS-VS(LC)",
    "Round__+8-11__0#070-0#086__HI_VVS-VS",
    "Round__+8-11__0#070-0#086__IJ_VS-SI",

    "Round__+8-11__0#070-0#086__EF_VVS_A",
    "Round__+8-11__0#070-0#086__EF_VVS_AA",
    "Round__+8-11__0#070-0#086__EF_VVS_AAA",
  ],
  //NEW ADDEED
  [
    "Round__+11-12__0#070-0#086__IJ_SI",
    "Round__+11-12__0#070-0#086__HI_SI",
    "Round__+11-12__0#070-0#086__HI_VS-SI",
    "Round__+11-12__0#070-0#086__GH_VS-SI",
    "Round__+11-12__0#070-0#086__GH_VVS-VS",
    "Round__+11-12__0#070-0#086__FG_VVS-VS",
    "Round__+11-12__0#070-0#086__FG_VVS",
    "Round__+11-12__0#070-0#086__EF_VVS",
    "Round__+11-12__0#070-0#086__GH_VVS-VS(LC)",
    "Round__+11-12__0#070-0#086__HI_VVS-VS",
    "Round__+11-12__0#070-0#086__IJ_VS-SI",

    "Round__+11-12__0#070-0#086__EF_VVS_A",
    "Round__+11-12__0#070-0#086__EF_VVS_AA",
    "Round__+11-12__0#070-0#086__EF_VVS_AAA",
  ],

  [
    "MQ_Pear__-7__0#01-0#034__IJ_SI",
    "MQ_Pear__-7__0#01-0#034__HI_SI",
    "MQ_Pear__-7__0#01-0#034__HI_VS-SI",
    "MQ_Pear__-7__0#01-0#034__GH_VS-SI",
    "MQ_Pear__-7__0#01-0#034__GH_VVS-VS",
    "MQ_Pear__-7__0#01-0#034__FG_VVS-VS",
    "MQ_Pear__-7__0#01-0#034__FG_VVS",
    "MQ_Pear__-7__0#01-0#034__EF_VVS",
    "MQ_Pear__-7__0#01-0#034__GH_VVS-VS(LC)",
    "MQ_Pear__-7__0#01-0#034__HI_VVS-VS",
    "MQ_Pear__-7__0#01-0#034__IJ_VS-SI",

    "MQ_Pear__-7__0#01-0#034__EF_VVS_A",
    "MQ_Pear__-7__0#01-0#034__EF_VVS_AA",
    "MQ_Pear__-7__0#01-0#034__EF_VVS_AAA",
  ],

  [
    "MQ_Pear__+7__0#035-0#059__IJ_SI",
    "MQ_Pear__+7__0#035-0#059__HI_SI",
    "MQ_Pear__+7__0#035-0#059__HI_VS-SI",
    "MQ_Pear__+7__0#035-0#059__GH_VS-SI",
    "MQ_Pear__+7__0#035-0#059__GH_VVS-VS",
    "MQ_Pear__+7__0#035-0#059__FG_VVS-VS",
    "MQ_Pear__+7__0#035-0#059__FG_VVS",
    "MQ_Pear__+7__0#035-0#059__EF_VVS",
    "MQ_Pear__+7__0#035-0#059__GH_VVS-VS(LC)",
    "MQ_Pear__+7__0#035-0#059__HI_VVS-VS",
    "MQ_Pear__+7__0#035-0#059__IJ_VS-SI",

    "MQ_Pear__+7__0#035-0#059__EF_VVS_A",
    "MQ_Pear__+7__0#035-0#059__EF_VVS_AA",
    "MQ_Pear__+7__0#035-0#059__EF_VVS_AAA",
  ],

  [
    "MQ_Pear__1/10__0#06-0#11__IJ_SI",
    "MQ_Pear__1/10__0#06-0#11__HI_SI",
    "MQ_Pear__1/10__0#06-0#11__HI_VS-SI",
    "MQ_Pear__1/10__0#06-0#11__GH_VS-SI",
    "MQ_Pear__1/10__0#06-0#11__GH_VVS-VS",
    "MQ_Pear__1/10__0#06-0#11__FG_VVS-VS",
    "MQ_Pear__1/10__0#06-0#11__FG_VVS",
    "MQ_Pear__1/10__0#06-0#11__EF_VVS",
    "MQ_Pear__1/10__0#06-0#11__GH_VVS-VS(LC)",
    "MQ_Pear__1/10__0#06-0#11__HI_VVS-VS",
    "MQ_Pear__1/10__0#06-0#11__IJ_VS-SI",

    "MQ_Pear__1/10__0#06-0#11__EF_VVS_A",
    "MQ_Pear__1/10__0#06-0#11__EF_VVS_AA",
    "MQ_Pear__1/10__0#06-0#11__EF_VVS_AAA",
  ],

  [
    "MQ_Pear__1/6__0#12-0#15__IJ_SI",
    "MQ_Pear__1/6__0#12-0#15__HI_SI",
    "MQ_Pear__1/6__0#12-0#15__HI_VS-SI",
    "MQ_Pear__1/6__0#12-0#15__GH_VS-SI",
    "MQ_Pear__1/6__0#12-0#15__GH_VVS-VS",
    "MQ_Pear__1/6__0#12-0#15__FG_VVS-VS",
    "MQ_Pear__1/6__0#12-0#15__FG_VVS",
    "MQ_Pear__1/6__0#12-0#15__EF_VVS",
    "MQ_Pear__1/6__0#12-0#15__GH_VVS-VS(LC)",
    "MQ_Pear__1/6__0#12-0#15__HI_VVS-VS",
    "MQ_Pear__1/6__0#12-0#15__IJ_VS-SI",

    "MQ_Pear__1/6__0#12-0#15__EF_VVS_A",
    "MQ_Pear__1/6__0#12-0#15__EF_VVS_AA",
    "MQ_Pear__1/6__0#12-0#15__EF_VVS_AAA",
  ],

  [
    "MQ_Pear__1/5__0#16-0#20__IJ_SI",
    "MQ_Pear__1/5__0#16-0#20__HI_SI",
    "MQ_Pear__1/5__0#16-0#20__HI_VS-SI",
    "MQ_Pear__1/5__0#16-0#20__GH_VS-SI",
    "MQ_Pear__1/5__0#16-0#20__GH_VVS-VS",
    "MQ_Pear__1/5__0#16-0#20__FG_VVS-VS",
    "MQ_Pear__1/5__0#16-0#20__FG_VVS",
    "MQ_Pear__1/5__0#16-0#20__EF_VVS",
    "MQ_Pear__1/5__0#16-0#20__GH_VVS-VS(LC)",
    "MQ_Pear__1/5__0#16-0#20__HI_VVS-VS",
    "MQ_Pear__1/5__0#16-0#20__IJ_VS-SI",

    "MQ_Pear__1/5__0#16-0#20__EF_VVS_A",
    "MQ_Pear__1/5__0#16-0#20__EF_VVS_AA",
    "MQ_Pear__1/5__0#16-0#20__EF_VVS_AAA",
  ],
  // ------------------------
  [
    "MQ_Pear__1/4__0#21-0#25__IJ_SI",
    "MQ_Pear__1/4__0#21-0#25__HI_SI",
    "MQ_Pear__1/4__0#21-0#25__HI_VS-SI",
    "MQ_Pear__1/4__0#21-0#25__GH_VS-SI",
    "MQ_Pear__1/4__0#21-0#25__GH_VVS-VS",
    "MQ_Pear__1/4__0#21-0#25__FG_VVS-VS",
    "MQ_Pear__1/4__0#21-0#25__FG_VVS",
    "MQ_Pear__1/4__0#21-0#25__EF_VVS",
    "MQ_Pear__1/4__0#21-0#25__GH_VVS-VS(LC)",
    "MQ_Pear__1/4__0#21-0#25__HI_VVS-VS",
    "MQ_Pear__1/4__0#21-0#25__IJ_VS-SI",

    "MQ_Pear__1/4__0#21-0#25__EF_VVS_A",
    "MQ_Pear__1/4__0#21-0#25__EF_VVS_AA",
    "MQ_Pear__1/4__0#21-0#25__EF_VVS_AAA",
  ],
  [
    "MQ_Pear__1/3__0#26-0#33__IJ_SI",
    "MQ_Pear__1/3__0#26-0#33__HI_SI",
    "MQ_Pear__1/3__0#26-0#33__HI_VS-SI",
    "MQ_Pear__1/3__0#26-0#33__GH_VS-SI",
    "MQ_Pear__1/3__0#26-0#33__GH_VVS-VS",
    "MQ_Pear__1/3__0#26-0#33__FG_VVS-VS",
    "MQ_Pear__1/3__0#26-0#33__FG_VVS",
    "MQ_Pear__1/3__0#26-0#33__EF_VVS",
    "MQ_Pear__1/3__0#26-0#33__GH_VVS-VS(LC)",
    "MQ_Pear__1/3__0#26-0#33__HI_VVS-VS",
    "MQ_Pear__1/3__0#26-0#33__IJ_VS-SI",

    "MQ_Pear__1/3__0#26-0#33__EF_VVS_A",
    "MQ_Pear__1/3__0#26-0#33__EF_VVS_AA",
    "MQ_Pear__1/3__0#26-0#33__EF_VVS_AAA",
  ],
  [
    "BG__-2__N/A__IJ_SI",
    "BG__-2__N/A__HI_SI",
    "BG__-2__N/A__HI_VS-SI",
    "BG__-2__N/A__GH_VS-SI",
    "BG__-2__N/A__GH_VVS-VS",
    "BG__-2__N/A__FG_VVS-VS",
    "BG__-2__N/A__FG_VVS",
    "BG__-2__N/A__EF_VVS",
    "BG__-2__N/A__GH_VVS-VS(LC)",
    "BG__-2__N/A__HI_VVS-VS",
    "BG__-2__N/A__IJ_VS-SI",

    "BG__-2__N/A__EF_VVS_A",
    "BG__-2__N/A__EF_VVS_AA",
    "BG__-2__N/A__EF_VVS_AAA",
  ],
  [
    "BG__2-2#5__N/A__IJ_SI",
    "BG__2-2#5__N/A__HI_SI",
    "BG__2-2#5__N/A__HI_VS-SI",
    "BG__2-2#5__N/A__GH_VS-SI",
    "BG__2-2#5__N/A__GH_VVS-VS",
    "BG__2-2#5__N/A__FG_VVS-VS",
    "BG__2-2#5__N/A__FG_VVS",
    "BG__2-2#5__N/A__EF_VVS",
    "BG__2-2#5__N/A__GH_VVS-VS(LC)",
    "BG__2-2#5__N/A__HI_VVS-VS",
    "BG__2-2#5__N/A__IJ_VS-SI",

    "BG__2-2#5__N/A__EF_VVS_A",
    "BG__2-2#5__N/A__EF_VVS_AA",
    "BG__2-2#5__N/A__EF_VVS_AAA",
  ],
  [
    "BG__2#5-3__N/A__IJ_SI",
    "BG__2#5-3__N/A__HI_SI",
    "BG__2#5-3__N/A__HI_VS-SI",
    "BG__2#5-3__N/A__GH_VS-SI",
    "BG__2#5-3__N/A__GH_VVS-VS",
    "BG__2#5-3__N/A__FG_VVS-VS",
    "BG__2#5-3__N/A__FG_VVS",
    "BG__2#5-3__N/A__EF_VVS",
    "BG__2#5-3__N/A__GH_VVS-VS(LC)",
    "BG__2#5-3__N/A__HI_VVS-VS",
    "BG__2#5-3__N/A__IJ_VS-SI",

    "BG__2#5-3__N/A__EF_VVS_A",
    "BG__2#5-3__N/A__EF_VVS_AA",
    "BG__2#5-3__N/A__EF_VVS_AAA",
  ],
  [
    "BG__3-3#5__N/A__IJ_SI",
    "BG__3-3#5__N/A__HI_SI",
    "BG__3-3#5__N/A__HI_VS-SI",
    "BG__3-3#5__N/A__GH_VS-SI",
    "BG__3-3#5__N/A__GH_VVS-VS",
    "BG__3-3#5__N/A__FG_VVS-VS",
    "BG__3-3#5__N/A__FG_VVS",
    "BG__3-3#5__N/A__EF_VVS",
    "BG__3-3#5__N/A__GH_VVS-VS(LC)",
    "BG__3-3#5__N/A__HI_VVS-VS",
    "BG__3-3#5__N/A__IJ_VS-SI",

    "BG__3-3#5__N/A__EF_VVS_A",
    "BG__3-3#5__N/A__EF_VVS_AA",
    "BG__3-3#5__N/A__EF_VVS_AAA",
  ],
];

let returnPolicyTemplate = {
  returnPolicyParticulars: "",
  returnPolicyGold: "",
  returnPolicyDiamonds: "",
  returnPolicyCstone: "",
  returnPolicyLabour: "",
  returnPolicyHallmark: "",
  returnPolicyCertificates: "",
};
const labourChargArr = [
  { title: "REGULAR", name: "regLabour", n_name: "reg_Min_Labour" },
  { title: " EX PRODUCT", name: "exProdLabour", n_name: "exProduct_minLabour" },
  { title: "BABU", name: "babuLabour", n_name: "babul_minLabour" },
  { title: "INTERNATIONAL", name: "intLabour", n_name: "int_MinLabour" },
];
const otherCharges = [
  { title: "HALLMARKING & STAMPING", name: "hallmarkStamp" },
  { title: "CERTIFICATION CHARGES", name: "certiCharg" },
];
const allColumns = [
  { key: "IJ/SI", label: "IJ/SI" },
  { key: "HI/SI", label: "HI/SI" },
  { key: "HI/VS-SI", label: "HI/VS-SI" },
  { key: "GH/VS-SI", label: "GH/VS-SI" },
  { key: "GH/VVS-VS", label: "GH/VVS-VS" },
  { key: "FG/VVS-VS", label: "FG/VVS-VS" },
  { key: "FG VVS", label: "FG VVS" },
  { key: "EF VVS", label: "EF VVS" },
  { key: "GH/VVS-VS(LC)", label: "GH/VVS-VS(LC)" },
  // NEW
  { key: "HI/VVS-VS", label: "HI/VVS-VS" }, //
  { key: "IJ/VS-SI", label: "IJ/VS-SI" },
  //NEW
  { key: "EF VVS | A", label: "EF VVS | A" },
  { key: "EF VVS | AA", label: "EF VVS | AA" },
  { key: "EF VVS | AAA", label: "EF VVS | AAA" },
];

function NewMou({ record }) {
  const { showMessage, user, formatDateTime } = useContext(Context);
  const [mou, setMou] = useState();
  const [returnPolicy, setReturnPolicy] = useState([{ ...returnPolicyTemplate }]);
  const [logs, setLogs] = useState([]);
  const [colourStoneRate, setColourStoneRate] = useState({});
  const [labourCharges, setLabourCharges] = useState([]);
  const [otherCharges, setOtherCharges] = useState([]);
  const [addOtherChargeField, setAddOtherChargField] = useState({});
  const [showLabourAddModal, setshowLabourAddModal] = useState(false);

  const [visibleColumns, setVisibleColumns] = useState([]);
  const mouRef = useRef(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [addLabourCharge, setAddLabourCharege] = useState({});

  const { permissonArr } = useContext(Context);

  const handlePrint = useReactToPrint({ content: () => mouRef.current, documentTitle: `${record?.companyName}_JobWork_Mou` });

  //
  const clientId = record?._id;

  useEffect(() => {
    getMou();
    getLogs();
  }, [clientId]);

  async function getLogs() {
    try {
      const logData = await axios_.post("/client/getJobWorkMou_Logs", { clientId });

      if (logData.data.data.length > 0) {
        setLogs(logData.data.data);
      } else {
        setLogs(null);
      }
    } catch (e) {
      console.log("Error while getting logs");
    }
  }

  async function getMou() {
    setVisibleColumns([]);
    const mouData = await axios_.post("/client/getNewMou", { clientId });
    if (mouData?.status === 200) {
      const mou = mouData?.data?.data[0];
      const resturnPolicy = mouData?.data?.data[0]?.returnPolicy;
      setReturnPolicy(resturnPolicy || [{ ...returnPolicyTemplate }]);
      setColourStoneRate(mouData?.data?.data[0]?.colourStoneRate[0]);
      mouData?.data?.data[0]?.labourCharge?.length > 0 ? setLabourCharges(mouData?.data?.data[0]?.labourCharge) : setLabourCharges(defaultCharges);
      setVisibleColumns(mouData?.data?.data[0]?.visibleColumns || []);
      mouData?.data?.data[0]?.otherChargesFields?.length > 0 ? setOtherCharges(mouData?.data?.data[0]?.otherChargesFields) : setOtherCharges(defaultOtherCharges);

      setMou(mou);
    } else {
      setMou(null);
      setColourStoneRate({});
      setReturnPolicy([{ ...returnPolicyTemplate }]);
    }
  }
  function handleChangeReturnPolicy(name, value, index) {
    setReturnPolicy((prev) => {
      let obj = [...prev];
      obj[index][name] = value;
      return obj;
    });
  }

  function addNewReturnPolicy() {
    setReturnPolicy((prev) => {
      return [...prev, { ...returnPolicyTemplate }];
    });
  }
  function handleDelete(index) {
    setReturnPolicy((prev) => {
      return prev.filter((_, i) => i != index);
    });
  }

  function handleChangeTable(name, value) {
    setMou((prev) => {
      return { ...prev, [name]: value };
    });
  }

  async function handleSaveMou() {
    try {
      const userId = user._id;
      //Need to do validation ofmou is thsi number or not ele throw errror
      const recordId = record?._id;
      let newMou = { ...mou, otherChargesFields: otherCharges };
      delete newMou?._id;
      // console.log("new mou", newMou);
      // console.log("mou4654", mou);
      // return;
      // setMou((prev) => ({ ...prev, otherChargesFields: [...otherCharges, addOtherChargeField] }));

      // return;

      let res = await axios_.post("/client/saveNewMou", { mou: newMou, returnPolicy, clientId, userId, recordId, colourStoneRate, labourCharges, visibleColumns });
      if (res.status === 200) {
        showMessage("Data uploaded successfully", true);
        getLogs();
      } else {
        showMessage("Failed to upload data", false);
      }
    } catch (e) {
      console.log(e);
      showMessage("Error in saving MOU, Please try again", false);
    }
  }

  function handleView(index, log) {
    try {
      setMou(log);
      setReturnPolicy(log?.returnPolicy);
      scrollToTop();
    } catch (e) {
      console.log(e);
    }
  }

  function scrollToTop() {
    mouRef.current?.scrollIntoView({ behavior: "smooth" });
  }
  function handleColurStone(name, value) {
    setColourStoneRate((prev) => {
      let obj = { ...prev };
      obj[name] = value;
      return obj;
    });
  }
  function handleLabourCharg(name, value) {
    setMou((prev) => ({ ...prev, [name]: value }));
  }
  // Handle checkbox selection
  const toggleColumn = (key) => {
    setVisibleColumns((prev) => (prev?.includes(key) ? prev.filter((col) => col !== key) : [...prev, key]));
  };

  function AddOtherCharges() {
    if (Object.keys(addOtherChargeField).length > 0) {
      // setMou((prev) => ({ ...prev, otherChargesFields: [...otherCharges, addOtherChargeField] }));
      setOtherCharges((prev) => [...prev, addOtherChargeField]);
      setAddOtherChargField("");
      setShowAddModal(false);
    }
  }
  function AddOtherCharges() {
    if (Object.keys(addOtherChargeField).length > 0) {
      // setMou((prev) => ({ ...prev, otherChargesFields: [...otherCharges, addOtherChargeField] }));
      setOtherCharges((prev) => [...prev, addOtherChargeField]);
      setAddOtherChargField("");
      setShowAddModal(false);
    }
  }
  function addLabourChargeFields() {
    setLabourCharges((prev) => [...prev, addLabourCharge]);
    setAddLabourCharege({});
    setshowLabourAddModal(false);
  }

  function handleLabourChange(e) {
    const { value } = e.target;
    setAddLabourCharege({ title: e.target.value, name: "", n_name: "", w_name: "" });
  }
  function handleLbourChange(name, value, index) {
    let updatedLabCharge = [...labourCharges];
    updatedLabCharge[index][name] = value;
    setLabourCharges(updatedLabCharge);
  }
  function handleChangeOtherCharges(name, value, index) {
    let obj = [...otherCharges];
    obj[index].value = value;
    setOtherCharges(obj);
  }
  async function handleLabourFieldDelete(record) {
    try {
      if (!record?._id) {
        showMessage("Please save the other field first to delete", false);
      } else {
        const res = await axios_.post("client/deleteLabourFieldJobWorkMou", { mouId: mou?._id, labourId: record?._id });
        if (res.status === 200) {
          setLabourCharges(res?.data?.data?.labourCharge);
          showMessage("Field deleted", true);
        }
      }
    } catch (e) {
      console.log(e);
    }
  }
  async function handleOCDelete(record) {
    try {
      if (!record?._id) {
        showMessage("Please save the other field first to delete", false);
      } else {
        const res = await axios_.post("client/deleteChargeFieldJobWorkMou", { mouId: mou?._id, chargeId: record?._id });
        if (res.status === 200) {
          setOtherCharges(res?.data?.data?.otherChargesFields);
          showMessage("Other charge field deleted", true);
        }
      }
    } catch (e) {
      console.log(e);
    }
  }
  return (
    <div id="" style={{ display: "flex", flexDirection: "column" }} ref={mouRef} className={styles.print_section}>
      {/* For printing */}
      {/* ADD OTHER CHARGES FIELDS */}
      <Modal visible={showAddModal} maxWidth="30%" minHeight="32%" title="Add Other Charges..." onClose={() => setShowAddModal(false)}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", marginTop: "2rem" }}>
          <Input
            title="Enter field name"
            name="title"
            type="text"
            value={addOtherChargeField?.title || ""}
            onChange={(e) => setAddOtherChargField({ title: e.target.value, name: e.target.value?.split(" ")?.[0] })}
            showTitle={true}
          />
          <Button title="Submit" onClick={AddOtherCharges} />
        </div>
      </Modal>
      <Modal visible={showLabourAddModal} maxWidth="30%" minHeight="32%" title="Add Labour charge fields" onClose={() => setshowLabourAddModal(false)}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", marginTop: "2rem" }}>
          <Input title="Enter field name" name="title" type="text" value={addLabourCharge?.title || ""} onChange={handleLabourChange} showTitle={true} />
          <Button title="Submit" onClick={addLabourChargeFields} />
        </div>
      </Modal>
      <div style={{ alignItems: "center", paddingBlock: "10px", margin: "5px", display: "flex", justifyContent: "flex-end", width: "99%", gap: "10px" }} className={styles.printBtn}>
        {hasBtnAccess("print", user?.btnPermissions) && <BsPrinter title="Print" size={20} style={{ cursor: "pointer", color: "var(--gold)" }} onClick={handlePrint} />}
        {hasPermission(permissonArr, "Create_Update") && <BsSave title="Save" size={16} style={{ cursor: "pointer", color: "var(--gold)" }} onClick={() => handleSaveMou()} />}
        {/* <MdMail title="Mail" size={20} style={{ cursor: "pointer", color: "var(--gold)" }} /> */}
      </div>

      <div className={styles.img} style={{ textAlign: "center", marginBottom: "1rem" }}>
        <img src="https://www.umaornaments.com/images/logo.png" />
        <p>Client Name: {record?.companyName}</p>
      </div>

      <div className={styles.mouTable} style={{ maxHeight: "40rem" }}>
        <div style={{ marginBottom: "10px" }} className={styles.selectCol}>
          <strong>Select Columns: </strong>
          {allColumns?.map((col) => (
            <label key={col.key} style={{ marginRight: "10px", cursor: "pointer" }}>
              <input type="checkbox" checked={visibleColumns?.includes(col.key)} onChange={() => toggleColumn(col.key)} step={{ cursor: "pointer" }} /> {col.label}
            </label>
          ))}
        </div>
        <JobWorkDiamondTable mouTableRow={mouTableRow} formTable={formTable} mou={mou} handleChangeTable={handleChangeTable} visibleColumns={visibleColumns} setVisibleColumns={setVisibleColumns} />
        <Input
          type="text"
          name="mouRemark"
          title="Remark"
          value={mou?.mouRemark || ""}
          onChange={(e) => {
            handleChangeTable("mouRemark", e.target.value);
          }}
        />

        {/* nEW */}
        {/* COLOURSTONE AND LA  BOUR RATES */}
        <div className={styles.mouTable} style={{ width: "100%", display: "flex", gap: "2rem" }}>
          {/* <ColourStone colourStoneRate={colourStoneRate} handleColurStone={handleColurStone} record={record} /> */}
          <JobWorkColourStone colourStoneRate={colourStoneRate} handleColurStone={handleColurStone} record={record} />

          <table style={{ fontSize: "10px" }} className={styles.diamondTbl}>
            <thead style={{ zIndex: 100000 }}>
              <tr key={"mou_t1_h1"} style={{ position: "sticky", top: "-1px" }} className={styles.trr}>
                <th colSpan={3} className={styles.trr}>
                  LABOUR CHARGES
                </th>
                <th colSpan={1} onClick={() => setshowLabourAddModal(true)} style={{ cursor: "pointer" }} className={`${styles.addBtn} ${styles.noPrint}`}>
                  Add +
                </th>
              </tr>
              <tr key={"mou_t1_h2"} style={{ position: "sticky", top: "30px" }}>
                <th>PRODUCT TYPE</th>
                <th>LABOUR</th>
                <th>
                  Wastage %
                  <br />
                  <p className={styles.printOnly}>{mou?.wastage || ""}</p>
                  <select
                    value={mou?.wastage || ""}
                    onChange={(e) => handleChangeTable("wastage", e.target.value)}
                    name="wastage"
                    className={styles.noPrint}
                    style={{ marginTop: "4px", width: "60%", padding: "0.3rem", outline: "none", border: "none" }}
                  >
                    <option>Select</option>
                    {wastageOptions?.map((opt, ind) => (
                      <option key={opt + ind} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </th>
                <th>
                  MINIMUM LABOUR <br />
                  <select
                    value={mou?.minimumLabourOpt || ""}
                    onChange={(e) => {
                      handleChangeTable("minimumLabourOpt", e.target.value);
                    }}
                    name="minimumLabourOpt"
                    className={styles.noPrint}
                    style={{ marginTop: "4px", width: "60%", padding: "0.3rem", outline: "none", border: "none" }}
                  >
                    <option>Select</option>;
                    {minLabouroptions?.map((opt, ind) => {
                      return (
                        <>
                          <option key={opt + ind} value={opt}>
                            {opt}
                          </option>
                        </>
                      );
                    })}
                    {/* Add more as needed */}
                  </select>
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
              <tr>
                <th colSpan={3}>OTHER CHARGES</th>
                <th colSpan={1} onClick={() => setShowAddModal(true)} style={{ cursor: "pointer" }} className={styles.addBtn}>
                  Add +
                </th>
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
            <tr>
              <th colSpan={8}>
                <span style={{ display: "flex", justifyContent: "space-between", paddingInline: "1rem" }}>
                  <span className={styles.text}>Return & Exchange Policy</span>
                  <span className={styles.addBtn}>
                    <Add onClick={addNewReturnPolicy} />
                  </span>
                </span>
              </th>
            </tr>
            <tr>
              {returnPolicy?.length > 0 && <th className={styles.deleteIcon}>Delete</th>}
              <th>Particulars</th>
              <th>Gold</th>
              <th>Diamond</th>
              <th>C.Stone</th>
              <th>Labour</th>
              <th>Hallmark</th>
              <th>Certification</th>
            </tr>

            {returnPolicy?.map((policy, index) => {
              return (
                <tr key={"payment_Term" + index} className={styles.td}>
                  <td
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      handleDelete(index);
                    }}
                    className={styles.deleteIcon}
                  >
                    <IoClose size={20} color="#ff0000d2" />
                  </td>

                  <td>
                    <Select
                      options={[]}
                      style={{ height: "100%", margin: "0px", textOverflow: "ellipsis", textAlign: "center", borderRadius: "0px" }}
                      name={"returnPolicyParticulars"}
                      showTitle={false}
                      value={policy.returnPolicyParticulars}
                      onChange={(e) => {
                        handleChangeReturnPolicy(e.target.name, e.target.value, index);
                      }}
                    />
                  </td>

                  <td>
                    <Select
                      options={[]}
                      value={policy.returnPolicyGold}
                      style={{ height: "100%", margin: "0px", textOverflow: "ellipsis", textAlign: "center", borderRadius: "0px" }}
                      name={"returnPolicyGold"}
                      showTitle={false}
                      onChange={(e) => {
                        handleChangeReturnPolicy(e.target.name, e.target.value, index);
                      }}
                    />
                  </td>

                  <td>
                    <Select
                      options={[]}
                      value={policy.returnPolicyDiamonds}
                      style={{ height: "100%", margin: "0px", textOverflow: "ellipsis", textAlign: "center", borderRadius: "0px" }}
                      name={"returnPolicyDiamonds"}
                      showTitle={false}
                      onChange={(e) => {
                        handleChangeReturnPolicy(e.target.name, e.target.value, index);
                      }}
                    />
                  </td>

                  <td>
                    <Select
                      value={policy.returnPolicyCstone}
                      options={[]}
                      style={{ height: "100%", margin: "0px", textOverflow: "ellipsis", textAlign: "center", borderRadius: "0px" }}
                      name={"returnPolicyCstone"}
                      showTitle={false}
                      onChange={(e) => {
                        handleChangeReturnPolicy(e.target.name, e.target.value, index);
                      }}
                    />
                  </td>

                  <td>
                    <Select
                      options={[]}
                      value={policy.returnPolicyLabour}
                      style={{ height: "100%", margin: "0px", textOverflow: "ellipsis", textAlign: "center", borderRadius: "0px" }}
                      name={"returnPolicyLabour"}
                      showTitle={false}
                      onChange={(e) => {
                        handleChangeReturnPolicy(e.target.name, e.target.value, index);
                      }}
                    />
                  </td>

                  <td>
                    <Select
                      value={policy.returnPolicyHallmark}
                      options={[]}
                      style={{ height: "100%", margin: "0px", textOverflow: "ellipsis", textAlign: "center", borderRadius: "0px" }}
                      name={"returnPolicyHallmark"}
                      showTitle={false}
                      onChange={(e) => {
                        handleChangeReturnPolicy(e.target.name, e.target.value, index);
                      }}
                    />
                  </td>
                  <td>
                    <Select
                      options={[]}
                      value={policy.returnPolicyCertificates}
                      style={{ height: "100%", margin: "0px", textOverflow: "ellipsis", textAlign: "center", borderRadius: "0px" }}
                      name={"returnPolicyCertificates"}
                      showTitle={false}
                      onChange={(e) => {
                        handleChangeReturnPolicy(e.target.name, e.target.value, index);
                      }}
                    />
                  </td>
                </tr>
              );
            })}
          </table>
        </div>

        <div style={{ width: "100%" }}>
          <table style={{ fontSize: "10px", width: "100%" }} className={styles.payment}>
            <tr>
              <th colSpan={2}> Payment terms</th>
              <th colSpan={2}>Gold Purity</th>
            </tr>
            <tr>
              <td>Gold and Labour</td>
              <td>
                <span>
                  <Select
                    options={[]}
                    name="paymentTerms"
                    value={mou?.goldPaymentTerms || ""}
                    showTitle={false}
                    title=""
                    onChange={(e) => {
                      handleChangeTable("goldPaymentTerms", e.target.value);
                    }}
                  />
                </span>
              </td>
              <td>
                <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <span>18kt</span>
                  <span>
                    <Select
                      options={[]}
                      value={mou?.goldAndLabor_Purity || ""}
                      name="yesNo"
                      showTitle={false}
                      title=""
                      onChange={(e) => {
                        handleChangeTable("goldAndLabor_Purity", e.target.value);
                      }}
                    />
                  </span>
                  {/* <Select
                    options={["Yes", "No"]}
                    value={mou?.goldandlaborPurity18kt || ""}
                    name="goldandlaborPurity18kt"
                    showTitle={false}
                    title=""
                    onChange={(e) => {
                      handleChangeTable(e.target.name, e.target.value);
                    }}
                  /> */}
                </div>
              </td>
              <td>
                <Select
                  options={["Yes", "No"]}
                  value={mou?.goldandlaborPurity18kt || ""}
                  name="goldandlaborPurity18kt"
                  showTitle={false}
                  title=""
                  onChange={(e) => {
                    handleChangeTable(e.target.name, e.target.value);
                  }}
                />
                {/* <span>
                  <Select
                    options={[]}
                    value={mou?.goldAndLabor_Purity || ""}
                    name="yesNo"
                    showTitle={false}
                    title=""
                    onChange={(e) => {
                      handleChangeTable("goldAndLabor_Purity", e.target.value);
                    }}
                  />
                </span> */}
              </td>
            </tr>

            <tr>
              <td>Diamond</td>
              <td>
                <span>
                  <Select
                    options={[]}
                    name="paymentTerms"
                    value={mou?.diamondPaymentTerms || ""}
                    showTitle={false}
                    title=""
                    onChange={(e) => {
                      handleChangeTable("diamondPaymentTerms", e.target.value);
                    }}
                  />
                </span>
              </td>
              <td>
                <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <span>14kt</span>
                  <span>
                    <Select
                      name="yesNo"
                      value={mou?.diamond_Purity || ""}
                      showTitle={false}
                      title=""
                      onChange={(e) => {
                        handleChangeTable("diamond_Purity", e.target.value);
                      }}
                    />
                  </span>
                  {/* <Select
                    value={mou?.goldandlaborPurity14kt || ""}
                    name="goldandlaborPurity14kt"
                    showTitle={false}
                    title=""
                    onChange={(e) => {
                      handleChangeTable(e.target.name, e.target.value);
                    }}
                  /> */}
                </div>
              </td>
              <td>
                <Select
                  value={mou?.goldandlaborPurity14kt || ""}
                  name="goldandlaborPurity14kt"
                  showTitle={false}
                  title=""
                  onChange={(e) => {
                    handleChangeTable(e.target.name, e.target.value);
                  }}
                />

                {/* <span>
                  <Select
                    name="yesNo"
                    value={mou?.diamond_Purity || ""}
                    showTitle={false}
                    title=""
                    onChange={(e) => {
                      handleChangeTable("diamond_Purity", e.target.value);
                    }}
                  />
                </span> */}
              </td>
            </tr>

            <tr className={styles.particlar}>
              <td style={{ textAlign: "left" }} colSpan={5}>
                * Any new PD development would be charged seperately according to design
              </td>
            </tr>
            <tr className={styles.particlar}>
              <td style={{ textAlign: "left" }} colSpan={5}>
                * Colorstone rates are subject to the quality used needs to be finalised at the time of placing order
              </td>
            </tr>
            <tr className={styles.particlar}>
              <td style={{ textAlign: "left" }} colSpan={5}>
                * coloured Rhodium & Ceramic charges will be charged seperately on case to case basis
              </td>
            </tr>
            <tr className={styles.particlar}>
              <td style={{ textAlign: "left" }} colSpan={5}>
                * Any Changes in this MOU would require prior approval from both parties
              </td>
            </tr>
          </table>
        </div>

        <div style={{ width: "100%" }}>
          <table style={{ fontSize: "10px", width: "100%" }} className={styles.timelineTable}>
            <tr>
              <th colSpan={5}>PRODUCT MANUFACTURING TIMELINE (Based on Working Days)</th>
            </tr>
            <tr>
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

            <tr>
              <td rowSpan={2}>3</td>
              <td style={{ textAlign: "left", paddingLeft: "10px" }}>LIGHT WT GENERIC DESIGN</td>

              <td rowSpan={2}>20 Days</td>
              <td rowSpan={2}>15 Days</td>
              <td rowSpan={2}>25 Days</td>
            </tr>
            <tr>
              <td style={{ textAlign: "left", paddingLeft: "10px" }}>NON OPENABLE BANGLES</td>
            </tr>
          </table>
        </div>

        <div style={{ width: "80%" }}>
          <table style={{ width: "100%" }} className={styles.info}>
            <tr>
              <td style={{ fontSize: "1rem", fontWeight: "600", textAlign: "left" }}>Please Note :</td>
            </tr>
            <tr>
              <td style={{ textAlign: "left", paddingLeft: "10px" }}>1. These dates include certification. In case there's no certification, we can reduce 5 days in the above mentioned timeline.</td>
            </tr>
            <tr>
              <td style={{ textAlign: "left", paddingLeft: "10px" }}>2. Number of days will be counted as per WORKING DAYS</td>
            </tr>
            <tr>
              <td style={{ textAlign: "left", paddingLeft: "10px" }}>3. Exceptions can be made on case to case basis factoring in our floor situation</td>
            </tr>
            <tr>
              <td style={{ textAlign: "left", paddingLeft: "10px" }}>
                4. If the client wants all the delivery in one part then delivery would be done in maximum number of days applicable in that slab
              </td>
            </tr>
          </table>
        </div>
        <div className={styles.log} style={{ textAlign: "center", marginTop: "10px", borderTop: "1px solid gold ", paddingTop: "10px", maxWidth: "100%", marginBottom: "10px" }}>
          {logs?.length > 0 ? (
            <div style={{ overflowX: "auto" }}>
              <table className={styles.table}>
                <thead>
                  <tr className={styles.tableRow}>
                    <th>Updated By</th>
                    <th>Client</th>
                    <th>Updated At</th>
                    <th>View</th>
                  </tr>
                </thead>
                <tbody>
                  {logs?.map((log, index) => {
                    return (
                      <tr key={index} className={styles.tableRow}>
                        <td>{log?.userId?.name}</td>
                        <td>{log?.clientId.companyName}</td>
                        <td>{formatDateTime(log?.updatedAt)}</td>
                        <td onClick={() => handleView(index, log)} style={{ cursor: "pointer" }}>
                          View
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p>No Logs Available</p>
          )}
        </div>
      </div>
      {/* /// */}
    </div>
  );
}

export default NewMou;
