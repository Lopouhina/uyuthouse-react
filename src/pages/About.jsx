
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { getImageUrl } from "../data/products";

export default function About() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === "#contacts") {
      document.getElementById("contacts")?.scrollIntoView({
        block: "start"
      });
    }
  }, [hash]);

  return (
    <div className="react-about-page">

      <nav
        className="breadcrumbs"
        aria-label="Хлебные крошки"
      >
        <Link to="/">Главная</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">О проекте</span>
      </nav>

      {/* Первый блок */}

      <section className="about-panel about-panel--first">

        <div>

          <span className="eyebrow">
            О проекте
          </span>

          <h1>
            УютХаус — место для вдохновения
          </h1>

          <p>
            Мы создали этот учебный интернет-магазин,
            чтобы собирать в одном месте простые,
            красивые и полезные вещи для дома.
            Здесь легко найти деталь, которая добавит
            тепла привычному пространству.
          </p>

          <Link
            className="button button--primary"
            to="/catalog"
          >
            Открыть каталог
          </Link>

        </div>

        <img
          src={getImageUrl("images/logo.svg")}
          alt="Векторная иллюстрация домика с сердцем"
          width="300"
          height="300"
        />

      </section>

      {/* Второй блок */}

      <section className="about-panel about-panel--second">

        <img
          src={getImageUrl("images/lamp.webp")}
          srcSet={`${getImageUrl("images/lamp-240.webp")} 240w, ${getImageUrl("images/lamp.webp")} 418w`}
          sizes="(max-width: 899px) 85vw, 540px"
          alt="Настольная лампа"
          width="418"
          height="418"
          loading="lazy"
        />

        <div>

          <span className="eyebrow">
            Почему это важно
          </span>

          <h2>Дом — больше, чем стены</h2>

          <p>
            Уют появляется в повседневных ритуалах:
            мягком свете вечером, чашке чая,
            любимом пледе. Важно не количество вещей,
            а то, как они помогают чувствовать себя
            спокойно и свободно.
          </p>

          <p>
            Поэтому мы выбираем спокойные оттенки,
            приятные фактуры и понятные решения
            для разных комнат.
          </p>

        </div>

      </section>

      {/* Третий блок */}

      <section className="about-panel about-panel--third">

        <div>

          <span className="eyebrow">
            Наша идея
          </span>

          <h2>Тепло в каждой детали</h2>

          <p>
            УютХаус помогает представить,
            как небольшие изменения могут преобразить
            пространство. Изучайте каталог,
            сравнивайте характеристики и делитесь
            впечатлениями в отзывах под товарами.
          </p>

          <Link
            className="button button--primary"
            to="/catalog"
          >
            Найти что-то своё
          </Link>

        </div>

        <img
          src={getImageUrl("images/vase.webp")}
          srcSet={`${getImageUrl("images/vase-240.webp")} 240w, ${getImageUrl("images/vase.webp")} 418w`}
          sizes="(max-width: 899px) 85vw, 540px"
          alt="Ваза с растением"
          width="418"
          height="418"
          loading="lazy"
        />

      </section>

      {/* Контакты */}

      <section
        className="about-contacts section"
        id="contacts"
      >

        <div className="about-contacts__copy">

          <span className="eyebrow">
            Всегда на связи
          </span>

          <h2 className="section__title">
            Контакты УютХаус
          </h2>

          <p>
            Хотите уточнить детали товара,
            поделиться идеей или просто рассказать,
            что делает ваш дом уютнее?
            Напишите нам удобным способом.
          </p>

          <div className="contact-methods">

            <a
              href="https://t.me/y_e_pppp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={getImageUrl("images/icon-telegram.svg")}
                alt=""
              />
              Telegram
            </a>

            <a
              href="https://vk.ru/lopouska_e"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={getImageUrl("images/icon-vk.svg")}
                alt=""
              />
              ВКонтакте
            </a>

            <a href="mailto:lipopo0904@mail.ru">
              <img
                src={getImageUrl("images/icon-mail.svg")}
                alt=""
              />
              lipopo0904@mail.ru
            </a>

          </div>

          <Link
            className="button button--primary"
            to="/feedback"
          >
            Написать через форму
          </Link>

        </div>

        <img
          src={getImageUrl("images/cozy-letter.svg")}
          alt="Векторная иллюстрация конверта, растения и чашки"
          width="560"
          height="420"
          loading="lazy"
        />

      </section>

    </div>
  );
}
