import Button from "../Button/Button";
import "./Header.css";

function Header({ brandName, links, ctaText, onAction }) {
  return (
    <header className="header">
      <div className="header__logo">{brandName}</div>

      <nav className="header__nav">
        {links.map((item) => (
          <a key={item.href} href={item.href} className="header__link">
            {item.label}
          </a>
        ))}
      </nav>

      <Button text={ctaText} variant="outline" onClick={onAction} />
    </header>
  );
}

export default Header;