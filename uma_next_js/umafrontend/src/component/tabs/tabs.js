import React, { useEffect, useRef, useState } from "react";
import styles from "./style.module.css";

export default function Tabs({ children, tabChange = () => {}, Setting = <></> }) {
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState([0]);

  const scrollRef = useRef(null);

  return (
    <>
      <div className={styles.tabs}>
        <div className={styles.tabButtonRow}>
          {Setting}
          {React.Children.map(children, (child, index) => {
            return (
              <React.Fragment>
                <div
                  key={`tabButton_${index}`}
                  className={`${styles.tabButton} ${active == index ? styles.active : styles.nonActive}`}
                  onClick={() => {
                    setActive(index);
                    tabChange(index);
                    setLoaded((prev) => [...new Set([...prev, index])]);
                  }}
                >
                  <span>{child?.props?.title}</span>
                </div>
              </React.Fragment>
            );
          })}
        </div>

        <div className={styles.tabBoxContainer}>
          {React.Children.map(children, (child, index) => {
            return loaded.includes(index) && <div className={`${styles.tabBox} ${active == index ? styles.activeTab : styles.inActiveTab}`}>{child?.props?.children}</div>;
          })}
        </div>
      </div>
    </>
  );
}
