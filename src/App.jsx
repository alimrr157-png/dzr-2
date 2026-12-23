import ContactForm from "./components/ContactForm/ContactForm";
import { useState } from "react";
import Modal from "./components/modal/modal";
import modalStyles from "./components/Modal/modal.module.css";


import Header from "./components/Header/Header";
import HeroBlock from "./components/HeroBlock/HeroBlock";
import InfoBlock from "./components/InfoBlock/InfoBlock";
import Footer from "./components/Footer/Footer";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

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
       onOpenModal={() => setIsModalOpen(true)}
      />

      <HeroBlock
        badge="Премиальный автосалон"
        title="APEX MOTORS"
        subtitle="Подбор, обслуживание и тест-драйв мощных автомобилей с характером."
        buttonText="Выбрать авто"
        onHeroClick={handleAction}
      />

      <InfoBlock sectionTitle="Популярные модели" items={cars} />
      <ContactForm />

      <Footer
        copyright="© 2026 APEX MOTORS. Все права защищены."
        contacts="Тел: +996 (000) 00-00-00 · info@apexmotors.kg"
      /><Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2>Запись на тест-драйв</h2>
        <p>Оставьте заявку, и мы подберём для вас авто.</p>
        <form
          className={modalStyles.form}
          onSubmit={(e) => {
            e.preventDefault();
            alert("Заявка отправлена!");
            setIsModalOpen(false);
          }}
        >
          <input className={modalStyles.input} type="text" placeholder="Ваше имя" required />
          <input className={modalStyles.input} type="tel" placeholder="+996 (___) __-__-__" required />
          <select className={modalStyles.input}>
            {cars.map((car) => (
              <option key={car.id} value={car.title}>
                {car.title}
              </option>
            ))}
          </select>
          <button className={modalStyles.submitBtn} type="submit">
            Отправить заявку
          </button>
        </form>
      </Modal>



    </div>
  );
}

export default App;