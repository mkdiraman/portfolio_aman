import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ChevronLeft } from "lucide-react";
import useWindowStore from "#store/window";

const WindowControls = ({ target }) => {
  const { closeWindow } = useWindowStore();
  const magnetRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const magnet = magnetRef.current;
    const dot = dotRef.current;
    if (!magnet || !dot) return;

    const onMove = (e) => {
      const rect = magnet.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      gsap.to(dot, {
        x: (e.clientX - cx) * 0.45,
        y: (e.clientY - cy) * 0.45,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const onLeave = () => {
      gsap.to(dot, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
    };

    magnet.addEventListener("mousemove", onMove);
    magnet.addEventListener("mouseleave", onLeave);

    return () => {
      magnet.removeEventListener("mousemove", onMove);
      magnet.removeEventListener("mouseleave", onLeave);
      gsap.killTweensOf(dot);
    };
  }, []);

  return (
    <div id="window-controls">
      <div ref={magnetRef} className="close-magnet max-sm:hidden">
        <div ref={dotRef} className="close" onClick={() => closeWindow(target)} />
      </div>
      <button
        type="button"
        className="mobile-back"
        aria-label="Back"
        onClick={() => closeWindow(target)}
      >
        <ChevronLeft size={20} />
        Back
      </button>
    </div>
  );
};

export default WindowControls;
