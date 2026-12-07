import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import {
  formatPrice,
  getImageUrl
} from "../data/products";

import "../styles/shopping.css";
import "../styles/purchases.css";

export default function Purchases() {
  const {
    orders,
    repeatOrder,
    notify
  } = useShop();

  const navigate = useNavigate();

  const [expandedOrders, setExpandedOrders] = useState([]);

  function toggleOrder(id) {
    setExpandedOrders((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  function handleRepeat(id) {
    repeatOrder(id);
    notify("Товары из заказа добавлены в корзину.");
    navigate("/cart");
  }

  const sortedOrders = [...orders].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const totalSpent = orders.reduce(
    (sum, order) => sum + order.total,
    0
  );

  return (
    <div className="react-shopping-page">

      <nav
        className="breadcrumbs"
        aria-label="Хлебные крошки"
      >
        <Link to="/">Главная</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">Мои покупки</span>
      </nav>

      <section className="react-shopping-heading">

        <span className="eyebrow">
          История заказов
        </span>

        <h1>Мои покупки</h1>

        <p>
          Все ваши заказы и любимые покупки в одном месте.
        </p>

      </section>

      {orders.length === 0 ? (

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
            <rect x="4" y="7" width="16" height="14" rx="2" />
            <path d="M8 9V6a4 4 0 0 1 8 0v3" />
          </svg>

          <h2>У вас пока нет заказов</h2>

          <p>
            После оформления покупки информация о ней
            появится на этой странице.
          </p>

          <Link
            to="/catalog"
            className="button button--primary"
          >
            Перейти в каталог
          </Link>

        </div>

      ) : (

        <>

          {/* Статистика покупок */}

          <section
            className="react-purchases-stats"
            aria-label="Статистика покупок"
          >

            <div>
              <span>Всего заказов</span>
              <strong>{orders.length}</strong>
            </div>

            <div>
              <span>Куплено товаров</span>
              <strong>
                {orders.reduce(
                  (sum, order) =>
                    sum + order.items.reduce(
                      (count, item) =>
                        count + item.quantity,
                      0
                    ),
                  0
                )}
              </strong>
            </div>

            <div>
              <span>Общая стоимость заказов</span>
              <strong>{formatPrice(totalSpent)}</strong>
            </div>

          </section>

          <h2 className="react-shopping-subtitle">
            Ваши заказы
          </h2>

          <div className="react-orders-list">

            {sortedOrders.map((order) => {
              const expanded = expandedOrders.includes(
                order.id
              );

              return (
                <article
                  className="react-order"
                  key={order.id}
                >

                  <div className="react-order__header">

                    <div>

                      <h3>Заказ №{order.id}</h3>

                      <time dateTime={order.date}>
                        {new Date(order.date).toLocaleString(
                          "ru-RU",
                          {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit"
                          }
                        )}
                      </time>

                    </div>

                    <span className="react-order__status">
                      {order.status || "Оформлен"}
                    </span>

                  </div>

                  {/* Фотографии товаров */}

                  <div className="react-order__preview">

                    {order.items.map((item) => (

                      <Link
                        key={item.id}
                        to={`/product/${item.id}`}
                        className="react-order__preview-item"
                      >

                        <img
                          src={getImageUrl(item.image)}
                          alt={item.alt || item.name}
                          width="90"
                          height="90"
                          loading="lazy"
                        />

                        <span>{item.quantity} шт.</span>

                      </Link>

                    ))}

                  </div>

                  <div className="react-order__bottom">

                    <div className="react-order__price">
                      <span>Стоимость заказа</span>
                      <strong>
                        {formatPrice(order.total)}
                      </strong>
                    </div>

                    <div className="react-order__actions">

                      <button
                        type="button"
                        className="button button--secondary"
                        aria-expanded={expanded}
                        aria-controls={`order-${order.id}`}
                        onClick={() => toggleOrder(order.id)}
                      >
                        {expanded
                          ? "Скрыть детали"
                          : "Подробнее"}
                      </button>

                      <button
                        type="button"
                        className="button button--primary"
                        onClick={() => handleRepeat(order.id)}
                      >
                        Повторить заказ
                      </button>

                    </div>

                  </div>

                  {/* Подробности заказа */}

                  <div
                    id={`order-${order.id}`}
                    className="react-order__details"
                    hidden={!expanded}
                  >

                    <h4>Состав заказа</h4>

                    {order.items.map((item) => (

                      <div
                        className="react-order__detail-row"
                        key={item.id}
                      >
                        <Link to={`/product/${item.id}`}>
                          {item.name}
                        </Link>

                        <span>{item.quantity} шт.</span>

                        <strong>
                          {formatPrice(
                            item.price * item.quantity
                          )}
                        </strong>
                      </div>

                    ))}

                    <div className="react-order__summary">

                      <div>
                        <span>Стоимость товаров</span>
                        <span>
                          {formatPrice(order.subtotal)}
                        </span>
                      </div>

                      {order.discount > 0 && (
                        <div>
                          <span>
                            Скидка {order.promoCode || ""}
                          </span>

                          <span className="react-order__discount">
                            −{formatPrice(order.discount)}
                          </span>
                        </div>
                      )}

                      <div>
                        <strong>Итого</strong>
                        <strong>
                          {formatPrice(order.total)}
                        </strong>
                      </div>

                    </div>

                    {order.delivery && (

                      <div className="react-order__delivery">

                        <h4>Данные доставки</h4>

                        <p>{order.delivery.name}</p>

                        <p>
                          {[
                            order.delivery.city,
                            order.delivery.address
                          ].filter(Boolean).join(", ")}
                        </p>

                        <p>{order.delivery.phone}</p>
                        <p>{order.delivery.email}</p>

                        {order.delivery.comment && (
                          <p>
                            Комментарий: {order.delivery.comment}
                          </p>
                        )}

                      </div>

                    )}

                  </div>

                </article>
              );
            })}

          </div>

        </>

      )}

    </div>
  );
}