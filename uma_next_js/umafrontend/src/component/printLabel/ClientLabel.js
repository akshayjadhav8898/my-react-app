import React from "react";
import styles from "./style.module.css";

function ClientLabel({ printAddress, selectedIndex }) {
  let initial = "Mr/Mrs/Miss";
  if (selectedIndex !== 1) {
    return (
      <>
        {printAddress?.length > 0 &&
          printAddress.map((add, ind) => (
            <div className={styles.MulLabelPrintContainer} style={{ pageBreakBefore: ind === 0 ? "auto" : "always" }} key={ind}>
              {/* TO Section */}
              <div className={styles.toSection}>
                <div className={styles.sec1}>
                  <h2 className={styles.labelTitle}>To</h2>
                  <div className={styles.labelContent}>
                    <div className={styles.infoRow}>
                      <p>Name</p>
                      <p>:{add?.name}</p>
                    </div>
                    <div className={styles.infoRow}>
                      <p>Address</p>
                      <p className={styles.addressText}>
                        : {add?.address} {add?.city} {add?.state} {add?.country}
                      </p>
                    </div>
                    <div className={styles.infoRow}>
                      <p>Email</p>
                      <p>: {add?.mail}</p>
                    </div>
                    <div className={styles.infoRow}>
                      <p>Contact No.</p>
                      <p>: {add?.mobile_Number}</p>
                    </div>
                  </div>
                  {/* Logo */}
                </div>
                <div className={styles.logoContainer}>
                  <img src="https://www.umaornaments.com/images/logo.png" alt="Logo" className={styles.logo} />
                </div>
              </div>

              {/* FROM Section */}
              <div className={styles.fromSection}>
                <div className={styles.fromContent}>
                  <h2 className={styles.labelTitle}>From</h2>
                  <div className={styles.labelContent}>
                    <div className={styles.infoRow}>
                      <p>Name </p>
                      <p>: Sumit Kamalia</p>
                    </div>
                    <div className={styles.infoRow}>
                      <p>Address</p>
                      <p className={styles.addressText}>: B-40, Nandbhavan Industrial Estate, Mahakali Caves Road, Andheri (E), Mumbai 400 093, Maharashtra, India.</p>
                    </div>
                    <div className={styles.infoRow}>
                      <p>Email</p>
                      <p>: uma@gmail.com</p>
                    </div>
                    <div className={styles.infoRow}>
                      <p>Contact No.</p>
                      <p>: +91 77383 62009</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
      </>
    );
  } else {
    return (
      <>
        {printAddress.length > 0 &&
          printAddress.map((add, ind) => (
            <div className={styles.MulLabelPrintContainer} style={{ pageBreakBefore: ind === 0 ? "auto" : "always" }} key={ind}>
              {/* TO Section */}
              <div className={styles.toSection}>
                <div className={styles.sec1}>
                  <h2 className={styles.labelTitle}>To</h2>
                  <div className={styles.labelContent}>
                    <div className={styles.infoRow}>
                      <p>Name</p>
                      <p>
                        :{selectedIndex === 2 && initial} {add?.clientId?.companyName}
                      </p>
                    </div>
                    <div className={styles.infoRow}>
                      <p>Address</p>
                      <p className={styles.addressText}>
                        : {add?.addressLine1} {add?.addressLine2} {add?.city}, {add?.state}, {add?.country}
                      </p>
                    </div>
                    <div className={styles.infoRow}>
                      <p>Email</p>
                      <p>: {add?.clientId?.email}</p>
                    </div>
                    <div className={styles.infoRow}>
                      <p>Contact No.</p>
                      <p>: 8830605564</p>
                    </div>
                  </div>
                  {/* Logo */}
                </div>
                <div className={styles.logoContainer}>
                  <img src="https://www.umaornaments.com/images/logo.png" alt="Logo" className={styles.logo} />
                </div>
              </div>

              {/* FROM Section */}
              <div className={styles.fromSection}>
                <div className={styles.fromContent}>
                  <h2 className={styles.labelTitle}>From</h2>
                  <div className={styles.labelContent}>
                    <div className={styles.infoRow}>
                      <p>Name </p>
                      <p>: Uma Ornaments</p>
                    </div>
                    <div className={styles.infoRow}>
                      <p>Address</p>
                      <p className={styles.addressText}>: B-40, Nandbhavan Industrial Estate, Mahakali Caves Road, Andheri (E), Mumbai 400 093, Maharashtra, India.</p>
                    </div>
                    <div className={styles.infoRow}>
                      <p>Email</p>
                      <p>: uma@gmail.com</p>
                    </div>
                    <div className={styles.infoRow}>
                      <p>Contact No.</p>
                      <p>: +91 77383 62009</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
      </>
    );
  }
}

export default ClientLabel;
