
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import "../styles/header.css";

function Icon({ name }) {
  const icons = {
    home: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v12h14V9M9 21v-8h6v8" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="7" r="4" />
        <path d="M4 22v-2a8 8 0 0 1 16 0v2" />
      </>
    ),
    moon: (
      <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1a9 9 0 1 0 10.25 10.25Z" />
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2" />
      </>
    ),
    menu: (
      <path d="M2 7h20M2 17h13" />
    ),
    close: (
      <path d="m6 6 12 12M18 6 6 18" />
    ),
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 5 5" />
      </>
    ),
    catalog: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
    ),
    cart: (
      <>
        <path d="M2 3h3l3 13h11l3-10H6" />
        <circle cx="9" cy="21" r="1" />
        <circle cx="18" cy="21" r="1" />
      </>
    ),
    purchases: (
      <>
        <rect x="4" y="7" width="16" height="14" rx="2" />
        <path d="M8 9V6a4 4 0 0 1 8 0v3" />
      </>
    ),
    message: (
      <path d="M21 11a9 9 0 0 1-9 9H3l2-5a9 9 0 1 1 16-4Z" />
    ),
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v6M12 7h.01" />
      </>
    )
  };

  return (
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
      {icons[name]}
    </svg>
  );
}

export default function Header() {
  const {
    theme,
    toggleTheme,
    cartCount,
    favoritesCount
  } = useShop();

  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  const navigate = useNavigate();

  function handleSearch(event) {
    event.preventDefault();

    const value = query.trim();

    if (!value) return;

    navigate(`/search?q=${encodeURIComponent(value)}`);
    setMenuOpen(false);
  }

  const links = [
    {
      to: "/",
      label: "Главная",
      icon: "home"
    },
    {
      to: "/catalog",
      label: "Каталог",
      icon: "catalog"
    },
    {
      to: "/favorites",
      label: "Избранное",
      icon: "heart",
      count: favoritesCount
    },
    {
      to: "/cart",
      label: "Корзина",
      icon: "cart",
      count: cartCount
    }
  ];

  const menuLinks = [
    {
      to: "/purchases",
      label: "Мои покупки",
      icon: "purchases"
    },
    {
      to: "/feedback",
      label: "Обратная связь",
      icon: "message"
    },
    {
      to: "/about",
      label: "О проекте",
      icon: "info"
    }
  ];

  return (
    <header
      className="react-header"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setMenuOpen(false);
        }
      }}
    >
      <div className="react-header__container">

        <div className="react-header__top">

          {/* Логотип */}

          <Link
            to="/"
            className="react-header__logo"
            onClick={() => setMenuOpen(false)}
          >
            <Icon name="home" />
            <span>УютХаус</span>
          </Link>

          {/* Основная навигация */}

          <nav
            className="react-header__nav"
            aria-label="Основная навигация"
          >
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `react-header__link${isActive ? " is-active" : ""}`
                }
              >
                <span className="react-header__nav-icon">
                  <Icon name={link.icon} />
                </span>

                <span>{link.label}</span>

                {link.count > 0 && (
                  <span className="react-header__count">
                    {link.count}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Иконки справа */}

          <div className="react-header__actions">

            <NavLink
              to="/account"
              className="react-header__icon"
              aria-label="Личный кабинет"
              title="Личный кабинет"
              onClick={() => setMenuOpen(false)}
            >
              <Icon name="user" />
            </NavLink>

            <button
              type="button"
              className="react-header__icon"
              onClick={toggleTheme}
              aria-label={
                theme === "light"
                  ? "Включить тёмную тему"
                  : "Включить светлую тему"
              }
              title="Переключить тему"
            >
              <Icon
                name={theme === "light" ? "moon" : "sun"}
              />
            </button>

            {/* Выпадающее меню */}

            <div className="react-header__menu-wrapper">

              <button
                type="button"
                className="react-header__icon"
                aria-label={
                  menuOpen ? "Закрыть меню" : "Открыть меню"
                }
                aria-expanded={menuOpen}
                aria-controls="header-dropdown"
                onClick={() => setMenuOpen((previous) => !previous)}
              >
                <Icon name={menuOpen ? "close" : "menu"} />
              </button>

              <nav
                id="header-dropdown"
                className="react-header__dropdown"
                aria-label="Дополнительная навигация"
                hidden={!menuOpen}
              >
                {menuLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                  >
                    <Icon name={link.icon} />
                    <span>{link.label}</span>
                  </NavLink>
                ))}
              </nav>

            </div>
          </div>
        </div>

        {/* Поисковая строка */}

        <form
          className="react-header__search"
          onSubmit={handleSearch}
          role="search"
        >
          <div className="react-header__search-field">
            <Icon name="search" />

            <input
              type="search"
              value={query}
              onChange={(event) =>
                setQuery(event.target.value)
              }
              placeholder="Поиск по сайту..."
              aria-label="Поиск по сайту"
              required
            />
          </div>

          <button type="submit">
            Найти
          </button>
        </form>

      </div>
    </header>
  );
}
