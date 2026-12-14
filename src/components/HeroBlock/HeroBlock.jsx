import Button from "../Button/Button";
import "./HeroBlock.css";

function HeroBlock({ badge, title, subtitle, buttonText, onHeroClick }) {
  return (
    <section className="hero" id="hero">
      <span className="hero__badge">{badge}</span>
      <h1 className="hero__title">{title}</h1>
      <p className="hero__subtitle">{subtitle}</p>
      <Button text={buttonText} variant="primary" onClick={onHeroClick} />
    </section>
  );
}

export default HeroBlock;