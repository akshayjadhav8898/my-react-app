"use client";
import { BsSave } from "react-icons/bs";
function Save({ style, onClick, title = "Save" }) {
    return (
        <span style={{ cursor: "pointer", fontSize: "12px", color: "var(--gold)", alignItems: "center", display: "flex", gap: "5px", height: "100%", ...style }} onClick={onClick}>
            <BsSave size={13} /> {title}
        </span>
    );
}

export default Save;
