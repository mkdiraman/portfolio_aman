import { useState, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Sun, Moon } from "lucide-react";

const ThemeToggle = () => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  const sunRef = useRef(null);
  const moonRef = useRef(null);
  const isFirst = useRef(true);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useGSAP(() => {
    const sun = sunRef.current;
    const moon = moonRef.current;

    if (isFirst.current) {
      isFirst.current = false;
      if (theme === "dark") {
        gsap.set(sun, { rotate: 90, scale: 0, opacity: 0 });
      } else {
        gsap.set(moon, { rotate: -90, scale: 0, opacity: 0 });
      }
      return;
    }

    if (theme === "dark") {
      gsap.to(sun, { rotate: 90, scale: 0, opacity: 0, duration: 0.2 });
      gsap.to(moon, { rotate: 0, scale: 1, opacity: 1, duration: 0.25, delay: 0.1 });
    } else {
      gsap.to(moon, { rotate: -90, scale: 0, opacity: 0, duration: 0.2 });
      gsap.to(sun, { rotate: 0, scale: 1, opacity: 1, duration: 0.25, delay: 0.1 });
    }
  }, [theme]);

  const toggle = () => {
    const next = theme === "light" ? "dark" : "light";
    localStorage.setItem("theme", next);
    setTheme(next);
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="icon-hover relative flex-center w-8 h-8 outline-none"
    >
      <div ref={sunRef} className="tt-icon">
        <Sun className="w-4 h-4 text-[var(--tk-nav-text)]" />
      </div>
      <div ref={moonRef} className="tt-icon">
        <Moon className="w-4 h-4 fill-yellow-100/80 text-yellow-100/80" />
      </div>
    </button>
  );
};

export default ThemeToggle;
