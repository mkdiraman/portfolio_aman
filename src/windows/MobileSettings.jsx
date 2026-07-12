import { Check, Pipette } from "lucide-react";
import WindowWrapper from "#hoc/WindowWrapper";
import MobileNavBar from "#components/MobileNavBar";
import ThemeToggle from "#components/ThemeToggle";
import useThemeStore, { ACCENT_PRESETS } from "#store/theme";
import useWindowStore from "#store/window";

const MobileSettings = () => {
  const { closeWindow } = useWindowStore();
  const { accent, setAccent } = useThemeStore();
  const isCustom = !ACCENT_PRESETS.some((p) => p.value === accent);

  return (
    <>
      <MobileNavBar title="Settings" onBack={() => closeWindow("settings")} />
      <div className="mobile-settings">
        <div className="mobile-settings-row">
          <span>Appearance</span>
          <ThemeToggle />
        </div>

        <div className="mobile-settings-section">
          <h3>Accent Color</h3>
          <div className="mobile-settings-swatches">
            {ACCENT_PRESETS.map(({ label, value }) => (
              <button
                key={value}
                type="button"
                title={label}
                aria-label={label}
                className="mobile-settings-swatch"
                style={{ backgroundColor: value }}
                onClick={() => setAccent(value)}
              >
                {accent === value && <Check size={16} className="text-white" />}
              </button>
            ))}
            <label
              className="mobile-settings-swatch"
              style={{ backgroundColor: accent }}
              title="Custom color"
            >
              {isCustom ? (
                <Check size={16} className="text-white" />
              ) : (
                <Pipette size={14} className="text-white" />
              )}
              <input
                type="color"
                value={accent}
                onChange={(e) => setAccent(e.target.value)}
                className="mobile-settings-swatch-input"
              />
            </label>
          </div>
        </div>
      </div>
    </>
  );
};

const MobileSettingsWindow = WindowWrapper(MobileSettings, "settings");
export default MobileSettingsWindow;
