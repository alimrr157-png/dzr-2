import Header from "./components/Header/Header";
import HeroBlock from "./components/HeroBlock/HeroBlock";
import InfoBlock from "./components/InfoBlock/InfoBlock";
import Footer from "./components/Footer/Footer";

function App() {
  const navLinks = [
    { label: "Главная", href: "#hero" },
    { label: "Автопарк", href: "#info" },
    { label: "Контакты", href: "#contacts" },
  ];

  const cars = [
    {
      id: 1,
      title: "BMW M8 Competition",
      description: "V8 TwinPower Turbo, полный привод и спортивный характер.",
      meta: "625 л.с. · 3.2 с до 100",
    },
    {
      id: 2,
      title: "Porsche Taycan Turbo S",
      description: "Электрическая динамика, мгновенный отклик и премиальный салон.",
      meta: "761 л.с. · 2.8 с до 100",
    },
    {
      id: 3,
      title: "Toyota Supra (1JZ)",
      description: "Легендарная рядная шестёрка и классика тюнинга.",
      meta: "JDM · Задний привод",
    },
  ];

  const handleAction = () => {
    alert("Заявка на тест-драйв APEX MOTORS отправлена!");
  };

  return (
    <div className="app">
      <Header
        brandName="APEX MOTORS"
        links={navLinks}
        ctaText="Запись"
        onAction={handleAction}
      />

      <HeroBlock
        badge="Премиальный автосалон"
        title="APEX MOTORS"
        subtitle="Подбор, обслуживание и тест-драйв мощных автомобилей с характером."
        buttonText="Выбрать авто"
        onHeroClick={handleAction}
      />

      <InfoBlock sectionTitle="Популярные модели" items={cars} />

      <Footer
        copyright="© 2026 APEX MOTORS. Все права защищены."
        contacts="Тел: +996 (000) 00-00-00 · info@apexmotors.kg"
      />
    </div>
  );
}

export default App;