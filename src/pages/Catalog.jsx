
import { useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import "../styles/catalog.css";

const categories = [
  { id: "all", name: "Все товары" },
  { id: "textile", name: "Текстиль" },
  { id: "kitchen", name: "Кухня" },
  { id: "decor", name: "Декор" }
];

export default function Catalog() {
  const [category, setCategory] = useState("all");

  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");

  const [appliedFrom, setAppliedFrom] = useState("");
  const [appliedTo, setAppliedTo] = useState("");

  const [sort, setSort] = useState("default");
  const [error, setError] = useState("");

  function applyFilters(event) {
    event.preventDefault();

    if (
      priceFrom !== "" &&
      priceTo !== "" &&
      Number(priceFrom) > Number(priceTo)
    ) {
      setError(
        "Минимальная цена не может быть больше максимальной."
      );
      return;
    }

    setAppliedFrom(priceFrom);
    setAppliedTo(priceTo);
    setError("");
  }

  function resetFilters() {
    setCategory("all");
    setPriceFrom("");
    setPriceTo("");
    setAppliedFrom("");
    setAppliedTo("");
    setSort("default");
    setError("");
  }

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "all" ||
      product.category === category;

    const matchesMinPrice =
      appliedFrom === "" ||
      product.price >= Number(appliedFrom);

    const matchesMaxPrice =
      appliedTo === "" ||
      product.price <= Number(appliedTo);

    return (
      matchesCategory &&
      matchesMinPrice &&
      matchesMaxPrice
    );
  });

  const sortedProducts = [...filteredProducts];

  if (sort === "price-asc") {
    sortedProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "price-desc") {
    sortedProducts.sort((a, b) => b.price - a.price);
  }

  if (sort === "name-asc") {
    sortedProducts.sort((a, b) =>
      a.name.localeCompare(b.name, "ru")
    );
  }

  return (
    <>

      {/* Хлебные крошки */}

      <nav
        className="breadcrumbs"
        aria-label="Хлебные крошки"
      >
        <Link to="/">Главная</Link>

        <span aria-hidden="true"> / </span>

        <span aria-current="page">Каталог</span>
      </nav>

      {/* Заголовок каталога */}

      <section className="section intro">

        <span className="eyebrow">
          Каталог
        </span>

        <h1 className="section__title">
          Вещи для уютной жизни
        </h1>

        <p>
          Выбирайте детали, которые делают дом особенным.
        </p>

      </section>

      <div className="catalog-layout">

        {/* Фильтры */}

        <aside className="catalog-filters">

          <h2 className="catalog-filters__title">
            Фильтры
          </h2>

          <form
            className="catalog-filters__form"
            onSubmit={applyFilters}
          >

            {/* Категории */}

            <fieldset className="catalog-filters__fieldset">

              <legend className="catalog-filters__legend">
                Категория
              </legend>

              <div
                className="catalog-filters__categories"
                role="group"
                aria-label="Категории"
              >
                {categories.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={category === item.id}
                    className={
                      `catalog-filters__category ${
                        category === item.id
                          ? "catalog-filters__category--active"
                          : ""
                      }`
                    }
                    onClick={() => setCategory(item.id)}
                  >
                    {item.name}
                  </button>
                ))}
              </div>

            </fieldset>

            {/* Фильтрация по цене */}

            <fieldset className="catalog-filters__fieldset">

              <legend className="catalog-filters__legend">
                Цена, ₽
              </legend>

              <label
                className="catalog-filters__label"
                htmlFor="price-from"
              >
                От
              </label>

              <input
                className="catalog-filters__input"
                id="price-from"
                type="number"
                min="0"
                placeholder="0"
                value={priceFrom}
                onChange={(event) =>
                  setPriceFrom(event.target.value)
                }
              />

              <label
                className="catalog-filters__label"
                htmlFor="price-to"
              >
                До
              </label>

              <input
                className="catalog-filters__input"
                id="price-to"
                type="number"
                min="0"
                placeholder="Без ограничения"
                value={priceTo}
                onChange={(event) =>
                  setPriceTo(event.target.value)
                }
              />

            </fieldset>

            {error && (
              <p
                className="react-catalog-error"
                role="alert"
              >
                {error}
              </p>
            )}

            <button
              className="button button--primary"
              type="submit"
            >
              Применить
            </button>

            <button
              className="button button--secondary"
              type="button"
              onClick={resetFilters}
            >
              Сбросить фильтры
            </button>

          </form>
        </aside>

        {/* Товары */}

        <section className="catalog-products">

          <h2 className="catalog-products__title">
            Наши товары
          </h2>

          <div className="react-catalog-toolbar">

            <p
              className="react-catalog-count"
              aria-live="polite"
            >
              Найдено товаров: {sortedProducts.length}
            </p>

            <div className="react-catalog-sort">

              <label htmlFor="catalog-sort">
                Сортировка:
              </label>

              <select
                id="catalog-sort"
                value={sort}
                onChange={(event) =>
                  setSort(event.target.value)
                }
              >
                <option value="default">
                  По умолчанию
                </option>

                <option value="price-asc">
                  Сначала дешевле
                </option>

                <option value="price-desc">
                  Сначала дороже
                </option>

                <option value="name-asc">
                  По названию
                </option>
              </select>

            </div>
          </div>

          {sortedProducts.length > 0 ? (

            <div className="react-products-grid">

              {sortedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}

            </div>

          ) : (

            <div className="react-catalog-empty">

              <svg
                width="56"
                height="56"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="10" cy="10" r="7" />
                <path d="m15 15 6 6" />
              </svg>

              <h3>Товары не найдены</h3>

              <p>
                По выбранным фильтрам товаров не найдено.
                Попробуйте изменить параметры поиска.
              </p>

              <button
                className="button button--primary"
                type="button"
                onClick={resetFilters}
              >
                Сбросить фильтры
              </button>

            </div>

          )}

        </section>
      </div>
    </>
  );
}
