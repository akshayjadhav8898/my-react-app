import React, { forwardRef } from "react";
import styles from "./style.module.css";

function PrintOtherLabel({ selectedIndex = 1, contact = [] }, ref) {
  let printAddress = contact?.filter((cont) => cont?.designation?.toLowerCase() !== "owner");
  return (
    <div ref={ref}>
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
    </div>
  );
}

export default forwardRef(PrintOtherLabel);

// EE  -- ad const technology -- Green building -<IMP
