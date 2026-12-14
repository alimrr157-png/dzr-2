import "./InfoBlock.css";

function InfoBlock({ sectionTitle, items }) {
  return (
    <section className="info" id="info">
      <h2 className="info__title">{sectionTitle}</h2>
      <div className="info__grid">
        {items.map((card) => (
          <div key={card.id} className="info__card">
            <h3 className="info__card-title">{card.title}</h3>
            <p className="info__card-desc">{card.description}</p>
            <span className="info__card-meta">{card.meta}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default InfoBlock;