import React, { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { resolveImage } from "../../utils/projects";

const ImageLightbox = ({ isOpen, onClose, images, initialIndex = 0 }) => {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    if (isOpen) setIndex(initialIndex);
  }, [isOpen, initialIndex]);

  const handleKey = useCallback(
    (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight")
        setIndex((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft")
        setIndex((i) => (i - 1 + images.length) % images.length);
    },
    [onClose, images.length]
  );

  useEffect(() => {
    if (!isOpen) return;
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKey]);

  if (!isOpen || images.length === 0) return null;

  const current = images[index];
  const next = () => setIndex((i) => (i + 1) % images.length);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Image gallery"
    >
      <button
        className="absolute top-4 right-4 z-10 p-2 text-white/80 hover:text-white text-4xl link"
        onClick={(e) => { e.stopPropagation(); onClose(); }}
        aria-label="Close"
      >
        ×
      </button>

      <button
        className="absolute left-4 z-10 p-2 text-white/80 hover:text-white text-4xl link"
        onClick={(e) => { e.stopPropagation(); prev(); }}
        aria-label="Previous"
      >
        ‹
      </button>

      <button
        className="absolute right-4 z-10 p-2 text-white/80 hover:text-white text-4xl link"
        onClick={(e) => { e.stopPropagation(); next(); }}
        aria-label="Next"
      >
        ›
      </button>

      <div className="relative max-w-[90vw] max-h-[90vh]">
        <Image
          src={resolveImage(current)}
          alt={`Screenshot ${index + 1}`}
          width={1920}
          height={1080}
          className="max-w-full max-h-[90vh] object-contain"
          priority
        />
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-sm">
          {index + 1} / {images.length}
        </div>
      </div>
    </div>
  );
};

export default ImageLightbox;