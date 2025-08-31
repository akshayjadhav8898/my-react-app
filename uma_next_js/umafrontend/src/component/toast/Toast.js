import { useEffect } from "react";
import styles from "./toast.module.css";

 function Toast({ message = "Success", title = "Uma Ornaments", unloader = () => {}, success = true }) {
  useEffect(() => {
    const timeOut = setTimeout(() => {

      unloader(null);
    }, 4000);
    return () => {
      clearTimeout(timeOut);
    };
  }, [message]);
  return (  
    <div className={`${styles.toastContainer} ${success ? styles.successDiv : styles.dangerDiv}`}>
      {title && <div className={styles.title}>{title}</div>}
      {message && <div className={`${styles.message} `}>{message}</div>}
      <div className={`${styles.progress} ${success ? styles.success : styles.danger}`} />
    </div>
  );
}

export default Toast;