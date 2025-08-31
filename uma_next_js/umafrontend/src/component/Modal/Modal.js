import { IoMdClose } from "react-icons/io";
import styles from "./style.module.css";
import { useEffect, useRef } from "react";

export default function Modal({
  visible = false,
  children,
  zindex = 15,
  modalTransaprent = false,
  maxWidth = "70%",
  minHeight,
  showCloseButton = true,
  title = "Add Transaction",
  onClose = (e) => {
    e.preventDefault();
    e.stopPropagation();
  },
  style,
}) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose(event);
      }
    };

    if (visible) {
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [visible, onClose]);
  return (
    <>
      <div
        className={styles.modalContainer}
        style={{
          "--index": zindex,
          display: visible ? "block" : "none",
          backgroundColor: modalTransaprent ? "transparent" : "#00000070",
          cursor: "default",
          ...style,
        }}
        onClick={onClose}
      >
        <div
          className={styles.child}
          style={{ "--maxWidht": maxWidth, minHeight: minHeight, cursor: "default" }}
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          <div className={styles.modalHeader} style={{ cursor: "default" }}>
            <span style={{ width: "100%" }}>{title}</span>
            {showCloseButton && (
              <span style={{ fontSize: "2rem", paddingInline: "10px", cursor: "pointer" }} onClick={onClose}>
                <IoMdClose />
              </span>
            )}
          </div>
          <div style={{ width: "95%", padding: "5px" }}>{children}</div>
        </div>
      </div>
    </>
  );
}
