import React, { useContext } from "react";
import DataTable from "../DataTable/DataTable";
import Link from "next/link";
import { IoClose } from "react-icons/io5";
import { Context } from "@/store/store";

function VisitingCards({ data = {}, setRecord, record }) {
  const { permissonArr } = useContext(Context);
  function handleDelete(rec) {
    try {
      const deltedData = data?.filter((vCard, ind) => {
        return vCard?.fileName !== rec?.fileName;
      });
      setRecord((prev) => ({ ...prev, visitingCards: deltedData }));
    } catch (e) {
      console.log(e);
    }
  }
  return (
    <div>
      {data?.length > 0 && (
        <>
          <h1 style={{ margin: "0.5rem" }}>Visiting Cards</h1>
          <table>
            <thead>
              <tr>
                {Boolean(permissonArr[3]) && <th>Action</th>}
                <th>Card Name</th>
                <th>View</th>
              </tr>
            </thead>
            <tbody>
              {data?.map((card, ind) => {
                return (
                  <tr key={card + ind}>
                    {Boolean(permissonArr[3]) && (
                      <td>
                        <IoClose
                          size={15}
                          color="#ff0000d2"
                          style={{ cursor: "pointer" }}
                          onClick={() => {
                            handleDelete(card);
                          }}
                        />
                      </td>
                    )}
                    <td>{card?.name}</td>
                    <td key={ind}>
                      <Link href={`https://umaapi.theofficeapps.com/files/${card?.fileName}`} target="_blank">
                        View
                      </Link>
                      {/* <Link href={`http://localhost:3035//files/${card?.fileName}`} target="_blank">
                        View
                      </Link> */}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

export default VisitingCards;
