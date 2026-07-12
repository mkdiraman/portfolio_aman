import { useLayoutEffect, useRef, useState } from "react";
import useWindowStore from "#store/window";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Draggable from "gsap/Draggable";

const WindowWrapper = (Component, windowKey) => {
  const Wrapped = (props) => {
    const { focusWindow, windows } = useWindowStore();
    const { isOpen, zIndex } = windows[windowKey];
    const ref = useRef(null);
    // Mount the window's content lazily, only once it has actually been
    // opened — closed windows previously stayed mounted (just display:none),
    // which leaked content like Resume's PDF text layer into the DOM for
    // scrapers before the user ever opened the window.
    const [everOpened, setEverOpened] = useState(isOpen);

    useGSAP(() => {
      const element = ref.current;
      if (!element || !isOpen) return;

      // Clear (not force "block") — some windows (e.g. #files, #settings)
      // need to be display:flex per their own CSS; forcing "block" inline
      // would permanently win over that since inline styles beat stylesheets.
      element.style.display = "";
      gsap.fromTo(
        element,
        { scale: 0.8, opacity: 0, y: 40 },
        { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: "power3.out" },
      );
    }, [isOpen]);

    useGSAP(() => {
      const element = ref.current;
      if (!element) return;

      // Below `sm`, windows render full-screen (see index.css) — dragging a
      // full-screen sheet around by touch is a bad interaction, so we skip
      // Draggable there and keep only tap-to-focus. This has to stay in sync
      // with the viewport (not just checked once at mount): resizing across
      // the breakpoint — e.g. rotating a device or toggling emulation without
      // a full reload — must tear down a stale Draggable instance, since
      // Draggable calls preventDefault() on press and would otherwise keep
      // blocking native touch-scroll inside the window even after switching
      // to the full-screen mobile layout.
      const mql = window.matchMedia("(min-width: 640px)");
      let dragInstance = null;
      let onPress = null;

      const teardown = () => {
        if (dragInstance) {
          dragInstance.kill();
          dragInstance = null;
        }
        if (onPress) {
          element.removeEventListener("pointerdown", onPress);
          onPress = null;
        }
      };

      const setup = () => {
        teardown();
        if (mql.matches) {
          [dragInstance] = Draggable.create(element, {
            onPress: () => focusWindow(windowKey),
          });
        } else {
          onPress = () => focusWindow(windowKey);
          element.addEventListener("pointerdown", onPress);
        }
      };

      setup();
      mql.addEventListener("change", setup);

      return () => {
        mql.removeEventListener("change", setup);
        teardown();
      };
    }, []);

    useLayoutEffect(() => {
      const element = ref.current;
      if (!element) return;

      if (isOpen) setEverOpened(true);
      // Same reasoning as above: clear the inline override when open instead
      // of forcing "block", so each window's own CSS display value applies.
      element.style.display = isOpen ? "" : "none";
    }, [isOpen]);
    return (
      <section id={windowKey} ref={ref} style={{ zIndex }} className="absolute">
        {everOpened && <Component {...props} />}
      </section>
    );
  };
  Wrapped.displayName = `WindowWrapper(${Component.displayName || Component.name || "Component"})`;
  return Wrapped;
};

export default WindowWrapper;
