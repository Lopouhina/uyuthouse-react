
import { Link } from "react-router-dom";
import { getImageUrl } from "../data/products";

export default function Footer() {
  return (
    <footer className="site-footer">

      <div className="footer-grid">

        <div>
          <Link className="footer-brand" to="/">
            <img
              src={getImageUrl("images/logo.svg")}
              alt=""
              width="46"
              height="46"
            />
            УютХаус
          </Link>

          <p>Тепло в каждой детали.</p>
        </div>

        <nav aria-label="Навигация в подвале">

          <h2>Навигация</h2>

          <Link to="/">Главная</Link>

          <Link to="/catalog">Каталог</Link>

          <Link to="/favorites">Избранное</Link>

          <Link to="/cart">Корзина</Link>

          <Link to="/purchases">Мои покупки</Link>

          <Link to="/feedback">Обратная связь</Link>

          <Link to="/about">О проекте</Link>

          <Link to="/about#contacts">Контакты</Link>

        </nav>

        <div>

          <h2>Контакты</h2>

          <a
            href="https://t.me/y_e_pppp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              className="footer-social-icon"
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
              className="footer-social-icon"
              src={getImageUrl("images/icon-vk.svg")}
              alt=""
            />
            ВКонтакте
          </a>

          <a href="mailto:lipopo0904@mail.ru">
            <img
              className="footer-social-icon"
              src={getImageUrl("images/icon-mail.svg")}
              alt=""
            />
            Почта
          </a>

        </div>
      </div>

      <p className="footer-copy">
        © 2026 УютХаус. Все права защищены.
        Учебный проект.
      </p>

    </footer>
  );
}
