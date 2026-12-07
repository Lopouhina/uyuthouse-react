
import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { formatPrice, getImageUrl } from "../data/products";
import "../styles/product-card.css";

export default function ProductCard({ product }) {
  const {
    isFavorite,
    toggleFavorite,
    getQuantity,
    addToCart,
    decreaseQuantity
  } = useShop();

  const favorite = isFavorite(product.id);
  const quantity = getQuantity(product.id);
  const productUrl = `/product/${product.id}`;

  return (
    <article className="react-product-card">

      <div className="react-product-card__media">

        <Link to={productUrl}>
          <img
            className="react-product-card__image"
            src={getImageUrl(product.image)}
            alt={product.alt}
            loading="lazy"
            width="400"
            height="300"
          />
        </Link>

        <button
          type="button"
          className={`react-product-card__favorite ${
            favorite ? "is-favorite" : ""
          }`}
          aria-label={
            favorite
              ? `Удалить ${product.name} из избранного`
              : `Добавить ${product.name} в избранное`
          }
          aria-pressed={favorite}
          onClick={() => toggleFavorite(product.id)}
        >
          <svg
            width="24"
            height="24"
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

      <div className="react-product-card__content">

        <h3 className="react-product-card__title">
          <Link to={productUrl}>
            {product.name}
          </Link>
        </h3>

        <p className="react-product-card__description">
          {product.description}
        </p>

        <div className="react-product-card__bottom">

          <span className="react-product-card__price">
            {formatPrice(product.price)}
          </span>

          {!product.inStock ? (
            <button
              type="button"
              className="react-product-card__add"
              disabled
            >
              Нет в наличии
            </button>
          ) : quantity === 0 ? (
            <button
              type="button"
              className="react-product-card__add"
              onClick={() => addToCart(product.id)}
            >
              В корзину
            </button>
          ) : (
            <div
              className="react-product-card__quantity"
              role="group"
              aria-label={`Количество: ${product.name}`}
            >
              <button
                type="button"
                aria-label={`Уменьшить количество: ${product.name}`}
                onClick={() => decreaseQuantity(product.id)}
              >
                −
              </button>

              <span aria-live="polite">
                {quantity}
              </span>

              <button
                type="button"
                aria-label={`Увеличить количество: ${product.name}`}
                onClick={() => addToCart(product.id)}
              >
                +
              </button>
            </div>
          )}

        </div>
      </div>
    </article>
  );
}
