"use client";
import { RiDeleteBin5Fill } from "react-icons/ri";
function Delete({ style, onClick }) {
    return (
        <span style={{ cursor: "pointer", fontSize: "12px", color: "var(--gold)", alignItems: "center", display: "flex", gap: "2px", height: "100%", ...style }} onClick={onClick}>
            <RiDeleteBin5Fill size={13} /> Delete
        </span>
    );
}

export default Delete;
