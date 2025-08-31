"use client";
import { BsPlusCircle } from "react-icons/bs";
function Add({ style, onClick, title = "Add New" }) {
  return (
    <span style={{ cursor: "pointer", fontSize: "12px", color: "var(--gold)", alignItems: "center", display: "flex", gap: "5px", ...style }} onClick={onClick}>
      <BsPlusCircle size={13} /> {title}
    </span>
  );
}

export default Add;
