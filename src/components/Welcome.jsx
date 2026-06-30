import { useRef, useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

const FONT_WEIGHT = {
  title: { min: 400, max: 900, default: 400 },
};

const SKILLS = [
  "Snowboarder",
  "Full-Stack Developer",
  "UI Craftsman",
  "Based in Vancouver",
];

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
      {char === " " ? " " : char}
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

const getAccent = () =>
  getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#415fc8";
const DIM = "#a8a29e"; // stone-400 — muted for non-active words

// Paint both the original slot and the seamless duplicate so the snap is invisible
const paintWord = (refs, origIdx, total, color) => {
  [origIdx, origIdx + total].forEach((i) => {
    if (refs.current[i]) gsap.set(refs.current[i], { color });
  });
};

// Looping skills subtitle — GSAP port of the LoopingWords reference (no Framer Motion)
const LoopingSkills = ({ words }) => {
  const listRef = useRef(null);
  const itemRefs = useRef([]);
  const selectorRef = useRef(null);

  const duplicated = [...words, ...words];
  const total = words.length;

  useEffect(() => {
    const itemH = itemRefs.current[0]?.offsetHeight ?? 36;

    // At y=0 the ul top-aligns so item[1] sits at the visual centre
    // (container = 3 items tall; centre slot = index 1). centerOf(idx) tracks
    // which original word is in the centre after scrolling by idx steps.
    const centerOf = (i) => (i + 1) % total;

    // Seed colours for the true initial centre (item[1])
    const initCenter = centerOf(0);
    for (let j = 0; j < total; j++) paintWord(itemRefs, j, total, DIM);
    paintWord(itemRefs, initCenter, total, getAccent());

    // Bracket width matches the initial centre word
    if (selectorRef.current && itemRefs.current[initCenter]) {
      gsap.set(selectorRef.current, {
        width: itemRefs.current[initCenter].offsetWidth,
      });
    }

    let idx = 0;

    const id = setInterval(() => {
      // Reset at the start of the tick after a full cycle — reliable even when
      // the tab is hidden and GSAP pauses, causing onComplete to fire late.
      if (idx >= total) {
        gsap.killTweensOf(listRef.current, "y");
        gsap.set(listRef.current, { y: 0 });
        idx = 0;
      }

      const prevCenter = centerOf(idx);
      idx++;
      const nextCenter = centerOf(idx);

      gsap.to(listRef.current, {
        y: -(idx * itemH),
        duration: 1.2,
        ease: "power2.inOut",
      });

      // Color shares duration + ease with the scroll so the arriving word
      // hits full accent exactly when it crosses the centre line.
      [prevCenter, prevCenter + total].forEach((i) => {
        if (itemRefs.current[i])
          gsap.to(itemRefs.current[i], {
            color: DIM,
            duration: 1.2,
            ease: "power2.inOut",
          });
      });
      [nextCenter, nextCenter + total].forEach((i) => {
        if (itemRefs.current[i])
          gsap.to(itemRefs.current[i], {
            color: getAccent(),
            duration: 1.2,
            ease: "power2.inOut",
          });
      });

      const nextEl = itemRefs.current[nextCenter];
      if (nextEl && selectorRef.current) {
        gsap.to(selectorRef.current, {
          width: nextEl.offsetWidth,
          duration: 1.5,
          ease: "power2.out",
        });
      }
    }, 2200);

    return () => clearInterval(id);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps -- total is constant (SKILLS.length)

  return (
    <div className="flex items-center justify-center mt-5">
      <div
        className="skills-container relative overflow-hidden"
        style={{ height: "3.6em", fontSize: "1.875rem" }}
      >
        <ul
          ref={listRef}
          className="flex flex-col items-center list-none m-0 p-0"
        >
          {duplicated.map((word, i) => (
            <li
              key={i}
              ref={(el) => (itemRefs.current[i] = el)}
              className="font-georama whitespace-nowrap tracking-tight"
              style={{
                fontVariationSettings: '"wght" 260',
                lineHeight: "1.2",
                color: DIM,
              }}
            >
              {word}
            </li>
          ))}
        </ul>

        {/* Corner-bracket selector — width controlled entirely by GSAP */}
        <div
          ref={selectorRef}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20"
          style={{ height: "1.4em" }}
        >
          <div
            className="absolute top-0 left-0 border-t-[1.5px] border-l-[1.5px] border-stone-600"
            style={{ width: 9, height: 8 }}
          />
          <div
            className="absolute top-0 right-0 border-t-[1.5px] border-r-[1.5px] border-stone-600"
            style={{ width: 9, height: 8 }}
          />
          <div
            className="absolute bottom-0 left-0 border-b-[1.5px] border-l-[1.5px] border-stone-600"
            style={{ width: 9, height: 8 }}
          />
          <div
            className="absolute bottom-0 right-0 border-b-[1.5px] border-r-[1.5px] border-stone-600"
            style={{ width: 9, height: 8 }}
          />
        </div>
      </div>
    </div>
  );
};

const TITLE_CLASS_BASE =
  "text-9xl italic font-georama bg-clip-text text-transparent antialiased select-none inline-block px-[0.08em] -mx-[0.08em]";
const TITLE_CLASS_LIGHT =
  `${TITLE_CLASS_BASE} bg-gradient-to-b from-stone-900 via-stone-700 to-stone-400 [-webkit-text-stroke:0.5px_rgba(0,0,0,0.15)]`;
const TITLE_CLASS_DARK =
  `${TITLE_CLASS_BASE} bg-gradient-to-b from-stone-100 via-stone-300 to-stone-500 [-webkit-text-stroke:0.5px_rgba(255,255,255,0.08)]`;

const Welcome = () => {
  const titleRef = useRef(null);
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
    return () => titleCleanUp();
  }, []);

  return (
    <section id="welcome">
      <h1 ref={titleRef}>
        {renderText("Aman", isDarkMode ? TITLE_CLASS_DARK : TITLE_CLASS_LIGHT)}
      </h1>

      <LoopingSkills words={SKILLS} />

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
