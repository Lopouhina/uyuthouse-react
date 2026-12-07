
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { useShop } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";

import {
  products,
  categories,
  getProductById,
  getImageUrl,
  formatPrice
} from "../data/products";

import "../styles/product.css";

export default function Product() {
  const { id } = useParams();

  const product = getProductById(id);

  const {
    isFavorite,
    toggleFavorite,
    getQuantity,
    addToCart,
    decreaseQuantity,
    addRecentlyViewed,
    getReviews,
    addReview,
    profile,
    notify
  } = useShop();

  const lastViewed = useRef(null);

  const [reviewName, setReviewName] = useState(
    profile.firstName || ""
  );

  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");

  /* Сохранение истории просмотров */

  useEffect(() => {
    if (product && lastViewed.current !== product.id) {
      lastViewed.current = product.id;
      addRecentlyViewed(product.id);
    }
  }, [product, addRecentlyViewed]);

  /* Если товар не найден */

  if (!product) {
    return (
      <section className="react-placeholder">
        <h1>Товар не найден</h1>

        <p>
          Возможно, товар был удалён или ссылка неверна.
        </p>

        <Link
          className="button button--primary"
          to="/catalog"
        >
          Вернуться в каталог
        </Link>
      </section>
    );
  }

  const favorite = isFavorite(product.id);
  const quantity = getQuantity(product.id);
  const productReviews = getReviews(product.id);

  const averageRating = productReviews.length
    ? (
        productReviews.reduce(
          (sum, review) => sum + Number(review.rating),
          0
        ) / productReviews.length
      ).toFixed(1)
    : null;

  const relatedProducts = products
    .filter(
      (item) =>
        item.category === product.category &&
        item.id !== product.id
    )
    .slice(0, 3);

  /* Добавление отзыва */

  function handleReviewSubmit(event) {
    event.preventDefault();

    if (!reviewName.trim() || !reviewText.trim()) {
      notify("Заполните все поля отзыва.");
      return;
    }

    addReview(product.id, {
      name: reviewName.trim(),
      rating: Number(rating),
      text: reviewText.trim()
    });

    setReviewText("");
    setRating(5);

    notify("Спасибо! Ваш отзыв добавлен.");
  }

  return (
    <div className="react-product-page">

      {/* Хлебные крошки */}

      <nav
        className="breadcrumbs"
        aria-label="Хлебные крошки"
      >
        <Link to="/">Главная</Link>

        <span aria-hidden="true"> / </span>

        <Link to="/catalog">Каталог</Link>

        <span aria-hidden="true"> / </span>

        <span aria-current="page">
          {product.name}
        </span>
      </nav>

      {/* Основная информация */}

      <section className="react-product-detail">

        <div className="react-product-detail__media">

          <img
            src={getImageUrl(product.image)}
            alt={product.alt}
            width="600"
            height="600"
            fetchPriority="high"
          />

          <button
            type="button"
            className={`react-product-detail__favorite ${
              favorite ? "is-favorite" : ""
            }`}
            aria-label={
              favorite
                ? "Удалить из избранного"
                : "Добавить в избранное"
            }
            aria-pressed={favorite}
            onClick={() => toggleFavorite(product.id)}
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill={favorite ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
            </svg>
          </button>

        </div>

        <div className="react-product-detail__info">

          <span className="eyebrow">
            {categories[product.category]}
          </span>

          <h1>{product.name}</h1>

          {averageRating && (
            <a
              className="react-product-detail__rating"
              href="#product-reviews"
              onClick={(event) => {
                event.preventDefault();

                document
                  .getElementById("product-reviews")
                  ?.scrollIntoView({
                    block: "start"
                  });
              }}
            >
              <span aria-hidden="true">★</span>

              {averageRating} · Отзывов:{" "}
              {productReviews.length}
            </a>
          )}

          <p className="react-product-detail__description">
            {product.description}
          </p>

          <p className="react-product-detail__price">
            {formatPrice(product.price)}
          </p>

          <span
            className={`react-product-detail__stock ${
              product.inStock ? "in-stock" : "out-of-stock"
            }`}
          >
            {product.inStock
              ? "● В наличии"
              : "● Нет в наличии"}
          </span>

          {/* Характеристики */}

          <dl className="react-product-detail__specs">

            <div>
              <dt>Категория</dt>
              <dd>{categories[product.category]}</dd>
            </div>

            <div>
              <dt>Материал</dt>
              <dd>{product.material}</dd>
            </div>

            <div>
              <dt>Артикул</dt>
              <dd>{product.id.toUpperCase()}</dd>
            </div>

          </dl>

          {/* Управление корзиной */}

          <div className="react-product-detail__actions">

            {!product.inStock ? (

              <button
                className="button button--primary"
                type="button"
                disabled
              >
                Нет в наличии
              </button>

            ) : quantity === 0 ? (

              <button
                className="button button--primary"
                type="button"
                onClick={() => addToCart(product.id)}
              >
                Добавить в корзину
              </button>

            ) : (

              <div
                className="react-product-card__quantity"
                role="group"
                aria-label="Количество товара"
              >
                <button
                  type="button"
                  aria-label="Уменьшить количество"
                  onClick={() =>
                    decreaseQuantity(product.id)
                  }
                >
                  −
                </button>

                <span aria-live="polite">
                  {quantity}
                </span>

                <button
                  type="button"
                  aria-label="Увеличить количество"
                  onClick={() =>
                    addToCart(product.id)
                  }
                >
                  +
                </button>
              </div>

            )}

            {quantity > 0 && (
              <Link
                className="button button--secondary"
                to="/cart"
              >
                Перейти в корзину
              </Link>
            )}

          </div>

        </div>
      </section>

      {/* Отзывы */}

      <section
        className="react-product-reviews"
        id="product-reviews"
      >
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              Ваше мнение важно
            </span>

            <h2 className="section__title">
              Отзывы покупателей
            </h2>
          </div>
        </div>

        <div className="react-product-reviews__layout">

          {/* Список отзывов */}

          <div className="react-product-reviews__list">

            {productReviews.length === 0 ? (

              <div className="react-review-card">
                <h3>Пока нет отзывов</h3>

                <p>
                  Станьте первым, кто поделится
                  впечатлениями об этом товаре.
                </p>
              </div>

            ) : (

              [...productReviews]
                .reverse()
                .map((review) => (

                  <article
                    className="react-review-card"
                    key={review.id}
                  >
                    <div className="react-review-card__header">

                      <h3>{review.name}</h3>

                      <time dateTime={review.date}>
                        {new Date(
                          review.date
                        ).toLocaleDateString("ru-RU")}
                      </time>

                    </div>

                    <div
                        className="react-review-stars"
                        role="img"
                        aria-label={`Оценка ${review.rating} из 5`}
                        >
                      <span aria-hidden="true">
                        {"★".repeat(Number(review.rating))}
                        {"☆".repeat(5 - Number(review.rating))}
                      </span>
                    </div>

                    <p>{review.text}</p>
                  </article>

                ))

            )}

          </div>

          {/* Форма отзыва */}

          <form
            className="react-review-form"
            onSubmit={handleReviewSubmit}
          >
            <h3>Оставить отзыв</h3>

            <label htmlFor="review-name">
              Ваше имя
            </label>

            <input
              id="review-name"
              type="text"
              value={reviewName}
              onChange={(event) =>
                setReviewName(event.target.value)
              }
              placeholder="Введите имя"
              maxLength={50}
              required
            />

            <fieldset className="react-rating-field">

              <legend>Ваша оценка</legend>

              <div className="react-rating-stars">

                {[1, 2, 3, 4, 5].map((value) => (

                  <label
                    key={value}
                    className={
                      value <= rating ? "is-selected" : ""
                    }
                  >
                    <input
                      type="radio"
                      name="rating"
                      value={value}
                      checked={rating === value}
                      onChange={() => setRating(value)}
                      aria-label={`Оценка ${value} из 5`}
                    />

                    <span aria-hidden="true">
                      {value <= rating ? "★" : "☆"}
                    </span>
                  </label>

                ))}

              </div>
            </fieldset>

            <label htmlFor="review-text">
              Ваш отзыв
            </label>

            <textarea
              id="review-text"
              rows="5"
              value={reviewText}
              onChange={(event) =>
                setReviewText(event.target.value)
              }
              placeholder="Расскажите о своих впечатлениях..."
              maxLength={1000}
              required
            />

            <small>
              {reviewText.length} / 1000 символов
            </small>

            <button
              type="submit"
              className="button button--primary"
            >
              Отправить отзыв
            </button>

          </form>

        </div>
      </section>

      {/* Похожие товары */}

      {relatedProducts.length > 0 && (

        <section className="react-related-products">

          <div className="section-heading">
            <div>
              <span className="eyebrow">
                Вам может понравиться
              </span>

              <h2 className="section__title">
                Похожие товары
              </h2>
            </div>

            <Link
              className="text-link"
              to="/catalog"
            >
              Весь каталог →
            </Link>
          </div>

          <div className="react-products-grid">

            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
              />
            ))}

          </div>

        </section>

      )}

    </div>
  );
}
