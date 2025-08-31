import { forwardRef, useEffect, useState } from "react";
import styles from "./styles/toggle.module.css";

function Toggle({ isValid = true, title, value = false, name, onChange = () => {} }, ref) {
    const [localValue, setLocalValue] = useState(false);
    useEffect(() => {
        setLocalValue(value);
    }, [value]);
    function CheckUncheck() {
        let e = { target: { name, value: !localValue } };
        setLocalValue((prev) => {
            return !prev;
        });
        onChange(e);
    }
    return (
        <>
            <div className={`${styles.container} ${isValid ? "" : styles.error}`}>
                <div className={styles.toggleContainer} onClick={() => CheckUncheck()}>
                    <input type="checkbox" ref={ref} checked={localValue || false} value={localValue || false} className={`${styles.input} `} name={name} onChange={() => {}} />
                    <div className={styles.slider} />
                    <div className={styles.label}>{title}</div>
                </div>
            </div>
        </>
    );
}

export default forwardRef(Toggle);
