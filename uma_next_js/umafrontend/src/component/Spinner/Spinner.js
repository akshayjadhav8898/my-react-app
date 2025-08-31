import React from "react";
import "./style.css";

function Spinner() {
  return (
    <div className="load_container" style={{ display: "flex", justifyContent: "center", alignItems: "center", width: "100%", height: "100%" }}>
      <div class="load"></div>
    </div>
  );
}

export default Spinner;
