import clsx from "clsx";

const FileItem = ({ item, openItem }) => {
  const isImage = item.fileType === "img";

  return (
    <li
      className={clsx(
        item.position,
        "cursor-pointer absolute flex flex-col items-center gap-3 group"
      )}
      onClick={() => openItem(item)}
    >
      <img
        src={item.icon}
        alt={item.name}
        className={clsx(
          isImage ? "object-cover rounded-md w-16 h-16" : "w-16 h-16",
          "group-hover:scale-105 transition-transform duration-150"
        )}
      />
      <p className="font-bold text-xs mt-1 text-center max-w-[100px]">
        {item.name}
      </p>
    </li>
  );
};

export default FileItem;
