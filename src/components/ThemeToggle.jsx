import { useState, useLayoutEffect, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Sun, Moon, Cloud, Star } from "lucide-react";

const TRAVEL = 28; // px thumb slides from left to right

const ThemeToggle = () => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  const thumbRef = useRef(null);
  const sunRef = useRef(null);
  const moonRef = useRef(null);
  const cloudRef = useRef(null);
  const starsRef = useRef(null);
  const isFirst = useRef(true);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    const thumb = thumbRef.current;
    const sun = sunRef.current;
    const moon = moonRef.current;
    const cloud = cloudRef.current;
    const stars = starsRef.current;

    if (isFirst.current) {
      isFirst.current = false;
      if (theme === "dark") {
        gsap.set(thumb, { x: TRAVEL });
        gsap.set(sun, { rotate: 180, scale: 0, opacity: 0 });
        gsap.set(moon, { rotate: 0, scale: 1, opacity: 1 });
        gsap.set(cloud, { opacity: 0, y: 10 });
        gsap.set(stars, { opacity: 1, y: 0 });
      }
      return;
    }

    if (theme === "dark") {
      gsap.to(thumb, { x: TRAVEL, duration: 0.45, ease: "back.out(1.7)" });
      gsap.to(sun, { rotate: 180, scale: 0, opacity: 0, duration: 0.25 });
      gsap.to(moon, { rotate: 0, scale: 1, opacity: 1, duration: 0.3, delay: 0.1 });
      gsap.to(cloud, { opacity: 0, y: 10, duration: 0.25 });
      gsap.to(stars, { opacity: 1, y: 0, duration: 0.3, delay: 0.1 });
    } else {
      gsap.to(thumb, { x: 0, duration: 0.45, ease: "back.out(1.7)" });
      gsap.to(moon, { rotate: -180, scale: 0, opacity: 0, duration: 0.25 });
      gsap.to(sun, { rotate: 0, scale: 1, opacity: 1, duration: 0.3, delay: 0.1 });
      gsap.to(stars, { opacity: 0, y: -10, duration: 0.25 });
      gsap.to(cloud, { opacity: 1, y: 0, duration: 0.3, delay: 0.1 });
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
      className={`tt${theme === "dark" ? " is-dark" : ""}`}
    >
      <div ref={cloudRef} className="tt-cloud">
        <Cloud className="w-4 h-4 fill-white/80 text-white/80" />
      </div>
      <div ref={starsRef} className="tt-stars">
        <Star className="absolute top-1 left-1.5 w-[5px] h-[5px] fill-yellow-100 text-yellow-100 opacity-70" />
        <Star className="absolute bottom-1 left-3.5 w-1.5 h-1.5 fill-yellow-100 text-yellow-100 opacity-50" />
        <Star className="absolute top-[9px] left-5 w-[5px] h-[5px] fill-yellow-100 text-yellow-100 opacity-90" />
      </div>
      <div ref={thumbRef} className={`tt-thumb${theme === "dark" ? " is-dark" : ""}`}>
        <div ref={sunRef} className="tt-icon">
          <Sun className="w-3 h-3 text-white" />
        </div>
        <div ref={moonRef} className="tt-icon">
          <Moon className="w-3 h-3 fill-yellow-200 text-yellow-200" />
        </div>
      </div>
    </button>
  );
};

export default ThemeToggle;
