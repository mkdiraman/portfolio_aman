import Navbar from "#components/Navbar";
import Welcome from "#components/Welcome";
import Dock from "#components/Dock";
import { Terminal, Resume } from "#windows";
import { Draggable } from "gsap/Draggable";
import { gsap } from "gsap";

gsap.registerPlugin(Draggable);

const App = () => {
  return (
    <>
      <Navbar />
      <Welcome />
      <Dock />
      <Terminal />
      <Resume />
    </>
  );
};

export default App;
