"use client";
// The round photo. It turns over on hover, tap or Enter.
import Image from "next/image";
import { useState } from "react";
import { PHOTO } from "@/data/site";

// Decoded together with the page, so the circle never appears empty.
const SHARED = {
  width: 600,
  height: 600,
  decoding: "sync",
  unoptimized: true,
};

export default function PhotoCard() {
  const [flipped, setFlipped] = useState(false);
  const { front, back } = PHOTO;

  // A mouse turns the photo by hovering, so only taps and keys toggle it.
  const onMouse = (event, value) => {
    if (event.pointerType === "mouse") setFlipped(value);
  };
  const onClick = (event) => {
    if (event.nativeEvent.pointerType !== "mouse") setFlipped(!flipped);
  };

  return (
    <figure className="portrait">
      <button
        type="button"
        className="photo"
        data-flipped={flipped}
        aria-label={
          flipped
            ? `Turn the photo back. Showing: ${back.alt}`
            : `Turn the photo over. Showing: ${front.alt}`
        }
        onPointerEnter={(event) => onMouse(event, true)}
        onPointerLeave={(event) => onMouse(event, false)}
        onClick={onClick}
      >
        <span className="photo-disc">
          <Image src={front.src} alt="" {...SHARED} preload />
          <Image
            src={back.src}
            alt=""
            {...SHARED}
            className="photo-back"
            loading="eager"
          />
        </span>
      </button>
      {/* This line keeps its height, so nothing moves when the words change. */}
      <figcaption>
        {flipped ? (
          <span className="note">{back.note}</span>
        ) : (
          <span className="touch-hint">{front.hint}</span>
        )}
      </figcaption>
    </figure>
  );
}
