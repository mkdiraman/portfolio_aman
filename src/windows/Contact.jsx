import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import clsx from "clsx";
import { Check } from "lucide-react";
import WindowWrapper from "#hoc/WindowWrapper";
import WindowControls from "#components/WindowControls";
import { contacts } from "#constants";
import useWindowStore from "#store/window";

const Contact = () => {
  const { windows } = useWindowStore();
  const { isOpen } = windows["contact"];
  const heroRef = useRef(null);
  const listRef = useRef(null);
  const [copiedId, setCopiedId] = useState(null);

  useGSAP(() => {
    if (!isOpen) return;

    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: -8 },
      { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", delay: 0.15 },
    );

    const items = listRef.current?.querySelectorAll(".contact-card-wrap");
    if (items?.length) {
      gsap.fromTo(
        items,
        { opacity: 0, y: 12, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.3,
          stagger: 0.06,
          ease: "power2.out",
          delay: 0.25,
        },
      );
    }
  }, [isOpen]);

  const isEmailContact = (contact) => Boolean(contact.emailB64);
  const decodeEmail = (contact) => atob(contact.emailB64);
  const getHandle = (contact) =>
    isEmailContact(contact) ? decodeEmail(contact) : contact.handle;
  const getLink = (contact) =>
    isEmailContact(contact) ? `mailto:${decodeEmail(contact)}` : contact.link;

  const handleEmailCopy = (e, contact) => {
    if (!isEmailContact(contact)) return;
    e.preventDefault();
    if (!navigator.clipboard) return;
    navigator.clipboard
      .writeText(decodeEmail(contact))
      .then(() => {
        setCopiedId(contact.id);
        setTimeout(() => setCopiedId(null), 2000);
      })
      .catch(() => {});
  };

  const handleCardMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--rx", `${(y / rect.height - 0.5) * -14}deg`);
    card.style.setProperty("--ry", `${(x / rect.width - 0.5) * 14}deg`);
    card.style.setProperty("--sx", `${(x / rect.width) * 100}%`);
    card.style.setProperty("--sy", `${(y / rect.height) * 100}%`);
  };

  const handleCardMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  };

  const isLastOdd = contacts.length % 2 !== 0;

  return (
    <>
      <div id="window-header">
        <WindowControls target="contact" />
        <h2>Contact</h2>
      </div>

      <div ref={heroRef} className="contact-hero">
        <div className="contact-monogram">A</div>
        <h3>Amandeep Singh</h3>
        <p>Full Stack Developer · Vancouver, BC</p>
      </div>

      <ul ref={listRef} className="contact-grid">
        {contacts.map((contact, i) => (
          <li
            key={contact.id}
            className={clsx(
              "contact-card-wrap",
              isLastOdd && i === contacts.length - 1 && "contact-card-full",
            )}
          >
            <a
              href={getLink(contact)}
              target={isEmailContact(contact) ? "_self" : "_blank"}
              rel={isEmailContact(contact) ? undefined : "noopener noreferrer"}
              className="contact-card"
              onClick={(e) => handleEmailCopy(e, contact)}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
            >
              <div className="contact-icon">
                <img src={contact.icon} alt={contact.name} />
              </div>

              <div className="contact-card-info">
                <p className="contact-name">{contact.name}</p>
                <p className="contact-handle">
                  {copiedId === contact.id ? (
                    <span className="contact-copied">
                      <Check size={11} strokeWidth={2.5} />
                      Copied!
                    </span>
                  ) : (
                    getHandle(contact)
                  )}
                </p>
              </div>
            </a>
          </li>
        ))}
      </ul>

      <div className="contact-footer">
        <p>Click email to copy · others open in a new tab</p>
      </div>
    </>
  );
};

const ContactWindow = WindowWrapper(Contact, "contact");
export default ContactWindow;
