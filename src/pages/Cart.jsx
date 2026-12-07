
import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import {
  formatPrice,
  getImageUrl
} from "../data/products";

import "../styles/shopping.css";

export default function Cart() {
  const {
    cartItems,
    cartCount,
    addToCart,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    total,
    promoCode,
    promoDiscount,
    discountAmount,
    applyPromoCode,
    removePromoCode,
    createOrder,
    profile,
    notify
  } = useShop();

  const navigate = useNavigate();
  const checkoutRef = useRef(null);

  const [promoInput, setPromoInput] = useState("");
  const [promoError, setPromoError] = useState("");
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const [delivery, setDelivery] = useState({
    name: [
      profile.lastName,
      profile.firstName,
      profile.patronymic
    ].filter(Boolean).join(" "),
    email: profile.email || "",
    phone: profile.phone || "",
    city: profile.city || "",
    address: profile.address || "",
    comment: ""
  });

  /* Открытие модального окна */

  useEffect(() => {
    const dialog = checkoutRef.current;

    if (checkoutOpen && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [checkoutOpen]);

  function handleOpenCheckout() {
    setCheckoutOpen(true);
  }

  function handleCloseCheckout() {
    checkoutRef.current?.close();
    setCheckoutOpen(false);
  }

  /* Применение промокода */

  function handlePromoSubmit(event) {
    event.preventDefault();

    const code = promoInput.trim().toUpperCase();

    if (!code) {
      setPromoError("Введите промокод.");
      return;
    }

    const success = applyPromoCode(code);

    if (success) {
      setPromoError("");
      setPromoInput("");
    } else {
      setPromoError("Промокод не найден.");
    }
  }

  /* Удаление промокода */

  function handleRemovePromo() {
    removePromoCode();
    setPromoError("");
    setPromoInput("");
  }

  /* Очистка корзины */

  function handleClearCart() {
    if (window.confirm("Очистить корзину?")) {
      handleCloseCheckout();
      clearCart();
      removePromoCode();
    }
  }

  /* Изменение данных доставки */

  function handleDeliveryChange(event) {
    const { name, value } = event.target;

    setDelivery((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  /* Подтверждение заказа */

  function handleOrderSubmit(event) {
    event.preventDefault();

    const requiredFields = [
      "name",
      "email",
      "phone",
      "city",
      "address"
    ];

    if (
      requiredFields.some(
        (field) => !delivery[field].trim()
      )
    ) {
      notify("Заполните все обязательные поля.");
      return;
    }

    if (cartItems.length === 0) {
      notify("Ваша корзина пуста.");
      return;
    }

    const order = createOrder(delivery);

    if (order) {
      handleCloseCheckout();
      navigate("/purchases");
    } else {
      notify("Не удалось оформить заказ.");
    }
  }

  return (
    <div className="react-shopping-page">

      {/* Хлебные крошки */}

      <nav
        className="breadcrumbs"
        aria-label="Хлебные крошки"
      >
        <Link to="/">Главная</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">Корзина</span>
      </nav>

      {/* Заголовок страницы */}

      <section className="react-shopping-heading">

        <span className="eyebrow">
          Ваши покупки
        </span>

        <h1>Корзина</h1>

        <p>
          Соберите всё необходимое для уютного дома.
        </p>

      </section>

      {/* Пустая корзина */}

      {cartItems.length === 0 ? (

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
            <path d="M2 3h3l3 13h11l3-10H6" />
            <circle cx="9" cy="21" r="1" />
            <circle cx="18" cy="21" r="1" />
          </svg>

          <h2>Ваша корзина пуста</h2>

          <p>
            Загляните в каталог и выберите вещи,
            которые сделают ваш дом уютнее.
          </p>

          <Link
            className="button button--primary"
            to="/catalog"
          >
            Перейти в каталог
          </Link>

        </div>

      ) : (

        <div className="react-cart-layout">

          {/* Список товаров */}

          <section className="react-cart-products">

            <div className="react-cart-toolbar">

              <h2>Товары ({cartCount})</h2>

              <button
                type="button"
                className="react-shopping-text-button"
                onClick={handleClearCart}
              >
                Очистить корзину
              </button>

            </div>

            {cartItems.map((product) => (

              <article
                className="react-cart-item"
                key={product.id}
              >

                <Link
                  to={`/product/${product.id}`}
                  className="react-cart-item__image"
                >
                  <img
                    src={getImageUrl(product.image)}
                    alt={product.alt}
                    width="160"
                    height="160"
                  />
                </Link>

                <div className="react-cart-item__info">

                  <h3>
                    <Link to={`/product/${product.id}`}>
                      {product.name}
                    </Link>
                  </h3>

                  <p>{product.description}</p>

                  <span className="react-cart-item__unit-price">
                    {formatPrice(product.price)} за шт.
                  </span>

                  <div className="react-cart-item__actions">

                    <div
                      className="react-product-card__quantity"
                      role="group"
                      aria-label={`Количество: ${product.name}`}
                    >

                      <button
                        type="button"
                        aria-label={`Уменьшить количество: ${product.name}`}
                        onClick={() =>
                          decreaseQuantity(product.id)
                        }
                      >
                        −
                      </button>

                      <span aria-live="polite">
                        {product.quantity}
                      </span>

                      <button
                        type="button"
                        aria-label={`Увеличить количество: ${product.name}`}
                        onClick={() =>
                          addToCart(product.id)
                        }
                      >
                        +
                      </button>

                    </div>

                    <button
                      type="button"
                      className="react-shopping-text-button"
                      onClick={() =>
                        removeFromCart(product.id)
                      }
                    >
                      Удалить
                    </button>

                  </div>

                </div>

                <strong className="react-cart-item__total">
                  {formatPrice(
                    product.price * product.quantity
                  )}
                </strong>

              </article>

            ))}

            <Link
              className="button button--secondary"
              to="/catalog"
            >
              ← Продолжить покупки
            </Link>

          </section>

          {/* Итоговая стоимость */}

          <aside className="react-cart-summary">

            <h2>Ваш заказ</h2>

            <div className="react-cart-summary__row">
              <span>Количество товаров</span>
              <span>{cartCount}</span>
            </div>

            <div className="react-cart-summary__row">
              <span>Стоимость товаров</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            {discountAmount > 0 && (

              <div className="react-cart-summary__row react-cart-discount">

                <span>Скидка ({promoDiscount}%)</span>

                <span>
                  −{formatPrice(discountAmount)}
                </span>

              </div>

            )}

            {/* Промокод */}

            <div className="react-promo">

              <h3>Промокод</h3>

              {promoCode ? (

                <div className="react-promo-applied">

                  <div>

                    <strong>{promoCode}</strong>

                    <p>
                      Скидка {promoDiscount}% применена
                    </p>

                  </div>

                  <button
                    type="button"
                    className="react-shopping-text-button"
                    onClick={handleRemovePromo}
                  >
                    Удалить
                  </button>

                </div>

              ) : (

                <form onSubmit={handlePromoSubmit}>

                  <label htmlFor="promo-code">
                    Введите код для получения скидки
                  </label>

                  <div className="react-promo__field">

                    <input
                      id="promo-code"
                      type="text"
                      value={promoInput}
                      placeholder="Промокод"
                      maxLength={30}
                      onChange={(event) => {
                        setPromoInput(event.target.value);
                        setPromoError("");
                      }}
                    />

                    <button
                      type="submit"
                      className="button button--primary"
                    >
                      Применить
                    </button>

                  </div>

                  {promoError && (

                    <p
                      className="react-promo-error"
                      role="alert"
                    >
                      {promoError}
                    </p>

                  )}

                </form>

              )}

            </div>

            {/* Итог */}

            <div className="react-cart-summary__total">

              <span>Итого</span>

              <strong>{formatPrice(total)}</strong>

            </div>

            <button
              type="button"
              className="button button--primary react-checkout-button"
              onClick={handleOpenCheckout}
              aria-haspopup="dialog"
            >
              Оформить заказ
            </button>

            <p className="react-cart-summary__note">
              Оформление заказа доступно в демонстрационном
              режиме. Оплата не производится.
            </p>

          </aside>

        </div>

      )}

      {/* Модальное окно оформления заказа */}

      {checkoutOpen && cartItems.length > 0 && (

        <dialog
          ref={checkoutRef}
          id="checkout-section"
          className="react-checkout react-checkout-modal"
          aria-labelledby="checkout-title"
          onClose={() => setCheckoutOpen(false)}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              const rect =
                event.currentTarget.getBoundingClientRect();

              if (
                event.clientX < rect.left ||
                event.clientX > rect.right ||
                event.clientY < rect.top ||
                event.clientY > rect.bottom
              ) {
                handleCloseCheckout();
              }
            }
          }}
        >

          <div className="react-checkout__heading">

            <h2 id="checkout-title">
              Оформление заказа
            </h2>

            <button
              type="button"
              className="react-checkout-close"
              onClick={handleCloseCheckout}
              aria-label="Закрыть оформление заказа"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

          </div>

          <form
            className="react-checkout__form"
            onSubmit={handleOrderSubmit}
          >

            <label>

              Фамилия, имя, отчество

              <input
                type="text"
                name="name"
                value={delivery.name}
                onChange={handleDeliveryChange}
                autoComplete="name"
                placeholder="Введите ФИО"
                required
              />

            </label>

            <label>

              Электронная почта

              <input
                type="email"
                name="email"
                value={delivery.email}
                onChange={handleDeliveryChange}
                autoComplete="email"
                placeholder="example@mail.ru"
                required
              />

            </label>

            <label>

              Телефон

              <input
                type="tel"
                name="phone"
                value={delivery.phone}
                onChange={handleDeliveryChange}
                autoComplete="tel"
                placeholder="+7 (999) 000-00-00"
                required
              />

            </label>

            <label>

              Город

              <input
                type="text"
                name="city"
                value={delivery.city}
                onChange={handleDeliveryChange}
                autoComplete="address-level2"
                placeholder="Введите город"
                required
              />

            </label>

            <label className="react-checkout__wide">

              Адрес доставки

              <input
                type="text"
                name="address"
                value={delivery.address}
                onChange={handleDeliveryChange}
                autoComplete="street-address"
                placeholder="Улица, дом, квартира"
                required
              />

            </label>

            <label className="react-checkout__wide">

              Комментарий к заказу

              <textarea
                name="comment"
                rows="4"
                value={delivery.comment}
                onChange={handleDeliveryChange}
                placeholder="Дополнительная информация"
              />

            </label>

            <div className="react-checkout__wide react-checkout__bottom">

              <strong>
                Итого: {formatPrice(total)}
              </strong>

              <button
                type="submit"
                className="button button--primary"
              >
                Подтвердить заказ
              </button>

            </div>

          </form>

        </dialog>

      )}

    </div>
  );
}
