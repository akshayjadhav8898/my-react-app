import React, { useContext, useEffect, useRef, useState } from "react";
import { BiLeftArrow, BiPencil, BiRefresh, BiRightArrow } from "react-icons/bi";
import { IoClose } from "react-icons/io5";
import styles from "./style.module.css";
import { camelCaseToEnglish, dateFormat } from "@/util";
import Link from "next/link";
import { FaRegArrowAltCircleDown } from "react-icons/fa";
import FilterModal from "../FilterModal/FilterModal";
import { Context } from "@/store/store";
import { hasPermission } from "@/util";

const colors = { imp: "green", block: "red", visited: "#FFE700" };
function DataTable({
  print = false,
  printCheck = [],
  setPrintCheck = () => {},
  handleCheckBoxChange = () => {},
  data,
  checkedAddress,
  setCheckedAddress,
  getDataFromSheet = () => {},
  handleEdit = () => {},
  handleDelete = () => {},
  handleCheckBox = () => {},
  showOptions = false,
  onRefresh2 = async () => {},
  onRefresh = async () => {},
  itemsPerPage = 50,
  style,
  showButton = false,
  check = false,
  tableName = "",
  setShowFilterModal = () => {},
  showFilterModal = false,
  filter = false,
  visibleColList = [],
  hideColumns = false,
  handleSubmit = () => {},
  selectedTab = [],
  setSelectedTab = () => {},
  orignalData = {},
  scrollbar = "none",
}) {
  const { list, permissions } = data;

  const totalItems = list ? Object.keys(list).length : 0; // key is index of array
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const [refreshing, setRefreshing] = useState(false);
  const [activeCol, setActiveCol] = useState(null);
  const [filterList, setFilterList] = useState([]); //['Existing', 'Prospective', 'OB'] -----
  const { selectedColFilter, setSelectedColFilter, showMessage } = useContext(Context);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [data]);

  const handleChangePage = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setCurrentPage(newPage);
  };

  const getPageItems = () => {
    if (!list) return [];
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return Object.entries(list).slice(start, end);
  };
  // console.log("GetPAGE items", getPageItems());
  async function refreshTable() {
    setRefreshing(true);
    await onRefresh();
    await onRefresh2();
    setRefreshing(false);
  }

  //
  function handleCheckbox(id) {
    setCheckedAddress((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function handleFilter(colName) {
    const filterList = [
      ...new Set(
        orignalData?.list
          ?.map((ele) => {
            return ele[colName];
          })
          .filter((value) => value != undefined && value !== "")
      ),
    ];
    setFilterList(filterList);
    setActiveCol(colName);
    setShowFilterModal((prev) => !prev);
  }

  function showColumn(title = "") {
    return visibleColList?.includes(title);
  }

  function handleClearFilter() {
    setSelectedColFilter({});
    showMessage("Fileter Cleared successfully", true);
  }

  const showFilter = Object.keys(selectedColFilter)?.length > 0;

  return (
    <div style={{ ...style, "--showScroll": scrollbar }}>
      {list && (
        <>
          {/* Pagination Controls */}
          {showOptions && (
            <div
              style={{
                display: "flex",
                gap: "5px",
                alignItems: "center",
                position: "relative",
                height: "0px",
                marginTop: "1rem",
                left: "1rem",
              }}
            >
              {refreshing ? <span className="loader" style={{ height: "5px", width: "5px" }}></span> : <BiRefresh size={20} onClick={refreshTable} style={{ cursor: "pointer" }} />}
              <span className={styles.title}>{`Found ${data?.list?.length} record(s)`}</span>
              {totalPages > 1 && (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-start",
                    alignItems: "center",
                    fontSize: "10px",
                  }}
                >
                  <span onClick={() => handleChangePage(currentPage - 1)} disabled={currentPage === 1} style={{ cursor: "pointer" }}>
                    <BiLeftArrow size={15} color="rgba(191, 159, 101, 1)" />
                  </span>
                  <span style={{ margin: "0 10px" }}>
                    Page {currentPage} of {totalPages}
                  </span>
                  <span onClick={() => handleChangePage(currentPage + 1)} disabled={currentPage === totalPages} style={{ cursor: "pointer" }}>
                    <BiRightArrow size={15} color="rgba(191, 159, 101, 1)" />
                  </span>
                </div>
              )}
              {/* {showButton && (
                <span onClick={() => getDataFromSheet()} style={{ cursor: "pointer" }}>
                  update
                </span>
              )} */}

              {hideColumns && showFilter && (
                <span className={styles.clearFilter} onClick={handleClearFilter}>
                  Clear Filter
                </span>
              )}
            </div>
          )}

          {/*Table Container */}
          <div className={styles.tableContainer}>
            {list?.length > 0 && (
              <table className={styles.table}>
                <thead style={{ position: "relative" }}>
                  <tr style={{ position: "sticky", top: "20" }}>
                    {print && <th>Print</th>}

                    {tableName == "client" && (
                      <>
                        {" "}
                        {(hideColumns ? showColumn("createdAt") : true) && <th>Created At</th>}
                        {(hideColumns ? showColumn("createdBy") : true) && <th>Created By</th>}
                        {(hideColumns ? showColumn("updatedAt") : true) && <th>Updated At</th>}
                        {(hideColumns ? showColumn("updatedBy") : true) && <th>Updated By</th>}
                      </>
                    )}

                    {permissions?.includes(1) && <th>Action</th>}

                    {list?.length > 0 &&
                      list[0] &&
                      Object.keys(list[0]) // Use list[0] directly instead of Object.entries()
                        .filter(
                          (key) =>
                            key !== "_id" &&
                            key !== "__v" &&
                            key !== "clientId" &&
                            key !== "editHistory" &&
                            key !== "createdBy" &&
                            key !== "updatedBy" &&
                            key !== "createdAt" &&
                            key !== "updatedAt" &&
                            key != "visibleColumn" &&
                            key !== "visitingCards" &&
                            key !== "sheetIndex"
                        )
                        ?.map((title) => {
                          return (
                            (hideColumns ? showColumn(title) : true) && (
                              <th key={title} style={{ position: activeCol ? "relative" : "static" }}>
                                {camelCaseToEnglish(title)}
                                {filter && <FaRegArrowAltCircleDown className={styles.icon} onClick={() => handleFilter(title)} />}
                                {filter && activeCol === title && <Filter />}
                              </th>
                            )
                          );
                        })}
                  </tr>
                </thead>

                <tbody>
                  {getPageItems().map((row, index) => {
                    return (
                      <tr key={row + index}>
                        {print && (
                          <td onClick={() => handleCheckBoxChange(row[1])}>
                            {" "}
                            <input type="checkbox" style={{ cursor: "pointer" }} onChange={() => {}} checked={printCheck?.includes(row[1]?._id) || false} />
                          </td>
                        )}

                        {/* TO GET FIRST */}

                        {tableName == "client" && (
                          <>
                            {(hideColumns ? showColumn("createdAt") : true) && <td>{dateFormat(row[1]?.createdAt)}</td>}
                            {(hideColumns ? showColumn("createdBy") : true) && <td>{row[1]?.createdBy}</td>}
                            {(hideColumns ? showColumn("updatedAt") : true) && <td>{dateFormat(row[1]?.updatedAt)}</td>}
                            {(hideColumns ? showColumn("updatedBy") : true) && <td>{row[1]?.updatedBy}</td>}
                          </>
                        )}
                        {permissions?.includes(1) && (
                          <td>
                            <span
                              style={{
                                display: "flex",
                                gap: "5px",
                                alignItems: "center",
                                width: "100%",
                                justifyContent: "center",
                              }}
                            >
                              {/* onChange={() => handleCheckBox(row[1], index)} */}
                              {/* name={`${row[1]?._id}`} */}
                              {/* checked={checkedAddress?.row?.[1]?._id */}
                              {check ? (
                                <input type="checkbox" checked={checkedAddress?.[row?.[1]?._id] || false} onChange={() => handleCheckbox(row[1]._id)} />
                              ) : (
                                <p>
                                  {hasPermission(permissions) && <BiPencil size={15} color="#bf9f65" style={{ cursor: "pointer" }} onClick={() => handleEdit(row[1], index)} />}
                                  {permissions?.[3] == 1 && (
                                    <IoClose
                                      size={15}
                                      color="#ff0000d2"
                                      style={{ cursor: "pointer" }}
                                      onClick={() => {
                                        handleDelete(row[1], index);
                                      }}
                                    />
                                  )}
                                </p>
                              )}
                            </span>
                          </td>
                        )}

                        {list.length > 0 &&
                          list[0] &&
                          Object.keys(Object.entries(list)[0]?.[1])
                            .filter(
                              (key) =>
                                key != "_id" &&
                                key != "__v" &&
                                key != "clientId" &&
                                key !== "editHistory" &&
                                key !== "createdBy" &&
                                key !== "updatedBy" &&
                                key !== "createdAt" &&
                                key !== "updatedAt" &&
                                key != "visibleColumn" &&
                                key !== "visitingCards" &&
                                key !== "sheetIndex"
                            )
                            .map((title, ind) => {
                              return title.includes("File") || title.includes("file") ? (
                                (hideColumns ? showColumn(title) : true) && (
                                  <td key={ind}>
                                    {row[1][title] ? (
                                      <Link href={`https://umaapi.theofficeapps.com/files/${row[1][title]}`} target="_blank">
                                        View
                                      </Link>
                                    ) : (
                                      <p>--</p>
                                    )}
                                    {/* <Link href={`http://localhost:3035//files/${row[1][title]}`} target="_blank">
                                      View
                                    </Link> */}
                                  </td>
                                )
                              ) : title.includes("formUrl") ? (
                                <td key={ind}>
                                  <a href={row[1].formUrl} target="_blank">
                                    Open
                                  </a>
                                </td>
                              ) : title.includes("createdAt") ||
                                title.includes("updatedAt") ||
                                title.includes("CreatedAt") ||
                                title.includes("editedAt") ||
                                title.includes("dateOfVisit") ||
                                title.includes("anniversary") ||
                                title.includes("birthDate") ? (
                                <td>{dateFormat(row[1][title], false)}</td>
                              ) : (
                                <>
                                  {(hideColumns ? showColumn(title) : true) && (
                                    <td style={{ wordWrap: "break-word" }} className={row[1]?.companyName === row[1]?.[title] && styles.tagContainer} key={title}>
                                      <span> {row[1][title]}</span>
                                      {/* {row[1].companyName === row[1][title] && <Tag color={colors[row[1]?.tag]} tag={row[1]?.tag} />} */}
                                    </td>
                                  )}
                                </>
                              );
                            })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
    </div>
  );

  function Filter() {
    return (
      <>
        <FilterModal
          visible={showFilterModal}
          data={filterList}
          handleSubmit={handleSubmit}
          onClose={() => {
            setShowFilterModal((prev) => !prev);
          }}
          colName={activeCol}
          selectedColFilter={selectedColFilter}
          setSelectedColFilter={setSelectedColFilter}
        ></FilterModal>
      </>
    );
  }
}

export default DataTable;
