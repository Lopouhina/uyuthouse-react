
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef
} from "react";

import { products } from "../data/products";

const ShopContext = createContext(null);

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Ошибка сохранения данных:", error);
    }
  }, [key, value]);

  return [value, setValue];
}

const initialProfile = {
  firstName: "",
  lastName: "",
  patronymic: "",
  email: "",
  phone: "",
  birthDate: "",
  city: "",
  address: "",
  avatar: ""
};

const promoCodes = {
  COZY10: 10,
  HOME15: 15,
  WELCOME20: 20
};

export function ShopProvider({ children }) {
  const [cart, setCart] = useLocalStorage(
    "uyuthouse-react-cart", {}
  );

  const [favorites, setFavorites] = useLocalStorage(
    "uyuthouse-react-favorites", []
  );

  const [theme, setTheme] = useLocalStorage(
    "uyuthouse-react-theme", "light"
  );

  const [profile, setProfile] = useLocalStorage(
    "uyuthouse-react-profile", initialProfile
  );

  const [orders, setOrders] = useLocalStorage(
    "uyuthouse-react-orders", []
  );

  const [recentlyViewed, setRecentlyViewed] = useLocalStorage(
    "uyuthouse-react-recent", []
  );

  const [reviews, setReviews] = useLocalStorage(
    "uyuthouse-react-reviews", {}
  );

  const [promoCode, setPromoCode] = useLocalStorage(
    "uyuthouse-react-promo", ""
  );

  const [notification, setNotification] = useState("");
  const notificationTimer = useRef(null);

  // Всплывающие уведомления

  function notify(message) {
    setNotification(message);

    clearTimeout(notificationTimer.current);

    notificationTimer.current = setTimeout(() => {
      setNotification("");
    }, 3000);
  }

  useEffect(() => {
    return () => clearTimeout(notificationTimer.current);
  }, []);

  // Светлая и тёмная тема

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.body.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    setTheme((previous) =>
      previous === "light" ? "dark" : "light"
    );
  }

  // Избранное

  function toggleFavorite(id) {
    const isFavorite = favorites.includes(id);

    setFavorites((previous) =>
      isFavorite
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );

    notify(
      isFavorite
        ? "Товар удалён из избранного"
        : "Товар добавлен в избранное"
    );
  }

  function isFavorite(id) {
    return favorites.includes(id);
  }

  // Корзина

  function addToCart(id) {
    const product = products.find((item) => item.id === id);

    if (!product || !product.inStock) return;

    setCart((previous) => ({
      ...previous,
      [id]: (previous[id] || 0) + 1
    }));

    notify("Товар добавлен в корзину");
  }

  function decreaseQuantity(id) {
    setCart((previous) => {
      const updated = { ...previous };

      if ((updated[id] || 0) <= 1) {
        delete updated[id];
      } else {
        updated[id] -= 1;
      }

      return updated;
    });
  }

  function removeFromCart(id) {
    setCart((previous) => {
      const updated = { ...previous };
      delete updated[id];
      return updated;
    });

    notify("Товар удалён из корзины");
  }

  function clearCart() {
    setCart({});
    setPromoCode("");
  }

  function getQuantity(id) {
    return cart[id] || 0;
  }

  const cartItems = products
    .filter((product) => cart[product.id] > 0)
    .map((product) => ({
      ...product,
      quantity: cart[product.id]
    }));

  const cartCount = cartItems.reduce(
    (sum, product) => sum + product.quantity,
    0
  );

  const favoritesCount = favorites.length;

  const subtotal = cartItems.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );

  // Промокоды и скидки

  const promoDiscount = Object.hasOwn(promoCodes, promoCode)
    ? promoCodes[promoCode]
    : 0;

  const discountAmount = Math.round(
    subtotal * promoDiscount / 100
  );

  const total = subtotal - discountAmount;

  function applyPromoCode(value) {
    const code = value.trim().toUpperCase();

    if (!Object.hasOwn(promoCodes, code)) {
      notify("Промокод не найден");
      return false;
    }

    setPromoCode(code);
    notify(`Промокод применён: скидка ${promoCodes[code]}%`);

    return true;
  }

  function removePromoCode() {
    setPromoCode("");
    notify("Промокод удалён");
  }

  // Личный кабинет

  function updateProfile(data) {
    setProfile((previous) => ({
      ...previous,
      ...data
    }));

    notify("Данные профиля сохранены");
  }

  function resetProfile() {
    setProfile(initialProfile);
    notify("Данные профиля очищены");
  }

  // История покупок

  function createOrder(deliveryData = {}) {
    if (cartItems.length === 0) {
      notify("Корзина пуста");
      return null;
    }

    const order = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      items: cartItems.map((item) => ({ ...item })),
      subtotal,
      discount: discountAmount,
      promoCode,
      total,
      delivery: deliveryData,
      status: "Оформлен"
    };

    setOrders((previous) => [order, ...previous]);

    clearCart();

    notify("Заказ успешно оформлен");

    return order;
  }

  function repeatOrder(orderId) {
    const order = orders.find(
      (item) => item.id === orderId
    );

    if (!order) return;

    setCart((previous) => {
      const updated = { ...previous };

      order.items.forEach((item) => {
        const product = products.find(
          (product) => product.id === item.id
        );

        if (product?.inStock) {
          updated[item.id] =
            (updated[item.id] || 0) + item.quantity;
        }
      });

      return updated;
    });

    notify("Доступные товары заказа добавлены в корзину");
  }

  // Недавно просмотренные товары

  function addRecentlyViewed(id) {
    setRecentlyViewed((previous) => [
      id,
      ...previous.filter((item) => item !== id)
    ].slice(0, 6));
  }

  function clearRecentlyViewed() {
    setRecentlyViewed([]);
    notify("История просмотров очищена");
  }

  const recentProducts = recentlyViewed
    .map((id) =>
      products.find((product) => product.id === id)
    )
    .filter(Boolean);

  // Отзывы

  function addReview(productId, review) {
    const newReview = {
      ...review,
      id: Date.now().toString(),
      date: new Date().toISOString()
    };

    setReviews((previous) => ({
      ...previous,
      [productId]: [
        newReview,
        ...(previous[productId] || [])
      ]
    }));

    notify("Отзыв успешно добавлен");
  }

  function getReviews(productId) {
    return reviews[productId] || [];
  }

  const value = {
    cart,
    cartItems,
    cartCount,
    addToCart,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    getQuantity,

    favorites,
    favoritesCount,
    toggleFavorite,
    isFavorite,

    theme,
    toggleTheme,

    profile,
    updateProfile,
    resetProfile,

    orders,
    createOrder,
    repeatOrder,

    promoCode,
    promoDiscount,
    discountAmount,
    subtotal,
    total,
    applyPromoCode,
    removePromoCode,

    recentlyViewed,
    recentProducts,
    addRecentlyViewed,
    clearRecentlyViewed,

    reviews,
    addReview,
    getReviews,

    notification,
    notify
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useShop() {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error(
      "useShop должен использоваться внутри ShopProvider"
    );
  }

  return context;
}
