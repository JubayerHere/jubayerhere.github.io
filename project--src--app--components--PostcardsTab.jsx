"use client";
// Travel photos, one section per place. Each place is a row that scrolls
// sideways, or two rows that move together once it has 12 photos.
// The photos, their order and their descriptions are in src/data/postcards.json.
import Image from "next/image";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import album from "@/data/postcards.json";
import PhotoViewer from "./PhotoViewer";

const TWO_ROWS_FROM = 12;

// Every photo in page order, for the viewer.
const ALL = album.groups.flatMap(({ place, photos }) =>
  photos.map((photo) => ({ ...photo, place }))
);

// Two photos fit across a phone, four across anything wider.
const PHONE = "(max-width: 33rem)";
const onWidthChange = (notify) => {
  const media = window.matchMedia(PHONE);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};
const usePhotosAcross = () =>
  useSyncExternalStore(
    onWidthChange,
    () => (window.matchMedia(PHONE).matches ? 2 : 4),
    () => 4
  );

// The distance from one photo to the next.
const stepOf = ({ children: [first, second] }) =>
  second.getBoundingClientRect().left - first.getBoundingClientRect().left;

const slideTo = (row, left) => {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const end = row.scrollWidth - row.clientWidth;
  row.scrollTo({
    left: Math.max(0, Math.min(end, left)),
    behavior: calm ? "instant" : "smooth",
  });
};

const Arrow = ({ label, back, row, isAtEnd, onClick }) => (
  <button
    type="button"
    aria-label={label}
    aria-controls={row}
    aria-disabled={isAtEnd}
    onClick={isAtEnd ? undefined : onClick}
  >
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path
        d={back ? "M21 12H4M11 5L4 12L11 19" : "M3 12H20M13 5L20 12L13 19"}
      />
    </svg>
  </button>
);

const Trip = ({ trip, across, onOpen }) => {
  const { place, year, label, photos, note } = trip;
  const isPaired = photos.length >= TWO_ROWS_FROM;
  const columns = isPaired ? Math.ceil(photos.length / 2) : photos.length;
  const scrolls = columns > across;

  const id = useId();
  const row = useRef(null);
  const drag = useRef(null);
  const wasDragged = useRef(false);
  const stopSettling = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // The arrows follow the row, however it was moved.
  useEffect(() => {
    if (!scrolls) return;
    const el = row.current;
    const update = () => {
      setAtStart(el.scrollLeft < 2);
      setAtEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 2);
    };
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, [scrolls]);

  const turn = (direction) => {
    const el = row.current;
    slideTo(el, el.scrollLeft + direction * across * stepOf(el));
  };

  // Arrow keys, Home and End go from photo to photo. With no photo above or
  // below, the up and down arrows scroll the page as usual.
  const onKeyDown = (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const el = row.current;
    const now = [...el.children].indexOf(event.target);
    if (now < 0) return;
    const first = now - (now % columns);
    const last = Math.min(first + columns, photos.length) - 1;
    const next = {
      ArrowLeft: Math.max(first, now - 1),
      ArrowRight: Math.min(last, now + 1),
      ArrowUp: now - columns,
      ArrowDown: now + columns,
      Home: first,
      End: last,
    }[event.key];
    if (!(next in photos)) return;
    event.preventDefault();

    const photo = el.children[next];
    photo.focus({ preventScroll: true });
    const { top, bottom } = photo.getBoundingClientRect();
    if (top < 0 || bottom > window.innerHeight) {
      photo.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
    if (!scrolls) return;
    const step = stepOf(el);
    const left = (next % columns) * step;
    if (left < el.scrollLeft - 1) slideTo(el, left);
    else if (left + photo.offsetWidth > el.scrollLeft + el.clientWidth + 1) {
      slideTo(el, left - (across - 1) * step);
    }
  };

  // Dragging is only for a mouse. Touch and trackpads scroll the row themselves.
  const onPointerDown = ({ pointerType, button, clientX }) => {
    wasDragged.current = false;
    if (!scrolls || pointerType !== "mouse" || button !== 0) return;
    stopSettling.current?.();
    drag.current = { x: clientX, left: row.current.scrollLeft };
  };
  const onPointerMove = ({ pointerId, buttons, clientX }) => {
    if (!(buttons & 1)) drag.current = null;
    if (!drag.current) return;
    const el = row.current;
    const moved = drag.current.x - clientX;
    if (!wasDragged.current && Math.abs(moved) > 6) {
      wasDragged.current = true;
      el.setPointerCapture(pointerId);
      el.classList.add("is-dragged");
    }
    if (wasDragged.current) el.scrollLeft = drag.current.left + moved;
  };
  // Letting go slides to the nearest photo, then hands the row back to the browser.
  const onRelease = () => {
    if (!drag.current) return;
    drag.current = null;
    if (!wasDragged.current) return;
    const el = row.current;
    const finish = () => {
      clearTimeout(timer);
      el.removeEventListener("scrollend", finish);
      el.classList.remove("is-dragged");
    };
    const timer = setTimeout(finish, 700);
    el.addEventListener("scrollend", finish);
    stopSettling.current = finish;
    const step = stepOf(el);
    slideTo(el, Math.round(el.scrollLeft / step) * step);
  };

  return (
    <section className="trip" aria-labelledby={`${id}-place`}>
      <div className="trip-head">
        <h2 id={`${id}-place`}>
          {place} <small>· {label ?? year}</small>
        </h2>
        {scrolls && (
          <div className="arrows">
            <Arrow
              label={`Previous photos in ${place}`}
              row={`${id}-photos`}
              isAtEnd={atStart}
              onClick={() => turn(-1)}
              back
            />
            <Arrow
              label={`Next photos in ${place}`}
              row={`${id}-photos`}
              isAtEnd={atEnd}
              onClick={() => turn(1)}
            />
          </div>
        )}
      </div>
      <div
        id={`${id}-photos`}
        ref={row}
        className={scrolls ? "pc-row scrolls" : "pc-row"}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onRelease}
        onLostPointerCapture={onRelease}
      >
        {photos.map(({ src, thumb, width, height, alt, position, tone }, i) => (
          <button
            key={src}
            type="button"
            className={i % columns === columns - 1 ? "is-last" : undefined}
            style={
              isPaired
                ? {
                    gridColumn: (i % columns) + 1,
                    gridRow: i < columns ? 1 : 2,
                  }
                : undefined
            }
            aria-label={`Enlarge photo. ${alt}`}
            aria-haspopup="dialog"
            onClick={(event) => {
              // The click that ends a drag has moved the row, not picked a photo.
              if (event.detail && wasDragged.current) return;
              onOpen(src, event.currentTarget);
            }}
          >
            <Image
              src={thumb}
              alt={alt}
              width={width}
              height={height}
              style={{ objectPosition: position }}
              data-tone={tone}
              draggable={false}
              unoptimized
            />
          </button>
        ))}
      </div>
      {note && <p className="note">{note}</p>}
    </section>
  );
};

export default function PostcardsTab() {
  const across = usePhotosAcross();
  const [index, setIndex] = useState(null);
  const opener = useRef(null);
  const move = (by) => setIndex((now) => (now + by + ALL.length) % ALL.length);

  const open = (src, button) => {
    opener.current = button;
    setIndex(ALL.findIndex((photo) => photo.src === src));
  };
  const close = () => {
    setIndex(null);
    opener.current.focus({ preventScroll: true });
  };

  return (
    <div className="postcards">
      <h1>Postcards</h1>
      <p>{album.intro}</p>
      {album.groups.map((trip) => (
        <Trip key={trip.place} trip={trip} across={across} onOpen={open} />
      ))}
      {index !== null && (
        <PhotoViewer photos={ALL} index={index} onMove={move} onClose={close} />
      )}
    </div>
  );
}
