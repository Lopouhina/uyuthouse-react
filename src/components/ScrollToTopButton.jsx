import { useState, useEffect } from "react";
import "../styles/scroll-to-top.css";

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 400);
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function scrollToTop() {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth"
    });
  }

  return (
    <button
      type="button"
      className={`react-scroll-top ${
        visible ? "react-scroll-top--visible" : ""
      }`}
      onClick={scrollToTop}
      aria-label="Вернуться в начало страницы"
      title="Наверх"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
            <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        >
        <path d="M5 15L12 8L19 15" />
        </svg>
    </button>
  );
}