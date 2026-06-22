import React, { useRef, useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";
import gsap from "gsap";

const FileItem = ({ item, openItem }) => {
  const itemRef = useRef(null);
  const previewRef = useRef(null);
  const isImage = item.fileType === "img";
  
  // Track position for the portal
  const [portalPos, setPortalPos] = useState({ top: -9999, left: -9999 });

  useLayoutEffect(() => {
    if (isImage && previewRef.current) {
      gsap.set(previewRef.current, { xPercent: -50, yPercent: -50, scale: 0.3, opacity: 0 });
    }
  }, [isImage]);

  const handleMouseMove = (e) => {
    if (!isImage) return;
    const card = itemRef.current;
    const preview = previewRef.current;
    if (!card || !preview) return;
    
    // Update portal position based on the exact center of the file item on screen
    const rect = card.getBoundingClientRect();
    setPortalPos({
      top: rect.top + rect.height / 2,
      left: rect.left + rect.width / 2,
    });
    
    // Relative mouse position for the 3D tilt
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -15;
    const rotateY = ((x - centerX) / centerX) * 15;
    
    gsap.to(card, { zIndex: 50, duration: 0 });

    gsap.to(preview, {
      duration: 0.3,
      opacity: 1,
      scale: 1,
      rotateX,
      rotateY,
      transformPerspective: 800,
      ease: "power2.out",
    });

    gsap.to(card.children[0], { opacity: 0, duration: 0.2 });
    gsap.to(card.children[1], { opacity: 0, duration: 0.2 });
  };

  const handleMouseLeave = () => {
    if (!isImage) return;
    const card = itemRef.current;
    const preview = previewRef.current;
    if (!card || !preview) return;
    
    gsap.to(card, { zIndex: 1, duration: 0, delay: 0.3 });

    gsap.to(preview, {
      duration: 0.3,
      opacity: 0,
      scale: 0.3,
      rotateX: 0,
      rotateY: 0,
      ease: "power2.out",
    });

    gsap.to(card.children[0], { opacity: 1, duration: 0.2 });
    gsap.to(card.children[1], { opacity: 1, duration: 0.2 });
  };

  return (
    <>
      <li
        ref={itemRef}
        className={clsx(
          item.position,
          "cursor-pointer absolute flex flex-col items-center gap-3"
        )}
        onClick={() => openItem(item)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ zIndex: 1 }}
      >
        <img 
          src={item.icon} 
          alt={item.name} 
          className={clsx(isImage ? "object-cover rounded-md w-16 h-16" : "w-16 h-16")} 
        />
        <p className="font-bold text-xs mt-1 text-center max-w-[100px]">
          {item.name}
        </p>
      </li>

      {/* High-res Hover Preview Card Rendered via Portal */}
      {isImage && createPortal(
        <div
          ref={previewRef}
          className="fixed w-72 p-3 bg-white/50 backdrop-blur-2xl border border-white/60 rounded-2xl shadow-2xl flex flex-col items-center gap-3 pointer-events-none"
          style={{ 
            top: portalPos.top, 
            left: portalPos.left,
            transformStyle: "preserve-3d",
            zIndex: 9999 
          }}
        >
          <img 
            src={item.imageUrl || item.icon} 
            alt={item.name} 
            className="w-full h-48 object-cover rounded-lg shadow-2xl" 
            style={{ transform: "translateZ(30px)" }}
          />
          <p 
            className="font-bold text-sm bg-white/60 backdrop-blur-md px-3 py-1 rounded-md shadow-xl"
            style={{ transform: "translateZ(40px)" }}
          >
            {item.name}
          </p>
        </div>,
        document.body
      )}
    </>
  );
};

export default FileItem;
