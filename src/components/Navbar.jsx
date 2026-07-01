import { useRef } from "react";
import dayjs from "dayjs";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { navLinks } from "#constants";
import useWindowStore from "#store/window";
import ThemeToggle from "#components/ThemeToggle";
import ColorPicker from "#components/ColorPicker";

const LINK_RADIUS = 90;
const LOGO_RADIUS = 70;

// Applies a non-linear magnetic pull toward el's centre, or resets if out of range.
const attract = (el, mover, e, radius, strength) => {
  const { left, top, width, height } = el.getBoundingClientRect();
  const dx = e.clientX - (left + width / 2);
  const dy = e.clientY - (top + height / 2);
  const dist = Math.sqrt(dx * dx + dy * dy);
  if (dist < radius) {
    const pull = Math.pow(1 - dist / radius, 1.5);
    mover.xTo(dx * pull * strength);
    mover.yTo(dy * pull * strength * 0.75);
  } else {
    mover.xTo(0);
    mover.yTo(0);
  }
};

const snap = (el) =>
  gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.28)" });

const Navbar = () => {
  const { openWindow } = useWindowStore();
  const navRef = useRef(null);
  const logoRef = useRef(null);
  const linkRefs = useRef([]);

  useGSAP(() => {
    const nav = navRef.current;
    if (!nav) return;

    // Initial-load reveal — drops in from above, right after the backdrop fade.
    gsap.fromTo(
      nav,
      { opacity: 0, y: -40 },
      { opacity: 1, y: 0, duration: 0.7, delay: 0.1, ease: "power3.out" },
    );

    const items = linkRefs.current.filter(Boolean);

    // One quickTo pair per nav link
    const movers = items.map((el) => ({
      el,
      xTo: gsap.quickTo(el, "x", { duration: 0.55, ease: "power3.out" }),
      yTo: gsap.quickTo(el, "y", { duration: 0.55, ease: "power3.out" }),
    }));

    // Logo quickTo
    const logo = logoRef.current;
    const logoMover = logo
      ? {
          xTo: gsap.quickTo(logo, "x", { duration: 0.55, ease: "power3.out" }),
          yTo: gsap.quickTo(logo, "y", { duration: 0.55, ease: "power3.out" }),
        }
      : null;

    const onMove = (e) => {
      movers.forEach(({ el, xTo, yTo }) =>
        attract(el, { xTo, yTo }, e, LINK_RADIUS, 0.5),
      );
      if (logo && logoMover) attract(logo, logoMover, e, LOGO_RADIUS, 0.45);
    };

    const onLeave = () => {
      items.forEach(snap);
      if (logo) snap(logo);
    };

    nav.addEventListener("mousemove", onMove);
    nav.addEventListener("mouseleave", onLeave);
    return () => {
      nav.removeEventListener("mousemove", onMove);
      nav.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <nav ref={navRef}>
      <div>
        <div ref={logoRef} className="nav-logo-wrap" onClick={() => window.location.reload()}>
          <img src="/images/hd_logo.webp" className="nav-logo" alt="logo" />
        </div>
        <ul>
          {navLinks.map(({ id, name, type }, i) => (
            <li
              key={id}
              ref={(el) => (linkRefs.current[i] = el)}
              className="nav-link"
              onClick={() => openWindow(type)}
            >
              <span className="nav-pill">{name}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <ColorPicker />
        <ThemeToggle />
        <time>{dayjs().format("ddd MMM D h:mm A")}</time>
      </div>
    </nav>
  );
};

export default Navbar;
