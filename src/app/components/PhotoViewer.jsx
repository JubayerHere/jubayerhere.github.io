"use client";
// One postcard, large and uncropped. Arrows, swipes and the arrow keys move
// through every photo in the album, whichever place it belongs to.
import Image from "next/image";
import { useEffect, useRef } from "react";

const isZoomedIn = () => (window.visualViewport?.scale ?? 1) > 1.05;

export default function PhotoViewer({ photos, index, onMove, onClose }) {
  const dialog = useRef(null);
  const touch = useRef(null);
  const photo = photos[index];
  const next = photos[(index + 1) % photos.length];

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, []);

  useEffect(() => {
    const onKey = ({ key, altKey, ctrlKey, metaKey }) => {
      if (altKey || ctrlKey || metaKey) return;
      if (key === "ArrowRight") onMove(1);
      if (key === "ArrowLeft") onMove(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onMove]);

  // A mostly sideways swipe moves on. After zooming in, a finger looks around
  // the photo instead.
  const onTouchEnd = ({ touches, changedTouches, currentTarget }) => {
    const from = touch.current;
    touch.current = null;
    currentTarget.style.touchAction = isZoomedIn() ? "auto" : "";
    if (!from || touches.length || isZoomedIn()) return;
    const across = changedTouches[0].clientX - from.clientX;
    const down = changedTouches[0].clientY - from.clientY;
    if (Math.abs(across) > Math.max(48, 1.5 * Math.abs(down))) {
      onMove(across < 0 ? 1 : -1);
    }
  };

  return (
    <dialog
      ref={dialog}
      className="pc-viewer"
      aria-label="Enlarged photograph"
      onClose={onClose}
      onClick={({ target }) => {
        // Anywhere but the photo and the controls closes it.
        if (!target.closest("img, button, p")) dialog.current.close();
      }}
    >
      <div className="pc-bar">
        <p aria-live="polite" aria-atomic="true">
          {photo.place} · {index + 1} of {photos.length}
        </p>
        <button type="button" onClick={() => dialog.current.close()}>
          Close
        </button>
      </div>
      <div
        className="pc-photo"
        style={{ "--wide": photo.width, "--tall": photo.height }}
        onTouchStart={({ touches }) => {
          touch.current = touches.length === 1 ? touches[0] : null;
        }}
        onTouchCancel={() => {
          touch.current = null;
        }}
        onTouchEnd={onTouchEnd}
      >
        {/* The small copy is there already. The full one covers it on arrival. */}
        <div className="pc-print">
          {[
            { src: photo.thumb, alt: "" },
            { src: photo.src, alt: photo.alt },
          ].map(({ src, alt }) => (
            <Image
              key={src}
              src={src}
              alt={alt}
              width={photo.width}
              height={photo.height}
              data-tone={photo.tone}
              loading="eager"
              unoptimized
            />
          ))}
        </div>
      </div>
      <div className="pc-bar">
        <button type="button" onClick={() => onMove(-1)}>
          ← Previous
        </button>
        <button type="button" onClick={() => onMove(1)}>
          Next →
        </button>
      </div>
      {/* Fetches the next photo early, so it is ready when asked for. */}
      <Image
        src={next.src}
        alt=""
        width={next.width}
        height={next.height}
        loading="eager"
        unoptimized
        hidden
      />
    </dialog>
  );
}
