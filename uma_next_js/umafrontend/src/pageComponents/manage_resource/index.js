"use client";
import Add from "@/component/AddItem/Add";
import DataTable from "@/component/DataTable/DataTable";
import Select from "@/component/Select/Select";
import { useCallback, useContext, useEffect, useState } from "react";
import Modal from "@/component/Modal/Modal";
import Input from "@/component/Input/Input";
import Button from "@/component/Button/Button";
import { axios_ } from "@/axios";
import { Context } from "@/store/store";
import { FaArrowLeft } from "react-icons/fa6";
import InputRow from "@/component/InputRow/InputRow";
import { uploadFile } from "@/util";
import { FcDeleteColumn, FcFolder } from "react-icons/fc";
import { CiSearch } from "react-icons/ci";
import { debounce } from "@/util";
import { IoClose } from "react-icons/io5";
import styles from "./style.module.css";
function Manage_Resource({ permissionArr }) {
  permissionArr[2] = 0;
  const [showModal, setShowModal] = useState(false);
  const [teamData, setTeamData] = useState({ documetName: "", File: "" }); // adding teamName and teamId  in this obj
  const [teamMembers, setTeamMebers] = useState(null);
  const [resources, setResources] = useState([]); // File with team name
  const [selected, setSelected] = useState(1);
  const [memberList, setMemberList] = useState([]);
  const [filteredMemberList, setFilteredMemberList] = useState([]);
  const [teamFolder, setTeamFolder] = useState([]);
  const [tableData, setTableData] = useState({ list: [...resources], permissions: permissionArr });
  const [searchText, setSearchTex] = useState("");

  const { showMessage, user } = useContext(Context);

  function getUniqueMember(arr) {
    const seen = new Set();
    return arr.filter((ele) => {
      const key = ele.member;

      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });
  }

  async function getSelecteTeamMembers(teamName) {
    try {
      const response = await axios_.post("admin/getSelectedTeamMembers", { team: teamName });

      setMemberList(getUniqueMember(response.data.data));
      setFilteredMemberList(getUniqueMember(response.data.data));
      setSelected((prev) => prev + 1);
    } catch (e) {
      console.log(e);
    }
  }

  useEffect(() => {
    getResources();
  }, []);

  useEffect(() => {
    setTeamFolder(getUniqueFolder());
  }, [resources]);

  function getUniqueFolder() {
    const arr = new Set();
    return resources.filter((ele) => {
      const key = ele.team;
      if (arr.has(key)) {
        return false;
      }
      arr.add(key);
      return true;
    });
  }

  async function getResources() {
    try {
      const res = await axios_.post("admin/getResources");

      setResources(res.data.data);
    } catch (e) {
      console.log(e);
    }
  }

  function handleTeam(e) {
    setTeamData((prev) => {
      let obj = { ...prev };
      obj.member = e.target.data;
      obj.memberId = e.target.data.data.member._id;
      return obj;
    });
  }

  async function handleChage(e) {
    //e is a theam object with teamId and name
    let { _id, name, displayName } = e.target.data.data;

    //getting the particular teams member by using teamId
    let res = await axios_.post("admin/getTeamsMembers", { value: _id });

    // setting the team members so that only those member will appear on the dropdown
    setTeamMebers(
      res?.data?.data?.map((ele) => {
        let obj = {};
        obj.value = ele.member.name;
        obj.text = ele.member.name;
        obj.data = ele;
        return obj;
      })
    );
    setTeamData((prev) => {
      let obj = { ...prev };
      obj.teamName = displayName;
      obj.teamId = _id;
      return obj;
    });

    // let res = await axios_.post("admin/getAllTeamsMembers");
    // getTeams;
  }

  async function submitTeamName() {
    if (teamData.documetName === "" || teamData.File == "" || teamData.member == "") {
      showMessage("Please fil all field", false);
      return;
    }

    const fileName = await uploadFile(teamData.File);

    let data = {};
    data.file = fileName;
    data.documentName = teamData.documetName;
    data.member = teamData.member?.value;
    data.team = teamData.teamName;
    data.teamId = teamData.teamId;
    data.memberId = teamData.memberId;

    const res = await axios_.post("admin/uploadResources", { data });
    if (res.status === 200) {
      getResources();
      showMessage("Record added", true);
      setShowModal(false);
    }
    setShowModal(false);
  }

  function handlePrivious() {
    if (selected > 0) {
      setSelected((prev) => prev - 1);
    }
  }
  async function getSelectedMemDocument(selecteMem) {
    //api to get the selected members team docNAme document to view member -> using member Id selectMe.setTableData
    const response = await axios_.post("admin/getSelectedMemDoc", { id: selecteMem.memberId });
    // HERE MEMBER ID IS THE ID OF THE USE LOGGED IN
    let memberIDD = response?.data?.data[0]?.memberId;
    if (user?._id === memberIDD) {
      permissionArr[1] = 1;
    }

    setTableData((prev) => {
      let obj = { ...prev };
      let arr = response?.data?.data?.map(({ teamId, memberId, ...rest }) => rest);

      obj.list = arr;
      return obj;
    });
    setSelected((prev) => prev + 1);

    //set the tableData and setthe visible state to show the table
  }

  function getDocuments() {}
  async function handleDelete(ele, index) {
    const response = await axios_.post("admin/deleteResource", { id: ele._id });

    if (response.status === 200) {
      setTableData((prev) => {
        let obj = prev;
        let arr = prev.list.filter((element) => element._id != ele._id);
        obj.list = arr;
        return obj;
      });
      showMessage("Deleted successfully", true);
    }
  }

  const deboounceFilter = useCallback(
    debounce((value) => {
      if (searchText === "") {
        setFilteredMemberList(memberList);
      }

      const filterdArr = memberList.filter((ele) => {
        return ele.member.includes(value);
      });

      setFilteredMemberList(filterdArr);
    }, 300),
    []
  );

  function handleChange(e) {
    setSearchTex(e.target.value);
    deboounceFilter(e.target.value);
  }

  function handlerFunction(ele) {
    console.log("REsource to be dleteed clicked", ele);
  }

  return (
    <div style={{ margin: "1.5rem" }}>
      <Modal visible={showModal} title="Add New Document" onClose={() => setShowModal(false)} minHeight="12rem" maxWidth="30rem">
        <div className="fullFlex" style={{ display: "flex", flexDirection: "column" }}>
          <InputRow>
            <Select name="teams" onChange={handleChage} title="Select Team Name" api="/admin/getTeams" />
            <Select name="member" onChange={handleTeam} title="Select Team Member" options={teamMembers} selectName="teamMember" />
          </InputRow>

          <InputRow>
            <Input
              value={teamData.documetName}
              title="Document Name"
              onChange={(e) => {
                setTeamData((prev) => {
                  return { ...prev, documetName: e.target.value };
                });
              }}
            />
            <span style={{ marginTop: "3px" }}>
              <input
                type="file"
                onChange={(e) => {
                  setTeamData((prev) => {
                    return { ...prev, File: e.target.files[0] };
                  });
                }}
              />
            </span>
          </InputRow>
          <Button title={"Submit"} onClick={submitTeamName} />
        </div>
      </Modal>
      {permissionArr[0] === 1 && (
        <Add
          style={{ alignItems: "flex-start", paddingTop: "5px", marginBottom: "15px" }}
          onClick={() => {
            setShowModal(true);
          }}
        />
      )}

      {/* Tab --  01 */}
      {selected === 1 && (
        <div>
          {teamFolder?.length > 0 ? (
            <div style={{ display: "flex", gap: "0.7rem" }}>
              {teamFolder.map((ele, ind) => {
                return (
                  <div key={ind} onClick={() => getSelecteTeamMembers(ele.team)} style={{ cursor: "pointer", marginLeft: "0.5rem" }} className="newpage">
                    <FcFolder size={55} />
                    <p style={{ textAlign: "center", fontSize: "12px" }}>{ele.team}</p>{" "}
                  </div>
                );
              })}
            </div>
          ) : (
            <div>
              {" "}
              <p>No Rescource Found</p>
            </div>
          )}
        </div>
      )}
      {/* Tab --2 */}

      {selected === 2 && (
        <div>
          <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
            <div style={{ display: "flex", gap: "0.2rem", cursor: "pointer" }} onClick={handlePrivious}>
              <FaArrowLeft />
              <p>Back</p>
            </div>
            <input type="text" value={searchText} placeholder="Search" name="search" className="search" style={{ position: "relative" }} onChange={handleChange} />
            <CiSearch style={{ position: "absolute", left: "13.5rem", top: "3.3rem", cursor: "pointer" }} />
          </div>

          <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            {filteredMemberList.length > 0 ? (
              filteredMemberList.map((ele, ind) => {
                return (
                  <div style={{ position: "relative" }}>
                    <div className={styles.tableView} key={ind} style={{ cursor: "pointer", marginLeft: "0.5rem" }} onClick={() => getSelectedMemDocument(ele)}>
                      <FcFolder size={55} />
                      <p>{ele.member}</p>
                    </div>
                    {/* <div onClick={() => handlerFunction(ele)} style={{ position: "absolute", top: "-0.2rem", left: "3.5rem", cursor: "pointer" }} className={styles.close}>
                      {permissionArr[3] === 1 && <IoClose color="red" size={25} />}
                    </div> */}
                  </div>
                );
              })
            ) : (
              <p>No Folder to show</p>
            )}
          </div>
        </div>
      )}

      {/* Tab --3 Team Member List */}

      <div>
        {selected === 3 && (
          <div>
            <div style={{ display: "flex", gap: "0.2rem", cursor: "pointer", marginBottom: "2rem" }} onClick={handlePrivious}>
              <FaArrowLeft />
              <p>Back</p>
            </div>
            <DataTable data={tableData} showOptions={true} itemsPerPage={20} onRefresh={getDocuments} handleDelete={handleDelete} handleEdit={(record) => {}} />
          </div>
        )}
      </div>

      {/* \  */}
      {/* TABLE */}
    </div>
  );
}

export default Manage_Resource;
