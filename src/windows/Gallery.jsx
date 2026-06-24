import { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import clsx from "clsx";
import WindowWrapper from "#hoc/WindowWrapper";
import WindowControls from "#components/WindowControls";
import { GALLERY_CONFIG } from "#constants";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Gallery = () => {
  const [view, setView] = useState("categories");
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const categoriesRef = useRef(null);
  const carouselRef = useRef(null);
  const bgARef = useRef(null);
  const bgBRef = useRef(null);
  const activeBgLayer = useRef("A");

  const featuredCardRef = useRef(null);
  const previewsRef = useRef(null);
  const infoRef = useRef(null);     // whole bottom bar — entrance animation
  const infoTextRef = useRef(null); // text only — per-navigate swap animation
  const navDirRef = useRef(0);
  const isAnimating = useRef(false);

  const { categories } = GALLERY_CONFIG;
  const images = activeCategory?.images ?? [];
  const n = images.length;
  const wrap = (i) => ((i % n) + n) % n;

  const currImg = images[activeIndex];
  const nextImg = n > 1 ? images[wrap(activeIndex + 1)] : null;
  const nextNextImg = n > 2 ? images[wrap(activeIndex + 2)] : null;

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
    const [inRef, outRef] =
      activeBgLayer.current === "A" ? [bgBRef, bgARef] : [bgARef, bgBRef];
    inRef.current.style.backgroundImage = `url(${url})`;
    gsap.set(inRef.current, { opacity: 0, zIndex: 2 });
    gsap.set(outRef.current, { zIndex: 1 });
    gsap.to(inRef.current, { opacity: 1, duration: 0.7, ease: "power2.out" });
    gsap.to(outRef.current, { opacity: 0, duration: 0.55, delay: 0.08, ease: "power2.in" });
    activeBgLayer.current = activeBgLayer.current === "A" ? "B" : "A";
  };

  const openCategory = (cat) => {
    setActiveCategory(cat);
    setActiveIndex(0);
    navDirRef.current = 0;
    gsap.to(categoriesRef.current, {
      opacity: 0, scale: 0.97, duration: 0.32, ease: "power2.in",
      onComplete: () => setView("carousel"),
    });
  };

  const backToCategories = () => {
    if (isAnimating.current) return;
    isAnimating.current = true;
    gsap.to(carouselRef.current, {
      opacity: 0, scale: 0.97, duration: 0.35, ease: "power2.in",
      onComplete: () => {
        isAnimating.current = false;
        setView("categories");
        setActiveCategory(null);
        setActiveIndex(0);
        navDirRef.current = 0;
      },
    });
  };

  const navigate = (dir) => {
    if (isAnimating.current || n < 2) return;
    isAnimating.current = true;
    navDirRef.current = dir;

    const newIndex = wrap(activeIndex + dir);
    const xOut = dir > 0 ? -55 : 55;

    crossfadeBg(images[newIndex].url);

    gsap.to(featuredCardRef.current, {
      x: xOut, opacity: 0, duration: 0.2, ease: "power4.in",
    });
    gsap.to(previewsRef.current, {
      x: xOut * 0.5, opacity: 0, duration: 0.18, ease: "power4.in", delay: 0.03,
      onComplete: () => setActiveIndex(newIndex),
    });
    gsap.to(infoTextRef.current, {
      y: dir > 0 ? -10 : 10, opacity: 0, duration: 0.15, ease: "power3.in",
    });
  };

  // Slide cards + info back in after index updates
  useEffect(() => {
    if (view !== "carousel" || !isAnimating.current) return;
    if (!featuredCardRef.current || !previewsRef.current) return;

    const xFrom = navDirRef.current > 0 ? 150 : -150;

    gsap.fromTo(
      featuredCardRef.current,
      { x: xFrom, opacity: 0, scale: 0.96 },
      { x: 0, opacity: 1, scale: 1, duration: 0.9, ease: "expo.out",
        onComplete: () => { isAnimating.current = false; } },
    );
    gsap.fromTo(
      previewsRef.current,
      { x: xFrom * 0.5, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: "expo.out", delay: 0.05 },
    );
    gsap.fromTo(
      infoTextRef.current,
      { y: navDirRef.current > 0 ? 12 : -12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "expo.out", delay: 0.1 },
    );
  }, [activeIndex]);

  // Carousel entrance
  useGSAP(() => {
    if (view !== "carousel" || !carouselRef.current) return;

    gsap.set(carouselRef.current, { opacity: 0 });
    gsap.to(carouselRef.current, { opacity: 1, duration: 0.4, ease: "power2.out" });

    initBg(currImg?.url);

    gsap.fromTo(
      infoRef.current,
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, delay: 0.14, ease: "expo.out" },
    );
    gsap.fromTo(
      featuredCardRef.current,
      { scale: 0.9, opacity: 0, x: 40 },
      { scale: 1, opacity: 1, x: 0, duration: 0.85, delay: 0.18, ease: "expo.out" },
    );
    gsap.fromTo(
      previewsRef.current,
      { x: 30, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.75, delay: 0.28, ease: "expo.out" },
    );
  }, [view]);

  // Categories entrance
  useGSAP(() => {
    if (view !== "categories" || !categoriesRef.current) return;
    gsap.set(categoriesRef.current, { opacity: 1, scale: 1 });
    gsap.fromTo(
      ".gallery-cat-card",
      { y: 32, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.1, duration: 0.55, ease: "expo.out" },
    );
  }, [view]);

  return (
    <>
      {view === "categories" && (
        <div ref={categoriesRef} className="flex flex-col h-[520px] bg-gradient-to-br from-[#0d0d14] to-gray-900">
          <div className="flex items-center justify-between px-4 py-3 bg-white/[0.04] border-b border-white/[0.07]">
            <WindowControls target="gallery" />
            <h2 className="text-[13px] font-semibold text-white/70">Gallery</h2>
            <span />
          </div>
          <div className="flex-1 flex items-center justify-center gap-5 px-8 py-7">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="gallery-cat-card"
                style={{ backgroundImage: `url(${cat.images[0].url})` }}
                onClick={() => openCategory(cat)}
              >
                <div className="absolute inset-0 flex flex-col justify-end px-5 py-[22px] bg-gradient-to-t from-black/90 to-black/5">
                  <span className="text-[19px] font-bold text-white tracking-[0.01em]">{cat.name}</span>
                  <p className="text-xs text-white/55 mt-1.5">{cat.images.length} photos</p>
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
          {/* Bottom-heavy vignette keeps text readable */}
          <div className="gallery-bg-gradient absolute inset-0 z-3 pointer-events-none" />

          {/* Window controls strip */}
          <div className="absolute top-0 inset-x-0 z-10 flex items-center px-4 h-11 bg-black/25 backdrop-blur-xl border-b border-white/[0.06]">
            <WindowControls target="gallery" />
          </div>

          {/* Image stage — sits between the top bar and the bottom info bar */}
          <div className="absolute inset-x-0 top-11 bottom-[120px] z-3 flex items-center px-7 gap-4">
            <div ref={featuredCardRef} className="gallery-featured-card">
              <img src={currImg?.url} alt={currImg?.title} draggable={false} />
            </div>
            <div ref={previewsRef} className="flex gap-3 shrink-0">
              {nextImg && (
                <div className="gallery-preview-card">
                  <img src={nextImg.url} alt={nextImg.title} draggable={false} />
                </div>
              )}
              {nextNextImg && (
                <div className={clsx("gallery-preview-card", "opacity-50")}>
                  <img src={nextNextImg.url} alt={nextNextImg.title} draggable={false} />
                </div>
              )}
            </div>
          </div>

          {/* Bottom bar — info left, nav right */}
          <div
            ref={infoRef}
            className="absolute bottom-0 inset-x-0 z-10 h-[120px] flex items-center justify-between px-8"
          >
            <div ref={infoTextRef} className="text-white select-none">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-white/40 mb-1.5">
                {activeCategory.name.toUpperCase()}
              </p>
              <h2 className="text-[24px] font-bold tracking-tight leading-none mb-3">
                {currImg?.title}
              </h2>
              <button className="gallery-back-btn" onClick={backToCategories}>
                ← Albums
              </button>
            </div>

            <div className="flex gap-2">
              <button className="gallery-nav-btn" onClick={() => navigate(-1)} aria-label="Previous">
                <ChevronLeft size={16} />
              </button>
              <button className="gallery-nav-btn" onClick={() => navigate(1)} aria-label="Next">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const GalleryWindow = WindowWrapper(Gallery, "gallery");
export default GalleryWindow;
