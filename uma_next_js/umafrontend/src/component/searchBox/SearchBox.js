import React from "react";

function SearchBox({ onChange = () => {} }) {
  return (
    <div style={{ marginTop: "0.4rem", marginRight: "1rem" }}>
      <input type="text" onChange={(e) => onChange(e.target.value)} placeholder="Search..." />
    </div>
  );
}

export default SearchBox;
