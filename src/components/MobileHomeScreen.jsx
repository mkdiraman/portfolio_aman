import dayjs from "dayjs";
import { Signal, Wifi, BatteryFull, Settings } from "lucide-react";
import { dockApps, skills } from "#constants";
import LoopingSkills from "#components/LoopingSkills";
import useWindowStore from "#store/window";

// Resume isn't a dock app on desktop (it's a Navbar link, see navLinks),
// but it's a real, working window — so it gets a slot on the home screen too.
// Settings is mobile-only (see windows/MobileSettings.jsx) — desktop already
// exposes theme/accent controls directly in the Navbar.
const GRID_APPS = [
  { id: "resume", name: "Resume", icon: "pdf.webp", canOpen: true },
  { id: "settings", name: "Settings", canOpen: true },
];

// Finder and Terminal's desktop layouts (freeform icon canvas, fixed-width
// panel) don't translate to a phone screen, so mobile gets its own simpler
// Files screen (see windows/MobileFiles.jsx) instead of Finder, and drops
// Terminal entirely. Gallery/Contact are reused as-is from dockApps.
const FILES_APP = { id: "files", name: "Files", icon: "folder.webp", canOpen: true };
const MOBILE_DOCK_APPS = [
  FILES_APP,
  ...dockApps.filter(({ id }) => id === "gallery" || id === "contact"),
];

const MobileHomeScreen = () => {
  const { openWindow, closeWindow, windows } = useWindowStore();

  // Mirrors Dock.jsx's toggleApp exactly, so the same tap opens/closes
  // the same window regardless of which breakpoint launched it.
  const toggleApp = ({ id, canOpen }) => {
    if (!canOpen) return;

    const window = windows[id];
    if (!window) {
      console.error("Window not found");
      return;
    }

    if (window.isOpen) {
      closeWindow(id);
    } else {
      openWindow(id);
    }
  };

  return (
    <div id="mobile-home">
      <div className="mobile-status-bar">
        <span>{dayjs().format("h:mm")}</span>
        <div className="mobile-status-icons">
          <Signal size={15} />
          <Wifi size={15} />
          <BatteryFull size={17} />
        </div>
      </div>

      <div className="mobile-hero">
        <h1>Aman</h1>
        <LoopingSkills words={skills} />
      </div>

      <div className="mobile-app-grid">
        {GRID_APPS.map((app) => (
          <button
            key={app.id}
            type="button"
            className="mobile-app"
            aria-label={app.name}
            disabled={!app.canOpen}
            onClick={() => toggleApp(app)}
          >
            <span
              className={`mobile-app-icon${app.icon ? "" : " mobile-app-icon--settings"}`}
            >
              {app.icon ? (
                <img src={`/images/${app.icon}`} alt="" loading="lazy" />
              ) : (
                <Settings size={26} />
              )}
            </span>
            <span className="mobile-app-label">{app.name}</span>
          </button>
        ))}
      </div>

      <div className="mobile-dock">
        {MOBILE_DOCK_APPS.map(({ id, name, icon, canOpen }) => (
          <button
            key={id}
            type="button"
            className="mobile-dock-icon"
            aria-label={name}
            disabled={!canOpen}
            onClick={() => toggleApp({ id, canOpen })}
          >
            <img
              src={`/images/${icon}`}
              alt={name}
              loading="lazy"
              className={canOpen ? "" : "opacity-60"}
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default MobileHomeScreen;
