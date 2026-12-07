
import { useEffect } from "react";
import {
  Routes,
  Route,
  Link,
  useLocation
} from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTopButton from "./components/ScrollToTopButton";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Product from "./pages/Product";
import Favorites from "./pages/Favorites";
import Cart from "./pages/Cart";
import Account from "./pages/Account";
import Purchases from "./pages/Purchases";
import { useShop } from "./context/ShopContext";
import Search from "./pages/Search";
import About from "./pages/About";
import Feedback from "./pages/Feedback";
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant"
    });
  }, [pathname]);

  return null;
}

function Placeholder({ title }) {
  return (
    <section className="react-placeholder">
      <h1>{title}</h1>

      <p>Страница находится в разработке.</p>

      <Link
        className="button button--primary"
        to="/"
      >
        На главную
      </Link>
    </section>
  );
}

function App() {
  const { notification } = useShop();

  return (
    <>
      <ScrollToTop />

      <Header />

      <main
        className="react-main"
        id="main-content"
      >
        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/catalog"
            element={<Catalog />}
          />

          <Route
            path="/product/:id"
            element={<Product />}
          />

          <Route
            path="/favorites"
            element={<Favorites />}
          />

          <Route
            path="/cart"
            element={<Cart />}
          />

          <Route
            path="/account"
            element={<Account />}
          />

          <Route
            path="/purchases"
            element={<Purchases />}
          />

          <Route 
            path="/about" 
            element={<About />} 
          />

          <Route 
            path="/feedback" 
            element={<Feedback />} 
          />

          <Route
            path="/search"
            element={<Search />}
          />

          <Route
            path="*"
            element={<Placeholder title="Страница не найдена" />}
          />

        </Routes>
      </main>

      <Footer />
      <ScrollToTopButton />

      <div role="status" aria-live="polite">
        {notification && (
          <div className="react-toast">
            {notification}
          </div>
        )}
      </div>
    </>
  );
}

export default App;
