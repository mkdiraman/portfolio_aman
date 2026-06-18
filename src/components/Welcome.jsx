import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

// Configuration for variable font weights used during hover interactions
const FONT_WEIGHT = {
  subtitle: { min: 100, max: 400, default: 100 },
  title: { min: 400, max: 900, default: 400 },
};

/**
 * Splits a string of text into individual characters, each wrapped in a <span>.
 * This enables animating or styling individual characters (like variable font weight).
 *
 * @param {string} text - The text to render.
 * @param {string} className - Tailwind CSS classes to apply to each letter.
 * @param {number} baseWeight - The starting font weight for the characters.
 */
const renderText = (
  text,
  className,
  baseWeight = FONT_WEIGHT.title.default,
) => {
  return [...text].map((char, index) => (
    <span
      key={index}
      className={className}
      style={{ fontVariationSettings: `"wght" ${baseWeight}` }}
    >
      {/* Replace standard spaces with non-breaking spaces so layout spacing isn't collapsed */}
      {char === " " ? "\u00A0" : char}
    </span>
  ));
};

/**
 * Sets up an interactive mouse-move effect that dynamically changes the font weight
 * of individual letters based on their proximity to the mouse cursor.
 *
 * @param {HTMLElement} container - The wrapper element containing the letter spans.
 * @param {'title' | 'subtitle'} type - Key from FONT_WEIGHT config determining weight limits.
 * @returns {Function} A cleanup function to remove event listeners.
 */
const setupTextHover = (container, type) => {
  if (!container) return () => {};

  const letters = container.querySelectorAll("span");
  const { min, max, default: base } = FONT_WEIGHT[type];

  let letterCenters = [];
  const cacheCenters = () => {
    const { left: containerLeft } = container.getBoundingClientRect();
    letterCenters = Array.from(letters).map((letter) => {
      const { left: l, width: w } = letter.getBoundingClientRect();
      return l - containerLeft + w / 2;
    });
  };

  // Cache initially
  cacheCenters();

  // Re-cache on window resize
  window.addEventListener("resize", cacheCenters);

  /**
   * Animates a single letter's font weight using GSAP.
   */
  const animateLetter = (letter, weight, duration = 0.25) => {
    return gsap.to(letter, {
      duration,
      ease: "power2.out",
      fontVariationSettings: `"wght" ${weight}`,
    });
  };

  /**
   * Tracks mouse movement over the container and calculates proximity-based weights.
   */
  const handleMouseMove = (e) => {
    const { left } = container.getBoundingClientRect();
    const mouseX = e.clientX - left; // Horizontal mouse position relative to the container

    letters.forEach((letter, index) => {
      const center = letterCenters[index];
      if (center === undefined) return;
      const distanceFromMouse = Math.abs(mouseX - center);

      // Gaussian distribution function: creates a smooth bell-curve roll-off.
      // 2000 is the variance (controls how wide the weight-shifting effect spreads).
      const intensity = Math.exp(-(distanceFromMouse ** 2) / 2000);

      // Interpolate weight dynamically between min and max based on proximity intensity
      animateLetter(letter, min + (max - min) * intensity);
    });
  };

  const handleMouseLeave = () => {
    letters.forEach((letter) => {
      animateLetter(letter, base, 0.3);
    });
  };

  container.addEventListener("mousemove", handleMouseMove);
  container.addEventListener("mouseleave", handleMouseLeave);

  // Return clean-up handler to avoid memory leaks
  return () => {
    window.removeEventListener("resize", cacheCenters);
    container.removeEventListener("mousemove", handleMouseMove);
    container.removeEventListener("mouseleave", handleMouseLeave);
  };
};

const Welcome = () => {
  const titleRef = useRef(null);
  const subTitleRef = useRef(null);

  // Initialize GSAP animation listeners on mount and handle cleanup on unmount
  useGSAP(() => {
    const titleCleanUp = setupTextHover(titleRef.current, "title");
    const subTitleCleanUp = setupTextHover(subTitleRef.current, "subtitle");

    return () => {
      titleCleanUp();
      subTitleCleanUp();
    };
  }, []);

  return (
    <section id="welcome">
      <h1 ref={titleRef} className="filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.15)]">
        {renderText(
          "Aman",
          "text-9xl italic font-georama bg-clip-text text-transparent bg-gradient-to-b from-white/90 via-white/40 to-white/10 [-webkit-text-stroke:1.5px_rgba(255,255,255,0.5)] antialiased select-none inline-block px-[0.08em] -mx-[0.08em]",
        )}
      </h1>
      <p ref={subTitleRef}>
        {renderText(
          "Full Stack Developer based in Vancouver, Canada.",
          "text-3xl font-georama",
          100,
        )}
      </p>

      <div className="small-screen">
        <p>
          This webiste is designed for larger screens. For the best experience,
          please open this website on a larger screen.
        </p>
      </div>
    </section>
  );
};

export default Welcome;
