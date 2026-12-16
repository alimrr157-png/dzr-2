import styles from "./Card.module.css";

function Card({ title, description, meta }) {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.desc}>{description}</p>
      <span className={styles.meta}>{meta}</span>
    </div>
  );
}

export default Card;