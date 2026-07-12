import Navbar from "#components/Navbar";
import Welcome from "#components/Welcome";
import Dock from "#components/Dock";
import MobileHomeScreen from "#components/MobileHomeScreen";
import InteractiveGridBackground from "#components/InteractiveGridBackground";
import { Terminal, Resume, Finder, FileViewer, Gallery, Contact, MobileFiles, MobileSettings } from "#windows";
import { Draggable } from "gsap/Draggable";
import { gsap } from "gsap";
import useThemeStore from "#store/theme";

gsap.registerPlugin(Draggable);

const hexToRgba = (hex, alpha) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const App = () => {
  const { accent } = useThemeStore();
  const glowColor = hexToRgba(accent, 0.55);

  return (
    <InteractiveGridBackground
      gridSize={40}
      gridColor="#b8c8d6"
      darkGridColor="rgba(184, 200, 214, 0.22)"
      effectColor={glowColor}
      darkEffectColor={glowColor}
      trailLength={4}
      idleSpeed={0.05}
      glow={true}
      glowRadius={20}
      showFade={true}
      fadeIntensity={30}
      idleRandomCount={4}
    >
      <div className="hidden sm:contents">
        <Navbar />
        <Welcome />
        <Dock />
        <Terminal />
        <Finder />
        <FileViewer />
      </div>
      <div className="sm:hidden">
        <MobileHomeScreen />
      </div>
      <Resume />
      <Gallery />
      <Contact />
      <MobileFiles />
      <MobileSettings />
    </InteractiveGridBackground>
  );
};

export default App;
