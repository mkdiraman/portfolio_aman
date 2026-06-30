import Navbar from "#components/Navbar";
import Welcome from "#components/Welcome";
import Dock from "#components/Dock";
import InteractiveGridBackground from "#components/InteractiveGridBackground";
import { Terminal, Resume, Finder, FileViewer, Gallery, Contact } from "#windows";
import { Draggable } from "gsap/Draggable";
import { gsap } from "gsap";

gsap.registerPlugin(Draggable);

const App = () => {
  return (
    <InteractiveGridBackground
      gridSize={40}
      gridColor="#b8c8d6"
      darkGridColor="rgba(184, 200, 214, 0.22)"
      effectColor="rgba(65, 95, 200, 0.55)"
      darkEffectColor="rgba(65, 95, 200, 0.55)"
      trailLength={4}
      idleSpeed={0.05}
      glow={true}
      glowRadius={20}
      showFade={true}
      fadeIntensity={30}
      idleRandomCount={4}
    >
      <Navbar />
      <Welcome />
      <Dock />
      <Terminal />
      <Resume />
      <Finder />
      <FileViewer />
      <Gallery />
      <Contact />
    </InteractiveGridBackground>
  );
};

export default App;
