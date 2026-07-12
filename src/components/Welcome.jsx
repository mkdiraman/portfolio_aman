import { useRef, useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import LoopingSkills from "#components/LoopingSkills";
import { skills } from "#constants";

const FONT_WEIGHT = {
  title: { min: 400, max: 900, default: 400 },
};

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
      {char === " " ? " " : char}
    </span>
  ));
};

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
  cacheCenters();
  window.addEventListener("resize", cacheCenters);
  const animateLetter = (letter, weight, duration = 0.25) =>
    gsap.to(letter, {
      duration,
      ease: "power2.out",
      fontVariationSettings: `"wght" ${weight}`,
    });
  const handleMouseMove = (e) => {
    const { left } = container.getBoundingClientRect();
    const mouseX = e.clientX - left;
    letters.forEach((letter, index) => {
      const center = letterCenters[index];
      if (center === undefined) return;
      const intensity = Math.exp(-(Math.abs(mouseX - center) ** 2) / 2000);
      animateLetter(letter, min + (max - min) * intensity);
    });
  };
  const handleMouseLeave = () => {
    letters.forEach((letter) => animateLetter(letter, base, 0.3));
  };
  container.addEventListener("mousemove", handleMouseMove);
  container.addEventListener("mouseleave", handleMouseLeave);
  return () => {
    window.removeEventListener("resize", cacheCenters);
    container.removeEventListener("mousemove", handleMouseMove);
    container.removeEventListener("mouseleave", handleMouseLeave);
  };
};

const TITLE_CLASS_BASE =
  "text-9xl italic font-georama bg-clip-text text-transparent antialiased select-none inline-block px-[0.08em] -mx-[0.08em]";
const TITLE_CLASS_LIGHT =
  `${TITLE_CLASS_BASE} bg-gradient-to-b from-stone-900 via-stone-700 to-stone-400 [-webkit-text-stroke:0.5px_rgba(0,0,0,0.15)]`;
const TITLE_CLASS_DARK =
  `${TITLE_CLASS_BASE} bg-gradient-to-b from-stone-100 via-stone-300 to-stone-500 [-webkit-text-stroke:0.5px_rgba(255,255,255,0.08)]`;

const Welcome = () => {
  const titleRef = useRef(null);
  const floatRef = useRef(null);
  const subtitleRef = useRef(null);
  const parallaxReady = useRef(false);

  const [isDarkMode, setIsDarkMode] = useState(
    () => document.documentElement.classList.contains("dark"),
  );

  useEffect(() => {
    const update = () =>
      setIsDarkMode(document.documentElement.classList.contains("dark"));
    const obs = new MutationObserver(update);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => obs.disconnect();
  }, []);

  useGSAP(() => {
    const titleCleanUp = setupTextHover(titleRef.current, "title");

    // Entrance: stagger title then subtitle up from below
    gsap.set([titleRef.current, subtitleRef.current], { opacity: 0, y: 36 });
    gsap.to([titleRef.current, subtitleRef.current], {
      opacity: 1,
      y: 0,
      duration: 1.1,
      stagger: 0.2,
      ease: "power3.out",
      delay: 0.15,
      onComplete: () => { parallaxReady.current = true; },
    });

    // Continuous gentle float on the wrapper — starts after entrance
    gsap.to(floatRef.current, {
      y: -16,
      duration: 4,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      delay: 1.4,
    });

    // Mouse parallax — title drifts opposite the cursor, subtitle drifts with it
    const titleXTo = gsap.quickTo(titleRef.current, "x", { duration: 1.6, ease: "power3.out" });
    const titleYTo = gsap.quickTo(titleRef.current, "y", { duration: 1.6, ease: "power3.out" });
    const subXTo   = gsap.quickTo(subtitleRef.current, "x", { duration: 1.1, ease: "power3.out" });
    const subYTo   = gsap.quickTo(subtitleRef.current, "y", { duration: 1.1, ease: "power3.out" });

    const onMouseMove = (e) => {
      if (!parallaxReady.current) return;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx; // –1 → 1
      const dy = (e.clientY - cy) / cy;

      titleXTo(dx * -14);
      titleYTo(dy * -8);
      subXTo(dx * 20);
      subYTo(dy * 12);
    };

    const onMouseLeave = () => {
      if (!parallaxReady.current) return;
      titleXTo(0); titleYTo(0);
      subXTo(0);   subYTo(0);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);

    return () => {
      titleCleanUp();
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <section id="welcome">
      {/* floatRef wrapper bobs up/down; children parallax independently */}
      <div ref={floatRef} className="flex flex-col items-center">
        <h1 ref={titleRef}>
          {renderText("Aman", isDarkMode ? TITLE_CLASS_DARK : TITLE_CLASS_LIGHT)}
        </h1>
        <div ref={subtitleRef}>
          <LoopingSkills words={skills} />
        </div>
      </div>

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
