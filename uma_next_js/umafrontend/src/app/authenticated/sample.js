
const [editedHistoryData, setEditedHistoryData] = useState({ list: [], permissions: [0, 0, 0, 0, 0, 0] });
const router = useRouter();
useEffect(() => {
  getEditClientHistory();
  getClients();
}, []);

async function getEditClientHistory() {
  const res = await axios_.post("client/getEditHistory");

  const editedData = res?.data?.data;

  editedData[4].createdAt = "2022-09-09T17:59:34.518Z";
  let result = editedData.map(({ editedAt, userId: { name }, recordId: { companyName }, tableName }) => ({ EditedBy: name, companyName, editedAt, updatedTable: tableName }));
  const sorted = result.sort((a, b) => new Date(a.editedAt) - new Date(b.editedAt));
  setEditedHistoryData({ list: sorted, permissions: [0, 0, 0, 0, 0, 0] });
}
async function getClients() {
  try {
    let res = await axios_.post("/client/getClients");
    const totalClients = res?.data?.data?.length;
    setTotalClients(totalClients);
  } catch (e) {
    console.log(e);
  }
}



<div className={styles.subContainer1}>
  <div className={styles.mainBoxContainer}>
    {/* Welcome msg */}
    <div className={styles.welcome}>
      <p>
        Welcome <span>{user?.name}</span>{" "}
      </p>
    </div>
    {/* 3-4 box of total clients, new clients, recently updated clients */}
    <div className={styles.boxContainer}>
      {/* total Client */}
      <div className={styles.totalClientBox}>
        <div>
          <p>
            <FaUserTie size={50} />
          </p>
          <p style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
            Total clients
            <span style={{ fontSize: "1.5rem", color: "black" }}> {totalClients}</span>
          </p>
        </div>
        <div className={styles.hrLine}></div>
        <div onClick={handleRouting}>
          <p className={styles.pointer} style={{ fontSize: "12px" }}>
            {" "}
            View Details
          </p>
          <FaArrowCircleRight className={styles.pointer} />
        </div>
      </div>
      {/* new Client */}
      <div className={styles.totalClientBox}>
        <div>
          <p>
            <FaUserTie size={50} />
          </p>
          <p style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
            New clients
            <span style={{ fontSize: "1.5rem", color: "black" }}> 25</span>
          </p>
        </div>
        <div className={styles.hrLine}></div>
        <div>
          <p style={{ fontSize: "12px" }}> View Details</p>
          <FaArrowCircleRight />
        </div>
      </div>

      {/* Last 7 days client */}
      <div className={styles.totalClientBox}>
        <div>
          <p>
            <FaUserTie size={50} />
          </p>
          <p style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
            Last 7 days clients
            <span style={{ fontSize: "1.5rem", color: "black" }}> 65</span>
          </p>
        </div>
        <div className={styles.hrLine}></div>
        <div>
          <p style={{ fontSize: "12px" }}> View Details</p>
          <FaArrowCircleRight />
        </div>
      </div>
    </div>
    {/* Notification */}
    {/* Client whos info pending */}
  </div>
  <div></div>
  <div className={styles.subContainer2}>
    <div className={styles.notification}>
      <p style={{ fontSize: "1.3rem" }}>Recently edited clients</p>
      {/* List of clients */}
      <div style={{ marginTop: "1.3rem" }}>
        <DataTable data={editedHistoryData} showButton={false} />
      </div>
    </div>
  </div>
</div>;

<style>
  
.subContainer1 {
  width: 100vw;
  display: flex;
}
.mainBoxContainer {
  width: 55%;
}
.subContainer2 {
  min-width: 45%;
  /* border: 1px solid red; */
}
.welcome {
  max-width: 99%;
  margin: 1rem;
  font-size: 1.4rem;
}
.welcome span {
  color: var(--gold);
  font-weight: bold;
}
.boxContainer {
  width: 100%;
  /* border: 2px solid orange; */
  display: flex;
  flex-wrap: wrap;
}
.totalClientBox {
  margin: 10px;
  padding: 1rem;
  display: flex;
  width: 33%;
  max-width: 25%;
  /* border: 1px solid black; */
  flex-direction: column;
  gap: 1rem;
  background-image: linear-gradient(120deg, #f6d365 0%, #fda085 100%);

  border-radius: 1rem;
  box-shadow: rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px;
  transition: all 2s ease;
}
.totalClientBox:hover {
  transform: scale(1.1);
  background-image: linear-gradient(to top, #96fbc4 0%, #f9f586 100%);
}
.totalClientBox div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
.hrLine {
  width: 100%;
  border-bottom: 1px solid black;
}
.pointer {
  cursor: pointer;
}

/* Notification */
.notification {
  box-sizing: border-box;
  /* width: 100%; */

  box-shadow: rgba(90, 160, 240, 0.3) 0px 0px 0px 3px;
  border-radius: 1rem;
  padding-top: 1rem;
  padding-left: 1rem;
}
</style>
