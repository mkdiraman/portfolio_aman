import { useState } from "react";
import { ExternalLink } from "lucide-react";
import WindowWrapper from "#hoc/WindowWrapper";
import MobileNavBar from "#components/MobileNavBar";
import { locations } from "#constants";
import useWindowStore from "#store/window";

const projects = locations.work.children;

const MobileFiles = () => {
  const { closeWindow } = useWindowStore();
  const [activeProject, setActiveProject] = useState(null);

  if (activeProject) {
    return (
      <>
        <MobileNavBar
          title={activeProject.name}
          onBack={() => setActiveProject(null)}
        />
        <div className="mobile-files-detail">
          {activeProject.children.map((item) => {
            if (item.fileType === "txt") {
              return (
                <div key={item.id} className="mobile-files-readme">
                  {item.description?.map((line, i) => <p key={i}>{line}</p>)}
                </div>
              );
            }
            if (item.fileType === "img") {
              return (
                <img
                  key={item.id}
                  src={item.imageUrl}
                  alt={item.name}
                  className="mobile-files-image"
                  loading="lazy"
                />
              );
            }
            if (item.fileType === "url") {
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mobile-files-link"
                >
                  <ExternalLink size={15} />
                  {item.name}
                </a>
              );
            }
            return null;
          })}
        </div>
      </>
    );
  }

  return (
    <>
      <MobileNavBar title="Files" onBack={() => closeWindow("files")} />
      <ul className="mobile-files-list">
        {projects.map((project) => (
          <li
            key={project.id}
            className="mobile-files-item"
            onClick={() => setActiveProject(project)}
          >
            <img src={project.icon} alt="" className="mobile-files-item-icon" />
            <span>{project.name}</span>
          </li>
        ))}
      </ul>
    </>
  );
};

const MobileFilesWindow = WindowWrapper(MobileFiles, "files");
export default MobileFilesWindow;
