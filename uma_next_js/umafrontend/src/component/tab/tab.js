import styles from "./style.module.css";

export default function Tab({ children, title, style }) {
    return <div style={{ ...style }}>{children}</div>;
}
