import { useRef, useEffect } from "react";
import { gsap } from "gsap";

const getAccent = () =>
  getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#415fc8";
const DIM = "#a8a29e"; // stone-400 — muted for non-active words

const paintWord = (refs, origIdx, total, color) => {
  [origIdx, origIdx + total].forEach((i) => {
    if (refs.current[i]) gsap.set(refs.current[i], { color });
  });
};

const LoopingSkills = ({ words }) => {
  const listRef = useRef(null);
  const itemRefs = useRef([]);
  const selectorRef = useRef(null);

  const duplicated = [...words, ...words];
  const total = words.length;

  useEffect(() => {
    const itemH = itemRefs.current[0]?.offsetHeight ?? 36;

    const centerOf = (i) => (i + 1) % total;

    const initCenter = centerOf(0);
    for (let j = 0; j < total; j++) paintWord(itemRefs, j, total, DIM);
    paintWord(itemRefs, initCenter, total, getAccent());

    if (selectorRef.current && itemRefs.current[initCenter]) {
      gsap.set(selectorRef.current, {
        width: itemRefs.current[initCenter].offsetWidth,
      });
    }

    let idx = 0;

    const id = setInterval(() => {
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
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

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

export default LoopingSkills;
