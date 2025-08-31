import { forwardRef, useEffect, useState } from "react";
import styles from "./styles/darkLight.module.css";

function DarkLight({ isValid = true, title, value = false, name, onChange = () => {} }, ref) {
    const [localValue, setLocalValue] = useState(value === "true" || value === "yes" || value === "Yes" || value === true);
    function CheckUncheck() {
        setLocalValue((prev) => !prev);
    }
    useEffect(() => {
        let e = { target: { name, value: localValue } };
        onChange(e);
    }, [localValue]);
    return (
        <>
            <div className={`${styles.container} ${isValid ? "" : styles.error}`}>
                <div className={styles.toggleContainer} onClick={() => CheckUncheck()}>
                    <input
                        type="checkbox"
                        ref={ref}
                        checked={localValue}
                        value={localValue}
                        onChange={() => {}}
                        className={`${styles.input} `}
                        name={name}
                    />
                    <div className={styles.slider} />
                    <div className={styles.label}>{title}</div>
                </div>
            </div>
        </>
    );
}

export default forwardRef(DarkLight);
