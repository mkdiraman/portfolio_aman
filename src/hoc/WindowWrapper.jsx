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

      element.style.display = "block";
      gsap.fromTo(
        element,
        { scale: 0.8, opacity: 0, y: 40 },
        { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: "power3.out" },
      );
    }, [isOpen]);

    useGSAP(() => {
      const element = ref.current;
      if(!element) return;

      const [instance]=Draggable.create(element, {
        onPress: ()=> focusWindow(windowKey)
      })
      return () => instance.kill();
      
    }, []);

    useLayoutEffect(() => {
      const element = ref.current;
      if (!element) return;

      if (isOpen) setEverOpened(true);
      element.style.display = isOpen ? "block" : "none";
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
