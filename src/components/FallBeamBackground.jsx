import { useEffect, useRef } from "react";

const FallBeamBackground = ({ lineCount = 15, isDarkMode = false }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.querySelectorAll(".fall-beam-line").forEach((el) => el.remove());

    const glowColor = isDarkMode
      ? "color-mix(in srgb, var(--accent) 95%, transparent)"
      : "color-mix(in srgb, var(--accent) 30%, transparent)";

    for (let i = 1; i <= lineCount; i++) {
      const line = document.createElement("div");
      line.className = "fall-beam-line";
      line.style.left = `${i * (100 / lineCount) + Math.random() * 4 - 2}%`;
      line.style.setProperty("--ani-duration", `${8 + Math.random() * 10}s`);
      line.style.setProperty("--ani-delay", `${-Math.random() * 12}s`);
      line.style.setProperty("--beam-glow-color", glowColor);
      container.appendChild(line);
    }

    return () => {
      container
        .querySelectorAll(".fall-beam-line")
        .forEach((el) => el.remove());
    };
  }, [lineCount, isDarkMode]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none"
    />
  );
};

export default FallBeamBackground;
