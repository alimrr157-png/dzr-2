import "./Footer.css";

function Footer({ copyright, contacts }) {
  return (
    <footer className="footer" id="contacts">
      <p className="footer__copy">{copyright}</p>
      <p className="footer__contacts">{contacts}</p>
    </footer>
  );
}

export default Footer;