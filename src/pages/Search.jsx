
import { Link, useSearchParams } from "react-router-dom";
import { products, categories } from "../data/products";
import ProductCard from "../components/ProductCard";

import "../styles/shopping.css";
import "../styles/search.css";

const sitePages = [
  {
    title: "Главная",
    path: "/",
    description: "Главная страница магазина УютХаус",
    keywords: "дом магазин уют главная"
  },
  {
    title: "Каталог",
    path: "/catalog",
    description: "Все товары для вашего дома",
    keywords: "товары ассортимент каталог"
  },
  {
    title: "Избранное",
    path: "/favorites",
    description: "Ваши сохранённые товары",
    keywords: "избранное любимые сохраненные сердечко"
  },
  {
    title: "Корзина",
    path: "/cart",
    description: "Добавленные товары и оформление заказа",
    keywords: "корзина заказ оплата промокод скидка"
  },
  {
    title: "Личный кабинет",
    path: "/account",
    description: "Управление персональными данными",
    keywords: "профиль аккаунт пользователь личный кабинет"
  },
  {
    title: "Мои покупки",
    path: "/purchases",
    description: "История покупок и повтор заказа",
    keywords: "покупки заказы история доставка"
  },
  {
    title: "Обратная связь",
    path: "/feedback",
    description: "Свяжитесь с нами и задайте вопрос",
    keywords: "контакты помощь связь поддержка вопрос"
  },
  {
    title: "О проекте",
    path: "/about",
    description: "Информация о магазине УютХаус",
    keywords: "магазин компания проект информация"
  }
];

function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/ё/g, "е")
    .trim();
}

function matchesQuery(text, query) {
  const normalizedText = normalize(text);

  return query
    .split(/\s+/)
    .every((word) => normalizedText.includes(word));
}

export default function Search() {
  const [searchParams] = useSearchParams();

  const rawQuery = searchParams.get("q") || "";
  const query = normalize(rawQuery);

  const foundProducts = query
    ? products.filter((product) =>
        matchesQuery(
          [
            product.name,
            product.description,
            product.category,
            categories[product.category],
            product.material,
            product.alt
          ].join(" "),
          query
        )
      )
    : [];

  const foundPages = query
    ? sitePages.filter((page) =>
        matchesQuery(
          [
            page.title,
            page.description,
            page.keywords
          ].join(" "),
          query
        )
      )
    : [];

  const resultsCount =
    foundProducts.length + foundPages.length;

  return (
    <div className="react-shopping-page react-search-page">

      {/* Хлебные крошки */}

      <nav
        className="breadcrumbs"
        aria-label="Хлебные крошки"
      >
        <Link to="/">Главная</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">Поиск</span>
      </nav>

      {/* Заголовок */}

      <section className="react-shopping-heading">

        <span className="eyebrow">
          Найдите то, что вам нужно
        </span>

        <h1>Результаты поиска</h1>

        {query ? (
          <p>
            По запросу «{rawQuery.trim()}» найдено:{" "}
            <strong>{resultsCount}</strong>
          </p>
        ) : (
          <p>
            Введите название товара или раздела сайта
            в поисковую строку.
          </p>
        )}

      </section>

      {/* Найденные товары */}

      {foundProducts.length > 0 && (

        <section className="react-search-section">

          <h2 className="react-shopping-subtitle">
            Товары ({foundProducts.length})
          </h2>

          <div className="react-products-grid">

            {foundProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>

        </section>

      )}

      {/* Найденные страницы */}

      {foundPages.length > 0 && (

        <section className="react-search-section">

          <h2 className="react-shopping-subtitle">
            Разделы сайта ({foundPages.length})
          </h2>

          <div className="react-search-links">

            {foundPages.map((page) => (

              <Link
                key={page.path}
                to={page.path}
                className="react-search-link"
              >

                <div>

                  <h3>{page.title}</h3>

                  <p>{page.description}</p>

                </div>

                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>

              </Link>

            ))}

          </div>

        </section>

      )}

      {/* Если ничего не найдено */}

      {resultsCount === 0 && (

        <div className="react-shopping-empty">

          <svg
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="10.5" cy="10.5" r="7" />
            <path d="m16 16 5 5" />
          </svg>

          <h2>
            {query
              ? "Ничего не найдено"
              : "Начните поиск"}
          </h2>

          <p>
            {query
              ? "Попробуйте изменить запрос, проверить написание или использовать более короткое название."
              : "Воспользуйтесь поисковой строкой в шапке сайта."}
          </p>

          <Link
            to="/catalog"
            className="button button--primary"
          >
            Перейти в каталог
          </Link>

        </div>

      )}

    </div>
  );
}
