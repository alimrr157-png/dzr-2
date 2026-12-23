import { useState } from "react";
import styles from "./ContactForm.module.css";

const INITIAL_VALUES = {
  name: "",
  email: "",
  message: "",
};

function validateForm(values) {
  const errors = {};

  const trimmedName = values.name.trim();
  if (!trimmedName) {
    errors.name = "Введите имя";
  } else if (trimmedName.length < 2) {
    errors.name = "Имя должно быть не короче 2 символов";
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = "Введите почту";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = "Введите корректный email";
  }

  const trimmedMessage = values.message.trim();
  if (!trimmedMessage) {
    errors.message = "Введите сообщение";
  } else if (trimmedMessage.length < 10) {
    errors.message = "Сообщение должно быть не короче 10 символов";
  }

  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setSubmitted(false);

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setValues(INITIAL_VALUES);
  }

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Обратная связь</h2>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="name">
            Имя
          </label>
          <input
            id="name"
            name="name"
            type="text"
            className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
            placeholder="Ваше имя"
            value={values.name}
            onChange={handleChange}
          />
          {errors.name && <span className={styles.error}>{errors.name}</span>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="email">
            Почта
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
            placeholder="example@mail.com"
            value={values.email}
            onChange={handleChange}
          />
          {errors.email && <span className={styles.error}>{errors.email}</span>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="message">
            Сообщение
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className={`${styles.input} ${errors.message ? styles.inputError : ""}`}
            placeholder="Напишите ваш вопрос или комментарий..."
            value={values.message}
            onChange={handleChange}
          />
          {errors.message && (
            <span className={styles.error}>{errors.message}</span>
          )}
        </div>

        <button className={styles.button} type="submit">
          Отправить
        </button>

        {submitted && (
          <p className={styles.success}>Форма отправлена, данные прошли проверку.</p>
        )}
      </form>
    </section>
  );
}