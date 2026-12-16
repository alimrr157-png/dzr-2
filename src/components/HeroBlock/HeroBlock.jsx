import Button from "../Button/Button";
import styles from "./HeroBlock.module.css";

function HeroBlock({ badge, title, subtitle, buttonText, variant = "primary" }) {
  return (
    <section className={styles.hero} id="hero">
      <span className={styles.badge}>{badge}</span>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.subtitle}>{subtitle}</p>
      <Button text={buttonText} variant={variant} />
    </section>
  );
}

export default HeroBlock;