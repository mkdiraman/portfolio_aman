import Navbar from "#components/Navbar";
import Welcome from "#components/Welcome";
import Dock from "#components/Dock";
import { Terminal, Resume, Finder, FileViewer } from "#windows";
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
      <Finder />
      <FileViewer />
    </>
  );
};

export default App;
