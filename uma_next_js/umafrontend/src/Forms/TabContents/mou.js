import { BsPrinter, BsSave } from "react-icons/bs";
import styles from "./../style.module.css";
import { useReactToPrint } from "react-to-print";
import Add from "@/component/AddItem/Add";
import Input from "@/component/Input/Input";
import { useContext, useEffect, useRef, useState } from "react";
import Select from "@/component/Select/Select";
import { IoClose } from "react-icons/io5";
import { Context } from "@/store/store";
import { axios_ } from "@/axios";
import Modal from "@/component/Modal/Modal";
import Button from "@/component/Button/Button";
import { AiFillDelete } from "react-icons/ai";
import { BiPencil } from "react-icons/bi";
import ColourStone from "./ColourStone";
import { dateFormat, formatDateTime, hasBtnAccess, hasPermission } from "@/util";
import DiamondTable from "@/component/DiamondTable/DiamondTable";
import MOUPrintPdf from "./MOUPrintPdf";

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
let minLabouroptions = ["BELOW 1GMS", "BELOW 1.5GMS", "BELOW 2GMS", "BELOW 2.5GMS", "BELOW 3GMS"];
let shippingChargeOptions = [
  { value: "BY PARTY", text: "BY PARTY" },
  { value: "BY CLIENT", text: "BY CLIENT" },
  { value: "BY UMA ORNAMENTS", text: "BY UMA ORNAMENTS" },
];
let mouTableRow = [
  ["Round", "-2", "0.002-0.010"],
  ["Round", "+2-8", "0.011-0.069"],
  ["Round", "+8-11", "0.070-0.086"],
  ["Round", "+11-14", "0.070-0.086"], //   "Round_+8_0_070-0_086_IJ_SI",
  ["Round", "+14", "0.139-0.178"], //   "Round_+8_0_070-0_086_IJ_SI",
  ["Round", "1/5", "0.179-0.228"], //   "Round_+8_0_070-0_086_IJ_SI",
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
  ["BG", "3-3.5", "N/A"],
];

const colourStoneState = { syntheticColorStone: "", syntheticBeadsL: "", ceramicStone: "", customCut: "", semiPreciousStone: "", labGrown: "", inlay: "", navratan: "" };
const labourChargArr = [
  { title: "REGULAR", name: "regLabour", n_name: "reg_Min_Labour", w_name: "regularWaste" },
  { title: " EX PRODUCT", name: "exProdLabour", n_name: "exProduct_minLabour", w_name: "exProdWaste" },
  { title: "BABU", name: "babuLabour", n_name: "babul_minLabour", w_name: "babuWaste" },
  { title: "INTERNATIONAL", name: "intLabour", n_name: "int_MinLabour", w_name: "internationalWaste" },
];

let formTablee = [
  [
    "Round_-2_0_002-0_010_IJ_SI",
    "Round_-2_0_002-0_010_HI_SI",
    "Round_-2_0_002-0_010_HI_VS-SI",
    "Round_-2_0_002-0_010_GH_VS-SI",
    "Round_-2_0_002-0_010_GH_VVS-VS",
    "Round_-2_0_002-0_010_FG_VVS-VS",
    "Round_-2_0_002-0_010_FG VVS",
    "Round_-2_0_002-0_010_EF VVS",
    "Round_-2_0_002-0_010_GH_VVS-VS(LC)",
    "Round_-2_0_002-0_010_HI/VVS-VS",
    // "Round_-2_0_002-0_010_GH_VVS-VS_LC__2",
  ],
  [
    "Round_-6_0_011-0_069_IJ_SI",
    "Round_-6_0_011-0_069_HI_SI",
    "Round_-6_0_011-0_069_HI_VS-SI",
    "Round_-6_0_011-0_069_GH_VS-SI",
    "Round_-6_0_011-0_069_GH_VVS-VS",
    "Round_-6_0_011-0_069_FG_VVS-VS",
    "Round_-6_0_011-0_069_FG VVS",
    "Round_-6_0_011-0_069_EF VVS",
    "Round_-6_0_011-0_069_GH_VVS-VS(LC)",
    "Round_-6_0_011-0_069_HI/VVS-VS",
    // "Round_-6_0_011-0_069_GH_VVS-VS_LC__2",
  ],
  [
    "Round_-3_0_070-0_086_IJ_SI",
    "Round_-3_0_070-0_086_HI_SI",
    "Round_-3_0_070-0_086_HI_VS-SI",
    "Round_-3_0_070-0_086_GH_VS-SI",
    "Round_-3_0_070-0_086_GH_VVS-VS",
    "Round_-3_0_070-0_086_FG_VVS-VS",
    "Round_-3_0_070-0_086_FG VVS",
    "Round_-3_0_070-0_086_EF VVS",
    "Round_-3_0_070-0_086_GH_VVS-VS(LC)",
    "Round_-3_0_070-0_086_HI/VVS-VS",
    // "Round_-3_0_070-0_086_GH_VVS-VS_LC__2",
  ],
  //NEW ADDEED
  [
    "Round_+8_0_070-0_086_IJ_SI",
    "Round_+8_0_070-0_086_HI_SI",
    "Round_+8_0_070-0_086_HI_VS-SI",
    "Round_+8_0_070-0_086_GH_VS-SI",
    "Round_+8_0_070-0_086_GH_VVS-VS",
    "Round_+8_0_070-0_086_FG_VVS-VS",
    "Round_+8_0_070-0_086_FG VVS",
    "Round_+8_0_070-0_086_EF VVS",
    "Round_+8_0_070-0_086_GH_VVS-VS(LC)",
    "Round_+8_0_070-0_086_HI/VVS-VS",
    // "Round_-3_0_070-0_086_GH_VVS-VS_LC__2",
  ],
  [
    "MQ_Pear_-7_0_01-0_034_IJ_SI",
    "MQ_Pear_-7_0_01-0_034_HI_SI",
    "MQ_Pear_-7_0_01-0_034_HI_VS-SI",
    "MQ_Pear_-7_0_01-0_034_GH_VS-SI",
    "MQ_Pear_-7_0_01-0_034_GH_VVS-VS",
    "MQ_Pear_-7_0_01-0_034_FG_VVS-VS",
    "MQ_Pear_-7_0_01-0_034_FG VVS",
    "MQ_Pear_-7_0_01-0_034_EF VVS",
    "MQ_Pear_-7_0_01-0_034_GH_VVS-VS(LC)",
    "MQ_Pear_-7_0_01-0_034_GH_HI/VVS-VS",
    // "MQ_Pear_-7_0_01-0_034_GH_VVS-VS_LC__2",
  ],
  [
    "MQ_Pear_7_0_035-0_059_IJ_SI",
    "MQ_Pear_7_0_035-0_059_HI_SI",
    "MQ_Pear_7_0_035-0_059_HI_VS-SI",
    "MQ_Pear_7_0_035-0_059_GH_VS-SI",
    "MQ_Pear_7_0_035-0_059_GH_VVS-VS",
    "MQ_Pear_7_0_035-0_059_FG_VVS-VS",
    "MQ_Pear_7_0_035-0_059_FG VVS",
    "MQ_Pear_7_0_035-0_059_EF VVS",
    "MQ_Pear_7_0_035-0_059_GH_VVS-VS(LC)",
    "MQ_Pear_7_0_035-0_059_HI/VVS-VS",
    // "MQ_Pear_7_0_035-0_059_GH_VVS-VS_LC__2",
  ],
  [
    "MQ_Pear_1_10_0_06-0_11_IJ_SI",
    "MQ_Pear_1_10_0_06-0_11_HI_SI",
    "MQ_Pear_1_10_0_06-0_11_HI_VS-SI",
    "MQ_Pear_1_10_0_06-0_11_GH_VS-SI",
    "MQ_Pear_1_10_0_06-0_11_GH_VVS-VS",
    "MQ_Pear_1_10_0_06-0_11_FG_VVS-VS",
    "MQ_Pear_1_10_0_06-0_11_FG VVS",
    "MQ_Pear_1_10_0_06-0_11_EF VVS",
    "MQ_Pear_1_10_0_06-0_11_GH_VVS-VS(LC)",
    "MQ_Pear_1_10_0_06-0_11_HI/VVS-VS",
    // "MQ_Pear_1_10_0_06-0_11_GH_VVS-VS_LC__2",
  ],
  [
    "MQ_Pear_1_6_0_12-0_15_IJ_SI",
    "MQ_Pear_1_6_0_12-0_15_HI_SI",
    "MQ_Pear_1_6_0_12-0_15_HI_VS-SI",
    "MQ_Pear_1_6_0_12-0_15_GH_VS-SI",
    "MQ_Pear_1_6_0_12-0_15_GH_VVS-VS",
    "MQ_Pear_1_6_0_12-0_15_FG_VVS-VS",
    "MQ_Pear_1_6_0_12-0_15_FG VVS",
    "MQ_Pear_1_6_0_12-0_15_EF VVS",
    "MQ_Pear_1_6_0_12-0_15_GH_VVS-VS(LC)",
    "MQ_Pear_1_6_0_12-0_15_HI/VVS-VS",
    // "MQ_Pear_1_6_0_12-0_15_GH_VVS-VS_LC__2",
  ],
  [
    "MQ_Pear_1_5_0_16-0_20_IJ_SI",
    "MQ_Pear_1_5_0_16-0_20_HI_SI",
    "MQ_Pear_1_5_0_16-0_20_HI_VS-SI",
    "MQ_Pear_1_5_0_16-0_20_GH_VS-SI",
    "MQ_Pear_1_5_0_16-0_20_GH_VVS-VS",
    "MQ_Pear_1_5_0_16-0_20_FG_VVS-VS",
    "MQ_Pear_1_5_0_16-0_20_FG VVS",
    "MQ_Pear_1_5_0_16-0_20_EF_VVS",
    "MQ_Pear_1_5_0_16-0_20_GH_VVS-VS(LC)",
    "MQ_Pear_1_5_0_16-0_20_HI/VVS-VS",
    // "MQ_Pear_1_5_0_16-0_20_GH_VVS-VS_LC__2",
  ],
  [
    "MQ_Pear_1_4_0_21-0_25_IJ_SI",
    "MQ_Pear_1_4_0_21-0_25_HI_SI",
    "MQ_Pear_1_4_0_21-0_25_HI_VS-SI",
    "MQ_Pear_1_4_0_21-0_25_GH_VS-SI",
    "MQ_Pear_1_4_0_21-0_25_GH_VVS-VS",
    "MQ_Pear_1_4_0_21-0_25_FG_VVS-VS",
    "MQ_Pear_1_4_0_21-0_25_FG_VVS",
    "MQ_Pear_1_4_0_21-0_25_EF_VVS",
    "MQ_Pear_1_4_0_21-0_25_GH_VVS-VS(LC)",
    "MQ_Pear_1_4_0_21-0_25_HI/VVS-VS",
    // "MQ_Pear_1_4_0_21-0_25_GH_VVS-VS_LC__2",
  ],
  [
    "MQ_Pear_1_3_0_26-0_33_IJ_SI",
    "MQ_Pear_1_3_0_26-0_33_HI_SI",
    "MQ_Pear_1_3_0_26-0_33_HI_VS-SI",
    "MQ_Pear_1_3_0_26-0_33_GH_VS-SI",
    "MQ_Pear_1_3_0_26-0_33_GH_VVS-VS",
    "MQ_Pear_1_3_0_26-0_33_FG_VVS-VS",
    "MQ_Pear_1_3_0_26-0_33_FG_VVS",
    "MQ_Pear_1_3_0_26-0_33_EF_VVS",
    "MQ_Pear_1_3_0_26-0_33_GH_VVS-VS(LC)",
    "MQ_Pear_1_3_0_26-0_33_HI/VVS-VS",
    // "MQ_Pear_1_3_0_26-0_33_GH_VVS-VS_LC__2",
  ],
  [
    "BG_-2_N_A_IJ_SI",
    "BG_-2_N_A_HI_SI",
    "BG_-2_N_A_HI_VS-SI",
    "BG_-2_N_A_GH_VS-SI",
    "BG_-2_N_A_GH_VVS-VS",
    "BG_-2_N_A_FG_VVS-VS",
    "BG_-2_N_A_FG_VVS",
    "BG_-2_N_A_EF_VVS",
    "BG_-2_N_A_GH_VVS-VS(LC)",
    "BG_-2_N_A_GH_HI/VVS-VS",
    // "BG_-2_N_A_GH_VVS-VS_LC__2",
  ],
  [
    "BG_2-2_5_N_A_IJ_SI",
    "BG_2-2_5_N_A_HI_SI",
    "BG_2-2_5_N_A_HI_VS-SI",
    "BG_2-2_5_N_A_GH_VS-SI",
    "BG_2-2_5_N_A_GH_VVS-VS",
    "BG_2-2_5_N_A_FG_VVS-VS",
    "BG_2-2_5_N_A_FG_VVS",
    "BG_2-2_5_N_A_EF_VVS",
    "BG_2-2_5_N_A_GH_VVS-VS(LC)",
    "BG_2-2_5_N_A_GH_HI/VVS-VS",
    // "BG_2-2_5_N_A_GH_VVS-VS_LC__2",
  ],
  [
    "BG_2_5-3_N_A_IJ_SI",
    "BG_2_5-3_N_A_HI_SI",
    "BG_2_5-3_N_A_HI_VS-SI",
    "BG_2_5-3_N_A_GH_VS-SI",
    "BG_2_5-3_N_A_GH_VVS-VS",
    "BG_2_5-3_N_A_FG_VVS-VS",
    "BG_2_5-3_N_A_FG_VVS",
    "BG_2_5-3_N_A_EF_VVS",
    "BG_2_5-3_N_A_GH_VVS-VS(LC)",
    "BG_2_5-3_N_A_GH_HI/VVS-VS",
    // "BG_2_5-3_N_A_GH_VVS-VS_LC__2",
  ],
];
//IJ/VS-SI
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

    "Round__-2__0#002-0#010_GH_S12_I1",
    "Round__-2__0#002-0#010__FG_VS",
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

    "Round__+2-8__0#011-0#069__GH_S12_I1",
    "Round__+2-8__0#011-0#069__FG_VS",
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

    "Round__+8-11__0#070-0#086__GH_S12_I2",
    "Round__+8-11__0#070-0#086__FG_VS",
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

    "Round__+11-12__0#070-0#086__GH_S12_I1",
    "Round__+11-12__0#070-0#086__FG_VS",
  ],

  [
    "Round__+14__0#139-0#178__IJ_SI",
    "Round__+14__0#139-0#178__HI_SI",
    "Round__+14__0#139-0#178__HI_VS-SI",
    "Round__+14__0#139-0#178__GH_VS-SI",
    "Round__+14__0#139-0#178__GH_VVS-VS",
    "Round__+14__0#139-0#178__FG_VVS-VS",
    "Round__+14__0#139-0#178__FG_VVS",
    "Round__+14__0#139-0#178__EF_VVS",
    "Round__+14__0#139-0#178__GH_VVS-VS(LC)",
    "Round__+14__0#139-0#178__HI_VVS-VS",
    "Round__+14__0#139-0#178__IJ_VS-SI",

    "Round__+14__0#139-0#178__EF_VVS_A",
    "Round__+14__0#139-0#178__EF_VVS_AA",
    "Round__+14__0#139-0#178__EF_VVS_AAA",

    "Round__+14__0#139-0#178__GH_S12_I1",
    "Round__+14__0#139-0#178__FG_VS",
  ],
  [
    "Round__1/5__0#179-0#228__IJ_SI",
    "Round__1/5__0#179-0#228__HI_SI",
    "Round__1/5__0#179-0#228__HI_VS-SI",
    "Round__1/5__0#179-0#228__GH_VS-SI",
    "Round__1/5__0#179-0#228__GH_VVS-VS",
    "Round__1/5__0#179-0#228__FG_VVS-VS",
    "Round__1/5__0#179-0#228__FG_VVS",
    "Round__1/5__0#179-0#228__EF_VVS",
    "Round__1/5__0#179-0#228__GH_VVS-VS(LC)",
    "Round__1/5__0#179-0#228__HI_VVS-VS",
    "Round__1/5__0#179-0#228__IJ_VS-SI",

    "Round__1/5__0#179-0#228__EF_VVS_A",
    "Round__1/5__0#179-0#228__EF_VVS_AA",
    "Round__1/5__0#179-0#228__EF_VVS_AAA",

    "Round__1/5__0#179-0#228__GH_S12_I1",
    "Round__1/5__0#179-0#228__FG_VS",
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

    "MQ_Pear__-7__0#01-0#034__GH_S12_I1",
    "MQ_Pear__-7__0#01-0#034__FG_VS",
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

    "MQ_Pear__+7__0#035-0#059__GH_S12_I2",
    "MQ_Pear__+7__0#035-0#059__FG_VS",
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

    "MQ_Pear__1/10__0#06-0#11__GH_S12_SI",
    "MQ_Pear__1/10__0#06-0#11__FG_VS",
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

    "MQ_Pear__1/6__0#12-0#15__GH_S12_I2",
    "MQ_Pear__1/6__0#12-0#15__FG_VS",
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

    "MQ_Pear__1/5__0#16-0#20__GH_S12_I2",
    "MQ_Pear__1/5__0#16-0#20__FG_VS",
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

    "MQ_Pear__1/4__0#21-0#25__EF_VVS_GH_S12_I2",
    "MQ_Pear__1/4__0#21-0#25__FG_VS",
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

    "MQ_Pear__1/3__0#26-0#33__GH_S12_I2",
    "MQ_Pear__1/3__0#26-0#33__FG_VS",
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

    "BG__-2__N/A__EF_GH_S12_I1",
    "BG__-2__N/A__FG_VS",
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

    "BG__2-2#5__N/A__GH_S12_I2",
    "BG__2-2#5__N/A__FG_VS",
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

    "BG__2#5-3__N/A__GH_S12_I2",
    "BG__2#5-3__N/A__FG_VS",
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

    "BG__3-3#5__N/A__EF_GH_S12_I2",
    "BG__3-3#5__N/A__FG_VS",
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

function Mou({ record }) {
  const { showMessage, user, formateDateTimeIST, permissonArr, setSelectedMou } = useContext(Context);
  const [mou, setMou] = useState();
  const [returnPolicy, setReturnPolicy] = useState([{ ...returnPolicyTemplate }]);
  const [colourStoneRate, setColourStoneRate] = useState({});
  const [logs, setLogs] = useState([]);
  const [instructions, setInstructions] = useState([]);
  const [notes, setNotes] = useState([]);
  const [showModal, setShoeModal] = useState(false);
  const [title, setTitle] = useState("");
  const [insRecord, setInstructionRecord] = useState(null);
  const [edit, setEdit] = useState(false);
  const [isNoteSelected, setIsNoteSelected] = useState(false);
  // const [labourCharges, setLabourCharges] = useState({});
  const [labourCharges, setLabourCharges] = useState([]);
  const [visibleColumns, setVisibleColumns] = useState([]);
  const { clientTabPermissions, setClientTabPermissions } = useContext(Context);
  const [otherCharges, setOtherCharges] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showLabourAddModal, setshowLabourAddModal] = useState(false);
  const [addOtherChargeField, setAddOtherChargField] = useState({});
  const [addLabourCharge, setAddLabourCharege] = useState({});
  const [isPrintEnabled, setIsPrintEnabled] = useState(false);
  const [colourStone, setcolourStone] = useState([]);

  console.log("permission Arr", permissonArr);

  const mouRef = useRef(null);
  const handleAfterPrint = () => {
    setIsPrintEnabled(false);
  };

  const handlePrint = useReactToPrint({
    content: () => mouRef.current,
    onAfterPrint: handleAfterPrint,
    documentTitle: `${record?.companyName}_Mou`,
  });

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
    { key: "HI/VVS-VS", label: "HI/VVS-VS" }, //
    { key: "IJ/VS-SI", label: "IJ/VS-SI" }, //
    // New
    { key: "EF VVS | A", label: "EF VVS | A" },
    { key: "EF VVS | AA", label: "EF VVS | AA" },
    { key: "EF VVS | AAA", label: "EF VVS | AAA" },

    { key: "GH S12 I1", label: "GH S12 I1" },
    // { key: "IJ VS SI", label: "IJ VS SI" },
    { key: "FG VS", label: "FG VS" },
  ];

  const clientId = record?._id;

  useEffect(() => {}, [instructions]);

  useEffect(() => {
    getMou();
    getLogs();
    getInstructions();
    getNotes();
    getColourStone();
  }, [record]);

  async function handleNote() {
    setShoeModal(true);
    setIsNoteSelected(true);
  }

  async function getInstructions() {
    try {
      const res = await axios_.post("client/getInstructions");
      if (res.status == 200) {
        setInstructions(res?.data?.data);
      }
    } catch (e) {
      console.log;
    }
  }
  async function getNotes() {
    try {
      const res = await axios_.post("client/getNotes");
      if (res.status == 200) {
        setNotes(res?.data?.data);
      }
    } catch (e) {
      console.log(e);
    }
  }
  async function getColourStone() {
    try {
      const res = await axios_.post("client/getColourStone", { id: record._id });
      if (res.status === 200 && res?.data?.data?.fields?.length > 0) {
        setcolourStone(res?.data?.data?.fields);
        // setColourStoneRecord(res?.data?.data);
      } else {
        setcolourStone([
          { title: "SYNTHETIC COLORSTONES (ALL COLORS)", name: "syntheticColorStone" },
          { title: "SYNTHETIC BEADS & MALA", name: "syntheticBeadsL" },
          { title: "CERAMIC STONES", name: "ceramicStone" },
          { title: "CUSTOM CUT", name: "customCut" },
          { title: "SEMI PRECIOUS STONES", name: "semiPreciousStone" },
          { title: "LAB GROWN (NANO) (ALL COLORS)", name: "labGrown" },
          { title: "INLAY", name: "inlay" },
          { title: "NAVRATAN", name: "navratan" },
        ]);
      }
    } catch (e) {
      console.log(e);
    }
  }

  async function handleInsturctionSubmit() {
    setShoeModal(true);
    setInstructionRecord("");
  }
  async function handleInstructionDelete(record) {
    try {
      if (record?._id) {
        let res = await axios_.post("client/deleteInstruction", { id: record?._id });
        if (res.status === 200) {
          setInstructions((prev) => {
            let arr = [...prev];
            let filtered = arr.filter((ele) => ele?._id !== record?._id);
            return filtered;
          });
          showMessage("Instruction Deleted successfull", true);
        }
      } else {
        // getInstructions();
        showMessage("Failed try again", false);
      }
    } catch (e) {
      console.log(e);
    }
  }
  async function handleNoteDelete(record) {
    try {
      if (record?._id) {
        let res = await axios_.post("client/deleteNote", { id: record?._id });
        if (res.status === 200) {
          setNotes((prev) => {
            let arr = [...prev];
            let filtered = arr.filter((ele) => ele?._id !== record?._id);
            return filtered;
          });
          showMessage("Note Deleted successfull", true);
        }
      } else {
        getNotes();
        showMessage("Failed try again", false);
      }
    } catch (e) {
      console.log(e);
    }
  }
  function handleInstructionUpdate(record, action) {
    if (action) {
      setIsNoteSelected(true);
    }
    setEdit(true);
    setShoeModal(true);
    setTitle(record?.title);
    setInstructionRecord(record);
  }
  async function updateInstruction() {
    try {
      if (isNoteSelected) {
        if (edit) {
          let res = await axios_.post("client/updateNote", { id: insRecord?._id, data: title });
          if (res.status == 200) {
            setShoeModal(false);
            let filterIns = notes.filter((ins) => ins?._id !== insRecord?._id);
            setNotes([...filterIns, { title }]);
            setTitle("");
            setEdit(false);
            showMessage("Note updated", true);
            setIsNoteSelected(false);
          } else {
            showMessage("Eror while updating Note", false);
            showModal(false);
            setIsNoteSelected(false);
          }
        } else {
          const res = await axios_.post("client/createNote", { title });
          if (res.status == 200) {
            setTitle("");
            setNotes((prev) => {
              let ins = [...prev, { title: title }];
              return ins;
            });
            setShoeModal(false);
            showMessage("unable to create Note, Try again", false);
            setShoeModal(false);
            setIsNoteSelected(false);
            showMessage("Note created successfully", true);
          } else {
          }
        }
      } else {
        if (edit) {
          let res = await axios_.post("client/updateInstruction", { id: insRecord?._id, data: title });
          if (res.status == 200) {
            setShoeModal(false);
            let filterIns = instructions.filter((ins) => ins?._id !== insRecord?._id);
            setInstructions([...filterIns, { title }]);
            setTitle("");
            setEdit(false);
            showMessage("Instruction updated", true);
          } else {
            showMessage("Eror while updating Instruction", false);
            showModal(false);
          }
        } else {
          setShoeModal(true);
          const res = await axios_.post("client/createInstructions", { title });
          if (res.status == 200) {
            setShoeModal(false);
            setTitle("");
            setInstructions((prev) => {
              let ins = [...prev, { title: title }];
              return ins;
            });
            showMessage("Instruction created Successfully", true);
          } else {
            showMessage("unable to create instruction, Try again", false);
            setShoeModal(false);
          }
        }
      }
    } catch (e) {
      console.log(e);
    }
  }
  async function getLogs() {
    try {
      const logData = await axios_.post("/client/getMouLogs", { clientId });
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
    const mouData = await axios_.post("/client/getMou", { clientId });

    if (mouData.status === 200) {
      const mou = mouData.data.data[0] || [];
      const resturnPolicy = mouData?.data?.data[0]?.returnPolicy || [];
      setReturnPolicy(resturnPolicy);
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

      let res = await axios_.post("/client/saveMou", { mou: newMou, returnPolicy, clientId, userId, recordId, colourStoneRate, labourCharges, visibleColumns });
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
      showMessage("Logs successfully reflected in the MOU table.", true);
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

  async function handleEnableMouClick(e) {
    const { name, value, checked } = e.target;
    let show = checked ? 1 : 0;
    setClientTabPermissions((prev) => {
      let obj = { ...prev };
      obj.View[3] = show;
      return obj;
    });
  }
  // function handleWastageChange(e) {
  //   const { value } = e.target;
  //   setMou((prev) => ({ ...prev, wastage }));
  // }

  function AddOtherCharges() {
    if (Object.keys(addOtherChargeField).length > 0) {
      // setMou((prev) => ({ ...prev, otherChargesFields: [...otherCharges, addOtherChargeField] }));
      setOtherCharges((prev) => [...prev, addOtherChargeField]);
      setAddOtherChargField("");
      setShowAddModal(false);
    }
  }
  function handleChangeOtherCharges(name, value, index) {
    let obj = [...otherCharges];
    obj[index].value = value;
    setOtherCharges(obj);
  }
  async function handleOCDelete(record) {
    try {
      if (!record?._id) {
        showMessage("Please save the other field first to delete", false);
      } else {
        const res = await axios_.post("client/deleteChargeField", { mouId: mou?._id, chargeId: record?._id });
        if (res.status === 200) {
          setOtherCharges(res?.data?.data?.otherChargesFields);
          showMessage("Other charge field deleted", true);
        }
      }
    } catch (e) {
      console.log(e);
    }
  }

  function handleLabourChange(e) {
    const { value } = e.target;
    setAddLabourCharege({ title: e.target.value, name: "", n_name: "", w_name: "" });
  }
  function addLabourChargeFields() {
    setLabourCharges((prev) => [...prev, addLabourCharge]);
    setAddLabourCharege({});
    setshowLabourAddModal(false);
  }
  function handleLbourChange(name, value, index) {
    let updatedLabCharge = [...labourCharges];
    updatedLabCharge[index][name] = value;
    setLabourCharges(updatedLabCharge);
  }
  async function handleLabourFieldDelete(record) {
    try {
      if (!record?._id) {
        showMessage("Please save the other field first to delete", false);
      } else {
        const res = await axios_.post("client/deleteLabourField", { mouId: mou?._id, labourId: record?._id });
        if (res.status === 200) {
          setLabourCharges(res?.data?.data?.labourCharge);
          showMessage("Field deleted", true);
        }
      }
    } catch (e) {
      console.log(e);
    }
  }

  function handlePrintFuntion() {
    setIsPrintEnabled(true);
    handlePrint();
  }

  return (
    <div style={{ display: "flex", flexDirection: "column" }} className={styles.print_section}>
      {/* For printing */}
      <Modal visible={showModal} maxWidth="30%" minHeight="32%" title="Add Instructions/Note.." onClose={() => setShoeModal(false)}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", marginTop: "2rem" }}>
          <Input title="Enter instruction / Note" name="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} showTitle={true} />
          <Button title="Submit" onClick={updateInstruction} />
        </div>
      </Modal>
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

      <div className={styles.printBtn}>
        <div>
          <p>Date: {dateFormat(mou?.updatedAt) || dateFormat(mou?.createdAt)}</p>
        </div>

        <div className={styles.button}>
          {/* <div className={styles.newmouToggle} style={{ display: "flex", alignItems: "center", cursor: "pointer" }} onClick={handleEnableMouClick}>
            <p>Enable JobWork Mou</p>
            <input type="checkbox" checked={clientTabPermissions?.View[3] === 1 ? true : false} />
          </div> */}

          {hasBtnAccess("print", user?.btnPermissions) && <BsPrinter title="Print" size={20} style={{ cursor: "pointer", color: "var(--gold)" }} onClick={handlePrintFuntion} />}
          {hasPermission(permissonArr, "Create_Update") && <BsSave title="Save" size={16} style={{ cursor: "pointer", color: "var(--gold)" }} onClick={() => handleSaveMou()} />}
        </div>
        {/* <MdMail title="Mail" size={20} style={{ cursor: "pointer", color: "var(--gold)" }} /> */}
      </div>

      <div className={styles.img} style={{ textAlign: "center", marginBottom: "1rem" }}>
        <img src="https://www.umaornaments.com/images/logo.png" />
        <p>Client Name: {record?.companyName}</p>
        <p>Date: {dateFormat(mou?.updatedAt) || dateFormat(mou?.createdAt)}</p>
      </div>

      <div className={styles.mouTable} style={{ maxHeight: "40rem" }}>
        <div style={{ marginBottom: "10px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" }} className={styles.selectCol}>
          <strong style={{ whiteSpace: "nowrap" }}>Select Columns:</strong>
          {allColumns.map((col) => (
            <label key={col.key} style={{ cursor: "pointer" }}>
              <input type="checkbox" checked={visibleColumns?.includes(col.key)} onChange={() => toggleColumn(col.key)} style={{ cursor: "pointer", marginRight: "4px" }} />
              {col.label}
            </label>
          ))}
        </div>

        <DiamondTable mouTableRow={mouTableRow} formTable={formTable} mou={mou} handleChangeTable={handleChangeTable} visibleColumns={visibleColumns} setVisibleColumns={setVisibleColumns} />

        <Input
          type="text"
          name="mouRemark"
          title="Remark"
          value={mou?.mouRemark || ""}
          onChange={(e) => {
            handleChangeTable("mouRemark", e.target.value);
          }}
          style={{ width: "40rem" }}
        />

        {/* COLOURSTONE AND LABOUR RATES */}
        <div className={styles.mouTable} style={{ width: "100%", display: "flex", gap: "2rem", marginTop: "1rem" }}>
          <ColourStone colourStoneRate={colourStoneRate} handleColurStone={handleColurStone} isPrintEnabled={isPrintEnabled} record={record} mouRef={mouRef} />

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
                  {/* <Select showTitle={false} /> */}
                  <p className={styles.printOnly}>{mou?.wastage || ""}</p>
                  <select
                    value={mou?.wastage || ""}
                    onChange={(e) => {
                      handleChangeTable("wastage", e.target.value);
                    }}
                    name="wastage"
                    className={styles.noPrint}
                    style={{ marginTop: "4px", width: "60%", padding: "0.3rem", outline: "none", border: "none" }}
                  >
                    <option>Select</option>;
                    {wastageOptions?.map((opt, ind) => {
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
                <th>
                  MINIMUM LABOUR
                  <br />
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
                  <span className={styles.text}>Return Policy</span>
                  <span className={styles.addBtn}>
                    <Add onClick={addNewReturnPolicy} />
                  </span>
                </span>
              </th>
            </tr>
            <tr>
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
              {/* <th>Delivery Timeline</th> */}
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
                <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <span>Tounch</span>
                  <span>
                    <Select
                      options={["Yes", "No"]}
                      value={mou?.goldandlaborPurity18kt || ""}
                      name="goldandlaborPurity18kt"
                      showTitle={false}
                      title=""
                      onChange={(e) => {
                        handleChangeTable(e.target.name, e.target.value);
                      }}
                      disabled={mou?.goldAndLabor_Purity === "No"}
                    />
                  </span>
                </div>
              </td>
              {/* <td>
                <div style={{ display: "flex" }}>
                  <Select
                    name="deliverytimelinegold"
                    value={mou?.deliverytimelinegold || ""}
                    showTitle={false}
                    title=""
                    onChange={(e) => {
                      handleChangeTable(e.target.name, e.target.value);
                    }}
                  />

                  <Select
                    name={mou?.deliverytimelinegold === "Stock Orders" ? "stockOrder" : "clientOrder"}
                    value={mou?.deliverytimelinegoldPeriod || ""}
                    showTitle={false}
                    title=""
                    onChange={(e) => {
                      handleChangeTable("deliverytimelinegoldPeriod", e.target.value);
                    }}
                  />
                </div>
              </td> */}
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
                </div>
              </td>
              <td>
                <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <span>Tounch</span>
                  <span>
                    <Select
                      value={mou?.goldandlaborPurity14kt || ""}
                      name="goldandlaborPurity14kt"
                      showTitle={false}
                      title=""
                      onChange={(e) => {
                        handleChangeTable(e.target.name, e.target.value);
                      }}
                      disabled={mou?.diamond_Purity == "No"}
                    />
                  </span>
                </div>
              </td>

              {/* <td>
                <div style={{ display: "flex" }}>
                  <Select
                    name="deliverytimelinediamond"
                    value={mou?.deliverytimelinediamond || ""}
                    showTitle={false}
                    title=""
                    onChange={(e) => {
                      handleChangeTable(e.target.name, e.target.value);
                    }}
                  />

                  <Select
                    name={mou?.deliverytimelinediamond === "Stock Orders" ? "stockOrder" : "clientOrder"}
                    value={mou?.deliverytimelineDiamondPeriod || ""}
                    showTitle={false}
                    title=""
                    onChange={(e) => {
                      handleChangeTable("deliverytimelineDiamondPeriod", e.target.value);
                    }}
                  />
                </div>
              </td> */}
            </tr>

            {/* NEED TO DO DYNAMIC */}
            <span className={styles.addIns} style={{ cursor: "pointer", fontWeight: "bold" }} onClick={handleInsturctionSubmit}>
              Add Instruction{" "}
            </span>

            {instructions.length > 0 &&
              instructions.map((inst, ind) => {
                return (
                  <tr key={ind} className={styles.particlar}>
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
          </table>
        </div>

        <div style={{ width: "80%" }}>
          <table style={{ width: "100%" }} className={styles.info}>
            <span className={styles.addIns} style={{ cursor: "pointer", fontWeight: "bold" }} onClick={handleNote}>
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
                    <span className={styles.instruction}>
                      <AiFillDelete size={15} color="red" onClick={() => handleNoteDelete(ele)} />
                      <BiPencil size={15} color="red" onClick={() => handleInstructionUpdate(ele, "Note")} />
                    </span>
                  </tr>
                );
              })}

            {/* <tr>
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
            </tr> */}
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
                        <td>{formatDateTime(log?.createdAt)}</td>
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
      <div className={styles.printPdfContainer} ref={mouRef}>
        <MOUPrintPdf
          record={record}
          returnPolicy={returnPolicy}
          mous={mou}
          mouTableRow={mouTableRow}
          formTable={formTable}
          mou={mou}
          handleChangeTable={handleChangeTable}
          visibleColumns={visibleColumns}
          setVisibleColumns={setVisibleColumns}
          allColumns={allColumns}
          colourStone={colourStone}
          labourCharges={labourCharges}
          otherCharges={otherCharges}
          instructions={instructions}
          notes={notes}
          colourStoneRate={colourStoneRate}
        />
      </div>
    </div>
  );
}

export default Mou;
