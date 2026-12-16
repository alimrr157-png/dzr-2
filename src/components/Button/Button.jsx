import styles from "./Button.module.css";

function Button({ text, variant = "primary" }) {
  return (
    <button className={`${styles.btn} ${styles[variant] || ""}`}>
      {text}
    </button>
  );
}

export default Button;