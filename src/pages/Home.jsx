import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useShop } from "../context/ShopContext";
import { products, getImageUrl } from "../data/products";

export default function Home() {
  const {
    recentProducts,
    clearRecentlyViewed
  } = useShop();

  return (
    <>
      {/* Приветственный блок */}

      <section className="home-hero full-section">
        <div className="hero-copy">

          <span className="eyebrow">
            Коллекция для дома
          </span>

          <h1>
            Уют начинается <em>с мелочей</em>
          </h1>

          <p>
            Красивые и практичные вещи для моментов,
            к которым хочется возвращаться.
            Создайте своё любимое место.
          </p>

          <Link
            className="button button--primary"
            to="/catalog"
          >
            Смотреть коллекцию
          </Link>

        </div>

        <div className="hero-art">
          <picture>
            <source
              media="(max-width: 360px)"
              srcSet={getImageUrl("images/blanket-240.webp")}
            />

            <img
              src={getImageUrl("images/blanket.webp")}
              alt="Иллюстрация мягкого пледа"
              width="418"
              height="418"
              fetchPriority="high"
            />
          </picture>
        </div>
      </section>

      {/* Популярные товары */}

      <section
        className="section home-selection"
        id="popular"
      >
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              Выбрано с заботой
            </span>

            <h2 className="section__title">
              Любимые вещи для дома
            </h2>

            <p>
              Немного красоты и тепла на каждый день.
            </p>
          </div>

          <Link
            className="text-link"
            to="/catalog"
          >
            Весь каталог →
          </Link>
        </div>

        <div className="react-products-grid">
          {products.slice(0, 3).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </section>

      {/* Недавно просмотренные товары */}

      {recentProducts.length > 0 && (
        <section className="section react-recent">

          <div className="section-heading">
            <div>
              <span className="eyebrow">
                Ваши интересы
              </span>

              <h2 className="section__title">
                Недавно просмотренные
              </h2>

              <p>
                Вернитесь к товарам, которые
                вам понравились.
              </p>
            </div>

            <button
              type="button"
              className="button button--secondary"
              onClick={clearRecentlyViewed}
            >
              Очистить историю
            </button>
          </div>

          <div className="react-products-grid">
            {recentProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>

        </section>
      )}

      {/* Информационный блок о проекте */}

      <section
        className="react-home-story"
        aria-labelledby="home-story-title"
      >
        <div className="react-home-story__image">
          <img
            src={getImageUrl("images/candle.webp")}
            alt="Горящая ароматическая свеча"
            width="600"
            height="600"
            loading="lazy"
          />
        </div>

        <div className="react-home-story__content">

          <span className="eyebrow">
            Дом — это чувство
          </span>

          <h2 id="home-story-title">
            Место, где можно быть собой
          </h2>

          <p>
            Уют складывается из любимой кружки,
            мягкого света и пледа под рукой.
            Мы собрали вещи, которые помогают
            замедлиться и почувствовать себя дома.
          </p>

          <Link
            className="button button--primary"
            to="/about"
          >
            Узнать о проекте
          </Link>

        </div>
      </section>
    </>
  );
}