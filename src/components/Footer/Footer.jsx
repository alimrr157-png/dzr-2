import styles from "./Footer.module.css";

function Footer({ copyright, contacts }) {
  return (
    <footer className={styles.footer} id="contacts">
      <p className={styles.copy}>{copyright}</p>
      <p className={styles.contacts}>{contacts}</p>
    </footer>
  );
}

export default Footer;