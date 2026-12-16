import Card from "../Card/Card";
import styles from "./InfoBlock.module.css";

function InfoBlock({ sectionTitle, items }) {
  return (
    <section className={styles.info} id="info">
      <h2 className={styles.title}>{sectionTitle}</h2>
      <div className={styles.grid}>
        {items.map((card) => (
          <Card
            key={card.id}
            title={card.title}
            description={card.description}
            meta={card.meta}
          />
        ))}
      </div>
    </section>
  );
}

export default InfoBlock;