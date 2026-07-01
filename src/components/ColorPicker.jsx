import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Palette, Pipette } from "lucide-react";
import useThemeStore, { ACCENT_PRESETS } from "#store/theme";

const ColorPicker = () => {
  const { accent, setAccent } = useThemeStore();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const ballRefs = useRef([]);
  const isMounted = useRef(false);

  const isCustom = !ACCENT_PRESETS.some((p) => p.value === accent);

  useGSAP(() => {
    const balls = ballRefs.current.filter(Boolean);
    if (!balls.length) return;

    if (!isMounted.current) {
      gsap.set(balls, { opacity: 0, y: -12, scale: 0.2 });
      isMounted.current = true;
      return;
    }

    if (open) {
      gsap.fromTo(
        balls,
        { y: -12, opacity: 0, scale: 0.2 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.42,
          stagger: { each: 0.055, from: "start" },
          ease: "back.out(2)",
        },
      );
    } else {
      gsap.to(balls, {
        y: -12,
        opacity: 0,
        scale: 0.2,
        duration: 0.18,
        stagger: { each: 0.03, from: "end" },
        ease: "power2.in",
      });
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (!wrapRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  return (
    <div ref={wrapRef}>
      {/* Balls floating below the nav bar */}
      <div
        className="color-balls-float"
        style={{ pointerEvents: open ? "auto" : "none" }}
      >
        {ACCENT_PRESETS.map(({ label, value }, i) => (
          <button
            key={value}
            ref={(el) => (ballRefs.current[i] = el)}
            title={label}
            onClick={() => { setAccent(value); setOpen(false); }}
            className="color-ball"
            style={{
              backgroundColor: value,
              outline: accent === value ? "2px solid white" : "2px solid transparent",
              outlineOffset: "2px",
            }}
          />
        ))}

        {/* Custom colour input ball */}
        <div
          ref={(el) => (ballRefs.current[5] = el)}
          className="color-ball color-ball-custom"
          style={{
            backgroundColor: accent,
            outline: isCustom ? "2px solid white" : "2px solid transparent",
            outlineOffset: "2px",
          }}
          title="Custom color"
        >
          <Pipette className="color-ball-custom-icon" />
          <input
            type="color"
            value={accent}
            onChange={(e) => setAccent(e.target.value)}
            className="color-input-inline"
          />
        </div>
      </div>

      {/* Palette trigger */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="icon-hover flex-center w-8 h-8"
        data-active={open}
        aria-label="Customize accent color"
      >
        <Palette
          size={16}
          className={
            open
              ? "text-[var(--tk-nav-text)]"
              : "text-[var(--tk-nav-text-muted)]"
          }
        />
      </button>
    </div>
  );
};

export default ColorPicker;
