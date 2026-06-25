import { useRef } from "react";
import dayjs from "dayjs";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { navLinks, navIcons } from "#constants";
import useWindowStore from "#store/window";

const Navbar = () => {
  const { openWindow } = useWindowStore();
  const linkRefs = useRef([]);

  useGSAP(() => {
    const cleanups = linkRefs.current.map((el) => {
      if (!el) return null;

      const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });

      const onMove = (e) => {
        const { left, top, width, height } = el.getBoundingClientRect();
        xTo((e.clientX - (left + width / 2)) * 0.35);
        yTo((e.clientY - (top + height / 2)) * 0.35);
      };

      const onLeave = () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
      };

      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);
      return () => {
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
      };
    });

    return () => cleanups.forEach((fn) => fn?.());
  }, []);

  return (
    <nav>
      <div>
        <img src="/images/logo.svg" alt="apple logo" />
        <p>Aman&apos;s Portfolio</p>
        <ul>
          {navLinks.map(({ id, name, type }, i) => (
            <li
              key={id}
              ref={(el) => (linkRefs.current[i] = el)}
              onClick={() => openWindow(type)}
            >
              <p>{name}</p>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <ul>
          {navIcons.map(({ id, img }) => (
            <li key={id}>
              <img className="icon-hover" src={img} alt={`icon-${id}`} />
            </li>
          ))}
        </ul>
        <time> {dayjs().format("ddd MMM D h:mm A")} </time>
      </div>
    </nav>
  );
};

export default Navbar;
