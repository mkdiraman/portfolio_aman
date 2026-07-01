import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import FallBeamBackground from "./FallBeamBackground";

const InteractiveGridBackground = ({
  gridSize = 50,
  gridColor = "#cbcbcb",
  darkGridColor = "#303030",
  effectColor = "rgba(0, 0, 0, 0.6)",
  darkEffectColor = "rgba(255, 255, 255, 0.6)",
  trailLength = 3,
  width,
  height,
  idleSpeed = 0.2,
  glow = true,
  glowRadius = 20,
  children,
  showFade = true,
  fadeIntensity = 20,
  idleRandomCount = 5,
  className,
  // eslint-disable-next-line no-unused-vars
  dangerouslySetInnerHTML: _dangerouslySetInnerHTML,
  ...props
}) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [isDarkMode, setIsDarkMode] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  const lineColor = isDarkMode ? darkGridColor : gridColor;

  // Initial-load reveal — the desktop backdrop fades in first, then the
  // nav/dock/welcome entrances (see Navbar.jsx, Dock.jsx, Welcome.jsx) stagger in.
  useGSAP(() => {
    if (!containerRef.current) return;
    gsap.fromTo(
      containerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.6, ease: "power2.out" },
    );
  }, []);

  const trailRef = useRef([]);
  const idleTargetsRef = useRef([]);
  const idlePositionsRef = useRef([]);
  // eslint-disable-next-line react-hooks/purity
  const lastMouseTimeRef = useRef(Date.now());

  // Narrow the observer to class-attribute changes only so spurious attribute
  // mutations (GSAP inline styles, data-*, aria-*) don't trigger re-renders.
  useEffect(() => {
    const updateDarkMode = () => {
      setIsDarkMode(document.documentElement.classList.contains("dark"));
    };
    updateDarkMode();
    const observer = new MutationObserver(updateDarkMode);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  // Mouse tracking — updates trail and resets idle timer.
  useEffect(() => {
    let rect = null;
    const container = containerRef.current;

    const updateRect = () => {
      if (container) rect = container.getBoundingClientRect();
    };

    updateRect();
    window.addEventListener("resize", updateRect);
    window.addEventListener("scroll", updateRect, { passive: true });

    const handleMouseMove = (e) => {
      if (!container) return;
      if (!rect) rect = container.getBoundingClientRect();

      const rawX = e.clientX - rect.left;
      const rawY = e.clientY - rect.top;

      if (rawX < 0 || rawY < 0 || rawX > rect.width || rawY > rect.height)
        return;

      lastMouseTimeRef.current = Date.now();

      const snappedX = Math.floor(rawX / gridSize);
      const snappedY = Math.floor(rawY / gridSize);

      const last = trailRef.current[0];
      if (!last || last.x !== snappedX || last.y !== snappedY) {
        trailRef.current.unshift({ x: snappedX, y: snappedY });
        if (trailRef.current.length > trailLength) trailRef.current.pop();
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("resize", updateRect);
      window.removeEventListener("scroll", updateRect);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [gridSize, trailLength]);

  // Draw loop — canvas sizing, idle animation, trail rendering.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const glowColor = isDarkMode ? darkEffectColor : effectColor;

    // Sets canvas pixel dimensions and re-seeds idle walkers.
    // Called on mount and whenever the container resizes.
    const initCanvas = () => {
      const w = width || containerRef.current?.clientWidth || window.innerWidth;
      const h =
        height || containerRef.current?.clientHeight || window.innerHeight;
      canvas.width = w;
      canvas.height = h;

      const cols = Math.floor(w / gridSize);
      const rows = Math.floor(h / gridSize);

      idleTargetsRef.current = Array.from({ length: idleRandomCount }, () => ({
        x: Math.floor(Math.random() * cols),
        y: Math.floor(Math.random() * rows),
      }));
      idlePositionsRef.current = idleTargetsRef.current.map((p) => ({ ...p }));
      trailRef.current = [];
    };

    initCanvas();

    let animFrame;

    const draw = () => {
      // Read live canvas dimensions so resize is reflected immediately.
      const w = canvas.width;
      const h = canvas.height;
      const cols = Math.floor(w / gridSize);
      const rows = Math.floor(h / gridSize);

      ctx.clearRect(0, 0, w, h);

      if (Date.now() - lastMouseTimeRef.current > 2000) {
        idlePositionsRef.current.forEach((pos, i) => {
          const target = idleTargetsRef.current[i];
          const dx = target.x - pos.x;
          const dy = target.y - pos.y;

          if (Math.abs(dx) < 0.01 && Math.abs(dy) < 0.01) {
            idleTargetsRef.current[i] = {
              x: Math.floor(Math.random() * cols),
              y: Math.floor(Math.random() * rows),
            };
          } else {
            pos.x += dx * idleSpeed;
            pos.y += dy * idleSpeed;
          }

          const roundedX = Math.round(pos.x);
          const roundedY = Math.round(pos.y);
          const last = trailRef.current[0];
          if (!last || last.x !== roundedX || last.y !== roundedY) {
            trailRef.current.unshift({ x: roundedX, y: roundedY });
            if (trailRef.current.length > trailLength * idleRandomCount)
              trailRef.current.pop();
          }
        });
      }

      // Use ctx.globalAlpha for fade — avoids regex string mutation and works
      // with any valid CSS color value passed as effectColor.
      trailRef.current.forEach((cell, idx) => {
        const alpha = Math.max(0, 1 - idx * (1 / (trailLength + 1)));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = glowColor;
        if (glow) {
          ctx.shadowColor = glowColor;
          ctx.shadowBlur = glowRadius;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.fillRect(cell.x * gridSize, cell.y * gridSize, gridSize, gridSize);
      });

      ctx.globalAlpha = 1;

      animFrame = requestAnimationFrame(draw);
    };

    draw();

    // Resize the canvas whenever the container changes size.
    const resizeObserver = new ResizeObserver(initCanvas);
    if (containerRef.current) resizeObserver.observe(containerRef.current);

    return () => {
      cancelAnimationFrame(animFrame);
      resizeObserver.disconnect();
    };
  }, [
    gridSize,
    width,
    height,
    effectColor,
    darkEffectColor,
    isDarkMode,
    trailLength,
    idleSpeed,
    glow,
    glowRadius,
    idleRandomCount,
  ]);

  return (
    <div
      ref={containerRef}
      className={`relative ${className ?? ""}`}
      style={{
        width: width || "100dvw",
        height: height || "100dvh",
        background: isDarkMode
          ? "linear-gradient(160deg, #1c1c1e 0%, #1a1a1c 55%, #1e1e20 100%)"
          : "linear-gradient(160deg, #f9f8f4 0%, #f1eeea 55%, #f5f3ef 100%)",
        transition: "background 0.4s ease",
      }}
      {...props}
    >
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, ${lineColor} 1px, transparent 1px), linear-gradient(to bottom, ${lineColor} 1px, transparent 1px)`,
          backgroundSize: `${gridSize}px ${gridSize}px`,
          animation: "grid-drift 4s linear infinite",
        }}
      />

      <FallBeamBackground lineCount={20} isDarkMode={isDarkMode} />

      {showFade && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundColor: isDarkMode ? "#1c1c1e" : "#FCFCFC",
            transition: "background-color 0.4s ease",
            maskImage: `radial-gradient(ellipse at center, transparent ${Number(fadeIntensity)}%, black)`,
            WebkitMaskImage: `radial-gradient(ellipse at center, transparent ${Number(fadeIntensity)}%, black)`,
          }}
        />
      )}
      <div className="relative z-0 w-full h-full">{children}</div>
    </div>
  );
};

export default InteractiveGridBackground;
