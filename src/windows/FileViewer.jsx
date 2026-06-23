import WindowWrapper from "#hoc/WindowWrapper";
import WindowControls from "#components/WindowControls";
import useWindowStore from "#store/window";

const FileViewer = () => {
  const { windows } = useWindowStore();
  const item = windows.fileviewer?.data;

  if (!item) return null;

  return (
    <>
      <div id="window-header">
        <WindowControls target="fileviewer" />
        <p className="flex-1 text-center font-semibold text-sm text-[#5f6266]">
          {item.name}
        </p>
        <div className="w-16" />
      </div>

      {item.fileType === "img" && (
        <div className="preview">
          <img src={item.imageUrl || item.icon} alt={item.name} />
        </div>
      )}

      {item.fileType === "txt" && (
        <div className="text-content">
          {item.subtitle && (
            <p className="text-xs text-gray-400 mb-4">{item.subtitle}</p>
          )}
          {item.description?.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      )}
    </>
  );
};

const FileViewerWindow = WindowWrapper(FileViewer, "fileviewer");
export default FileViewerWindow;
