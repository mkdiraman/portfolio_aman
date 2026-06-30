import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import WindowWrapper from "#hoc/WindowWrapper";
import WindowControls from "#components/WindowControls";
import { Check, Flag } from "lucide-react";
import { techStack } from "#constants";
import useWindowStore from "#store/window";

const COMMAND = "show tech-stack";

const Terminal = () => {
  const { windows } = useWindowStore();
  const { isOpen } = windows["terminal"];

  const commandRef = useRef(null);
  const cursorRef = useRef(null);
  const labelRef = useRef(null);
  const contentRef = useRef(null);
  const footnoteRef = useRef(null);

  useGSAP(() => {
    if (!isOpen) return;

    if (!contentRef.current || !commandRef.current) return;
    const items = contentRef.current.querySelectorAll(":scope > li");

    // Reset to initial state
    commandRef.current.textContent = "";
    gsap.set(cursorRef.current, { opacity: 1 });
    gsap.set([labelRef.current, footnoteRef.current, contentRef.current], { opacity: 0 });
    gsap.set(items, { opacity: 0, x: -8 });

    const tl = gsap.timeline({ delay: 0.45 });

    // Type the command character by character
    const proxy = { chars: 0 };
    tl.to(proxy, {
      chars: COMMAND.length,
      duration: COMMAND.length * 0.065,
      ease: `steps(${COMMAND.length})`,
      onUpdate() {
        commandRef.current.textContent = COMMAND.slice(0, Math.round(proxy.chars));
      },
    });

    // Cursor flicker → disappears (simulates pressing Enter)
    tl.to(cursorRef.current, { opacity: 0, duration: 0.12, repeat: 5, yoyo: true, ease: "none" });
    tl.set(cursorRef.current, { opacity: 0 });

    // Header label row
    tl.to(labelRef.current, { opacity: 1, duration: 0.15 }, "+=0.05");

    // Stack rows stream in one by one
    tl.set(contentRef.current, { opacity: 1 });
    tl.to(items, { opacity: 1, x: 0, duration: 0.15, stagger: 0.08, ease: "power1.out" });

    // Footnote
    tl.to(footnoteRef.current, { opacity: 1, duration: 0.2 }, "+=0.1");

    return () => tl.kill();
  }, [isOpen]);

  return (
    <>
      <div id="window-header">
        <WindowControls target="terminal" />
        <h2>Tech Stack</h2>
      </div>
      <div className="techstack">
        <p>
          <span className="font-bold">@mkdiraman:~ </span>
          <span ref={commandRef} />
          <span ref={cursorRef} className="terminal-cursor">|</span>
        </p>
        <div ref={labelRef} className="label">
          <p className="w-32">category</p>
          <p>technology</p>
        </div>
        <ul ref={contentRef} className="content">
          {techStack.map(({ category, items }) => (
            <li key={category} className="flex items-center">
              <Check className="check" size={20} />
              <h3>{category}</h3>
              <ul>
                {items.map((item, index) => (
                  <li key={index}>
                    <p>
                      {item}
                      {index < items.length - 1 ? "," : ""}
                    </p>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div ref={footnoteRef} className="footnote">
          <p>
            <Check size={16} /> all stacks loaded successfully (100%)
          </p>
          <p>
            <Flag size={15} fill="currentColor" />
            render time: 6ms
          </p>
        </div>
      </div>
    </>
  );
};

const TerminalWindow = WindowWrapper(Terminal, "terminal");
export default TerminalWindow;
