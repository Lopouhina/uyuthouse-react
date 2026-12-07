
import { useState } from "react";
import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { getImageUrl } from "../data/products";

export default function Feedback() {
  const { profile, notify } = useShop();

  const [form, setForm] = useState({
    name: profile.firstName || "",
    email: profile.email || "",
    topic: "Вопрос о товаре",
    message: "",
    consent: false
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value
    }));

    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (form.name.trim().length < 2) {
      notify("Введите корректное имя.");
      return;
    }

    if (!form.message.trim()) {
      notify("Введите сообщение.");
      return;
    }

    if (!form.consent) {
      notify("Необходимо согласие на обработку данных.");
      return;
    }

    setSubmitted(true);

    notify("Форма успешно проверена!");

    setForm((previous) => ({
      ...previous,
      message: "",
      consent: false
    }));
  }

  return (
    <div className="react-feedback-page">

      {/* Хлебные крошки */}

      <nav
        className="breadcrumbs"
        aria-label="Хлебные крошки"
      >
        <Link to="/">Главная</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">
          Обратная связь
        </span>
      </nav>

      <section className="section feedback-page">

        {/* Вступительный блок */}

        <div className="feedback-intro">

          <div>

            <span className="eyebrow">
              Обратная связь
            </span>

            <h1 className="section__title">
              Ваши идеи делают дом теплее
            </h1>

            <p>
              «УютХаус» — учебный проект о вещах,
              которые помогают создать дома атмосферу
              спокойствия. Нам интересно, какие детали
              нравятся вам, какие товары хотелось бы
              видеть в каталоге и что можно сделать
              удобнее.
            </p>

            <p>
              Расскажите о своих пожеланиях:
              даже небольшая идея может стать началом
              приятных перемен. Здесь можно задать
              вопрос о товаре, предложить новую
              категорию или поделиться впечатлением
              от сайта.
            </p>

          </div>

          <img
            src={getImageUrl("images/cozy-letter.svg")}
            alt="Векторная иллюстрация письма и домашнего уюта"
            width="560"
            height="420"
          />

        </div>

        {/* Преимущества обратной связи */}

        <div className="feedback-benefits">

          <article>

            <span
              className="feedback-symbol"
              aria-hidden="true"
            >
              ✦
            </span>

            <h2>Предложите идею</h2>

            <p>
              Какой вещи не хватает для вашего
              уютного уголка? Поделитесь находкой
              или пожеланием.
            </p>

          </article>

          <article>

            <span
              className="feedback-symbol"
              aria-hidden="true"
            >
              ♡
            </span>

            <h2>Расскажите о впечатлениях</h2>

            <p>
              Нам важно, удобно ли выбирать товары,
              читать описания и находить нужные
              разделы.
            </p>

          </article>

          <article>

            <span
              className="feedback-symbol"
              aria-hidden="true"
            >
              ✉
            </span>

            <h2>Задайте вопрос</h2>

            <p>
              Если нужна информация о товаре
              или работе учебного сайта,
              используйте форму ниже.
            </p>

          </article>

        </div>

        {/* Форма обратной связи */}

        <div className="feedback-form-layout">

          <div>

            <span className="eyebrow">
              Напишите нам
            </span>

            <h2 className="section__title">
              Мы рады вашим сообщениям
            </h2>

            <p>
              Заполните несколько полей и опишите
              свой вопрос. В этой учебной версии
              форма проверяет введённые данные,
              но не отправляет их на сервер.
            </p>

            <img
              src={getImageUrl("images/cozy-plant.svg")}
              alt="Векторная иллюстрация растения и книжной полки"
              width="460"
              height="340"
              loading="lazy"
            />

          </div>

          <form
            className="review-form"
            id="feedback-form"
            onSubmit={handleSubmit}
          >

            <label htmlFor="feedback-name">
              Имя
            </label>

            <input
              id="feedback-name"
              name="name"
              type="text"
              minLength={2}
              maxLength={80}
              value={form.name}
              onChange={handleChange}
              autoComplete="given-name"
              placeholder="Введите ваше имя"
              required
            />

            <label htmlFor="feedback-email">
              Электронная почта
            </label>

            <input
              id="feedback-email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              placeholder="example@mail.ru"
              required
            />

            <label htmlFor="feedback-topic">
              Тема
            </label>

            <select
              id="feedback-topic"
              name="topic"
              value={form.topic}
              onChange={handleChange}
            >
              <option>Вопрос о товаре</option>
              <option>Предложение</option>
              <option>Другое</option>
            </select>

            <label htmlFor="feedback-message">
              Сообщение
            </label>

            <textarea
              id="feedback-message"
              name="message"
              rows={5}
              maxLength={2000}
              value={form.message}
              onChange={handleChange}
              placeholder="Расскажите, чем мы можем помочь"
              required
            />

            <label className="consent">

              <input
                type="checkbox"
                name="consent"
                checked={form.consent}
                onChange={handleChange}
                required
              />

              Согласен(на) на обработку введённых
              данных в рамках демонстрации

            </label>

            <button
              className="button button--primary"
              type="submit"
            >
              Отправить
            </button>

            <p
              id="feedback-result"
              role="status"
              hidden={!submitted}
            >
              Форма проверена. Отправка на сервер
              в учебной версии не подключена.
            </p>

          </form>

        </div>

        {/* Заключительный блок */}

        <div className="feedback-outro">

          <h2>
            Дом начинается с внимания к деталям
          </h2>

          <p>
            Спасибо, что помогаете делать «УютХаус»
            удобнее и интереснее. А если вы уже нашли
            вещь по душе, загляните в каталог
            и сохраните её в избранное.
          </p>

          <Link
            className="button button--secondary"
            to="/catalog"
          >
            Перейти к товарам
          </Link>

        </div>

      </section>

    </div>
  );
}

