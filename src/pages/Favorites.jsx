import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import "../styles/shopping.css";

export default function Favorites() {
  const { favorites } = useShop();

  const favoriteProducts = products.filter((product) =>
    favorites.includes(product.id)
  );

  return (
    <div className="react-shopping-page">

      <nav
        className="breadcrumbs"
        aria-label="Хлебные крошки"
      >
        <Link to="/">Главная</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">Избранное</span>
      </nav>

      <section className="react-shopping-heading">
        <span className="eyebrow">
          Ваш выбор
        </span>

        <h1>Избранное</h1>

        <p>
          Сохраняйте любимые вещи, чтобы вернуться
          к ним в любое время.
        </p>
      </section>

      {favoriteProducts.length > 0 ? (
        <section>
          <h2 className="react-shopping-subtitle">
            Сохранённые товары
          </h2>

          <p className="react-shopping-count">
            Товаров: {favoriteProducts.length}
          </p>

          <div className="react-products-grid">
            {favoriteProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </section>
      ) : (
        <div className="react-shopping-empty">

          <svg
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
          </svg>

          <h2>Здесь пока ничего нет</h2>

          <p>
            Добавляйте понравившиеся товары в избранное,
            нажимая на сердечко.
          </p>

          <Link
            className="button button--primary"
            to="/catalog"
          >
            Перейти в каталог
          </Link>

        </div>
      )}

    </div>
  );
}