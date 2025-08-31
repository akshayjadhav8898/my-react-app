import React from "react";
import { BiLeftArrow, BiRightArrow } from "react-icons/bi";

function Pagination({ totalClients, page = 1, handleClick }) {
  return (
    <div>
      {totalClients > 20 && (
        <div style={{ cursor: "pointer", display: "flex", gap: "0.5rem" }}>
          {/* Left Arrow - Show only if page > 1 */}
          {<BiLeftArrow onClick={() => handleClick("dec")} size={15} color="rgba(191, 159, 101, 1)" />}

          {/* Right Arrow - Show only if there are more pages */}
          {<BiRightArrow onClick={() => handleClick("inc")} size={15} color="rgba(191, 159, 101, 1)" />}
        </div>
      )}
    </div>
  );
}

export default Pagination;
