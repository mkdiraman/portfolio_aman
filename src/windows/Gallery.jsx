import { useRef, useState, useEffect } from "react";
import { flushSync } from "react-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import WindowWrapper from "#hoc/WindowWrapper";
import WindowControls from "#components/WindowControls";
import { GALLERY_CONFIG } from "#constants";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Keep in sync with .gallery-slide / .gallery-track in index.css
const SLIDE_W = 160;
const SLIDE_GAP = 64;
const STRIDE = SLIDE_W + SLIDE_GAP;

const K = 3; // slots rendered on each side of center → 7 total
const SLOTS = Array.from({ length: 2 * K + 1 }, (_, i) => i - K); // [-3..3]
const CENTER_SCALE = 1.6;
const PARALLAX = 44;       // px the image layer shifts per slot (was 24)
const MAX_PARALLAX = 44;   // clamp (image wrapper now has ~48px slack each side)
const MOUSE_PARALLAX_X = 28; // px of mouse-driven horizontal pan on center card
const MOUSE_PARALLAX_Y = 10; // px of mouse-driven vertical pan
const DUR = 0.8;
const EASE = "power2.inOut";

const restScale = (o) => (o === 0 ? CENTER_SCALE : 1);
const restOpacity = (o) => (Math.abs(o) <= 1 ? 1 : Math.abs(o) === 2 ? 0.4 : 0);
const restZ = (o) => (o === 0 ? 3 : Math.abs(o) === 1 ? 2 : 1);
const restImgX = (o) =>
  Math.max(-MAX_PARALLAX, Math.min(MAX_PARALLAX, -o * PARALLAX));

const Gallery = () => {
  const [view, setView] = useState("categories");
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const categoriesRef = useRef(null);
  const carouselRef = useRef(null);
  const bgARef = useRef(null);
  const bgBRef = useRef(null);
  const activeBgLayer = useRef("A");

  const trackRef = useRef(null);
  const slotRefs = useRef([]);
  const imgRefs = useRef([]);
  const navRef = useRef(null);

  const activeIndexRef = useRef(0);
  const queueRef = useRef(0);
  const isAnimating = useRef(false);
  const timerRef = useRef(null);

  useEffect(
    () => () => {
      timerRef.current?.kill();
    },
    [],
  );

  const { categories } = GALLERY_CONFIG;
  const images = activeCategory?.images ?? [];
  const n = images.length;
  const wrap = (i) => ((i % n) + n) % n;

  /* ── Ambient blurred background (crossfades to the centered image) ── */
  const initBg = (url) => {
    const a = bgARef.current;
    const b = bgBRef.current;
    if (!a || !b) return;
    a.style.backgroundImage = `url(${url})`;
    b.style.backgroundImage = "";
    gsap.set(a, { opacity: 0, zIndex: 1 });
    gsap.set(b, { opacity: 0, zIndex: 0 });
    gsap.to(a, { opacity: 1, duration: 0.7, ease: "power2.out" });
    activeBgLayer.current = "A";
  };

  const crossfadeBg = (url) => {
    if (!url) return;
    const [inRef, outRef] =
      activeBgLayer.current === "A" ? [bgBRef, bgARef] : [bgARef, bgBRef];
    inRef.current.style.backgroundImage = `url(${url})`;
    gsap.set(inRef.current, { opacity: 0, zIndex: 2 });
    gsap.set(outRef.current, { zIndex: 1 });
    gsap.to(inRef.current, {
      opacity: 1,
      duration: 0.7,
      ease: "power2.out",
      overwrite: "auto",
    });
    gsap.to(outRef.current, {
      opacity: 0,
      duration: 0.55,
      delay: 0.08,
      ease: "power2.in",
      overwrite: "auto",
    });
    activeBgLayer.current = activeBgLayer.current === "A" ? "B" : "A";
  };

  // Snap every slot to its resting position (x, y, scale, opacity, z)
  const restSlots = () => {
    if (!trackRef.current) return;
    gsap.set(trackRef.current, { x: 0 });
    slotRefs.current.forEach((el, i) => {
      if (!el) return;
      const o = i - K;
      gsap.set(el, {
        scale: restScale(o),
        opacity: restOpacity(o),
        zIndex: restZ(o),
      });
      if (imgRefs.current[i])
        gsap.set(imgRefs.current[i], { x: restImgX(o), y: 0 });
    });
  };

  /* ── Navigate (infinite loop). Fast clicks queue instead of dropping. ── */
  const go = (dir) => {
    if (n < 2) return;
    if (isAnimating.current) {
      queueRef.current = Math.max(-n, Math.min(n, queueRef.current + dir));
      return;
    }
    isAnimating.current = true;
    const newActive = wrap(activeIndexRef.current + dir);
    crossfadeBg(images[newActive]?.url);

    gsap.to(trackRef.current, { x: -dir * STRIDE, duration: DUR, ease: EASE });
    slotRefs.current.forEach((el, i) => {
      if (!el) return;
      const role = i - K - dir;
      gsap.set(el, { zIndex: restZ(role) });
      gsap.to(el, {
        scale: restScale(role),
        opacity: restOpacity(role),
        duration: DUR,
        ease: EASE,
      });
      if (imgRefs.current[i])
        gsap.to(imgRefs.current[i], {
          x: restImgX(role),
          y: 0,
          duration: DUR,
          ease: EASE,
          overwrite: "auto",
        });
    });

    timerRef.current = gsap.delayedCall(DUR, () => {
      activeIndexRef.current = newActive;
      flushSync(() => setActiveIndex(newActive));
      restSlots();
      isAnimating.current = false;
      if (queueRef.current !== 0) {
        const nextDir = queueRef.current > 0 ? 1 : -1;
        queueRef.current -= nextDir;
        go(nextDir);
      }
    });
  };

  /* ── View transitions ── */
  const openCategory = (cat) => {
    setActiveCategory(cat);
    setActiveIndex(0);
    activeIndexRef.current = 0;
    queueRef.current = 0;
    setView("carousel");
  };

  const backToCategories = () => {
    if (isAnimating.current) return;
    queueRef.current = 0;
    setView("categories");
    setActiveCategory(null);
    setActiveIndex(0);
    activeIndexRef.current = 0;
  };

  /* ── Mouse parallax — center card image follows cursor within the stage ── */
  const handleStageMouseMove = (e) => {
    if (isAnimating.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;  // -1 to 1
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    const centerImg = imgRefs.current[K];
    if (!centerImg) return;
    gsap.to(centerImg, {
      x: -dx * MOUSE_PARALLAX_X,
      y: -dy * MOUSE_PARALLAX_Y,
      duration: 0.5,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleStageMouseLeave = () => {
    const centerImg = imgRefs.current[K];
    if (!centerImg) return;
    gsap.to(centerImg, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  /* ── Carousel entrance ── */
  useGSAP(() => {
    if (view !== "carousel" || !carouselRef.current) return;

    restSlots();
    initBg(images[activeIndexRef.current]?.url);

    gsap.set(carouselRef.current, { opacity: 0 });
    gsap.to(carouselRef.current, {
      opacity: 1,
      duration: 0.4,
      ease: "power2.out",
    });
    gsap.from(slotRefs.current.filter(Boolean), {
      y: 44,
      opacity: 0,
      duration: 0.7,
      stagger: 0.05,
      ease: "expo.out",
      delay: 0.06,
    });
    gsap.from(navRef.current, {
      y: 20,
      opacity: 0,
      duration: 0.5,
      delay: 0.26,
      ease: "expo.out",
    });
  }, [view]);

  /* ── Categories entrance ── */
  useGSAP(() => {
    if (view !== "categories" || !categoriesRef.current) return;
    gsap.fromTo(
      ".gallery-cat-card",
      { x: 86, opacity: 0 },
      { x: 0, opacity: 1, stagger: 0.1, duration: 0.4, ease: "circ.in" },
    );
  }, [view]);

  return (
    <>
      {view === "categories" && (
        <div
          ref={categoriesRef}
          className="flex flex-col h-[520px] bg-gradient-to-br from-[#0d0d14] to-gray-900"
        >
          <div className="flex items-center justify-between px-4 py-3 bg-white/[0.04] border-b border-white/[0.07]">
            <WindowControls target="gallery" />
            <h2 className="text-[13px] font-semibold text-white/70">Gallery</h2>
            <span />
          </div>

          <div className="flex-1 flex items-center justify-center gap-5 px-8 py-6">
            {categories.map((cat, i) => (
              <div
                key={cat.id}
                className="gallery-cat-card"
                onClick={() => openCategory(cat)}
              >
                {/* Ken Burns animated cover photo */}
                <div
                  className="gallery-cat-bg"
                  style={{
                    backgroundImage: `url(${cat.images[0].url})`,
                    animationDelay: `${-i * 3}s`,
                  }}
                />
                <div className="absolute inset-0 flex flex-col justify-end px-5 py-[22px] bg-gradient-to-t from-black/90 via-black/20 to-transparent">
                  <div className="flex items-end justify-between">
                    <div>
                      <span className="text-[19px] font-bold text-white tracking-[0.01em]">
                        {cat.name}
                      </span>
                      <p className="text-xs text-white/55 mt-1.5">
                        {cat.images.length} photos
                      </p>
                    </div>
                    <div className="gallery-explore-arrow">
                      <ChevronRight size={15} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {view === "carousel" && activeCategory && (
        <div ref={carouselRef} className="relative h-[520px] overflow-hidden">
          {/* Blurred ambient background layers */}
          <div ref={bgARef} className="gallery-bg" />
          <div ref={bgBRef} className="gallery-bg" />
          <div className="gallery-bg-gradient absolute inset-0 z-[3] pointer-events-none" />

          {/* Top strip */}
          <div className="absolute top-0 inset-x-0 z-10 flex items-center justify-between px-4 h-11 bg-black/25 backdrop-blur-xl border-b border-white/[0.06]">
            <WindowControls target="gallery" />
            <button className="gallery-back-btn" onClick={backToCategories}>
              Albums
            </button>
          </div>
          <span className="absolute top-0 inset-x-0 h-11 flex items-center justify-center z-10 pointer-events-none text-[12px] font-semibold tracking-wide text-white/70">
            {activeCategory.name}
          </span>

          {/* Coverflow stage — mouse move drives center-card parallax */}
          <div
            className="absolute inset-x-0 top-11 bottom-16 z-[4] overflow-hidden flex items-center justify-center"
            onMouseMove={handleStageMouseMove}
            onMouseLeave={handleStageMouseLeave}
          >
            <div ref={trackRef} className="gallery-track">
              {SLOTS.map((offset, i) => {
                const img = images[wrap(activeIndex + offset)];
                return (
                  <div
                    key={offset}
                    ref={(el) => (slotRefs.current[i] = el)}
                    className="gallery-slide"
                  >
                    <div
                      ref={(el) => (imgRefs.current[i] = el)}
                      className="gallery-slide-img"
                    >
                      <img
                        src={img.url}
                        alt={img.title}
                        draggable={false}
                        decoding="async"
                      />
                    </div>
                    <div className="gallery-slide-info">
                      <h4>{img.title}</h4>
                      <p>{img.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom navigation */}
          <div
            ref={navRef}
            className="absolute bottom-0 inset-x-0 z-10 h-16 flex items-center justify-center gap-3"
          >
            <button
              className="gallery-nav-btn"
              onClick={() => go(-1)}
              aria-label="Previous"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              className="gallery-nav-btn"
              onClick={() => go(1)}
              aria-label="Next"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

const GalleryWindow = WindowWrapper(Gallery, "gallery");
export default GalleryWindow;
