import Button from "../Button/Button";
import styles from "./Header.module.css";

function Header({ brandName, links, ctaText, onOpenModal }) {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>{brandName}</div>

      <nav className={styles.nav}>
        {links.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

<Button text={ctaText} variant="outline" onClick={onOpenModal} />
    </header>
  );
}

export default Header;