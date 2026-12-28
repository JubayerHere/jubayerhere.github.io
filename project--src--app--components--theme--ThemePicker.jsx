"use client";
// The little window in the header. Pressing it opens a short menu of themes.
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { flushSync } from "react-dom";
import { THEMES, THEME_HINT, THEME_HINT_PHONE } from "@/data/site";
import Tick from "../Tick";
import { DRAWINGS } from "./ThemeDrawings";
import WindowScene from "./WindowScene";

// The theme in use is written on the <html> element, where the styles read it.
const listeners = new Set();
const subscribe = (notify) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};
const useTheme = () => {
  const id = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.palette,
    () => THEMES[0].id
  );
  return THEMES.find((theme) => theme.id === id) ?? THEMES[0];
};

const setTheme = (id) => {
  document.documentElement.dataset.palette = id;
  listeners.forEach((notify) => notify());
  try {
    localStorage.setItem("palette", id);
  } catch {
    // Storage can be refused, for example in private browsing. The theme
    // still changes for this visit.
  }
};

// Fade between the two looks where the browser can. Nothing on the page is
// rebuilt, so the scroll position and the sketches stay as they are.
const fade = (change) => {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calm || !document.startViewTransition) change();
  else document.startViewTransition(change).ready.catch(() => {});
};

export default function ThemePicker() {
  const current = useTheme();
  const [open, setOpen] = useState(false);
  const picker = useRef(null);
  const button = useRef(null);
  const id = useId();

  // Escape or a press anywhere else closes the menu without changing anything.
  useEffect(() => {
    if (!open) return;
    const onPress = ({ target }) => {
      if (!picker.current.contains(target)) setOpen(false);
    };
    const onKey = ({ key }) => {
      if (key !== "Escape") return;
      setOpen(false);
      button.current.focus({ preventScroll: true });
    };
    document.addEventListener("pointerdown", onPress);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPress);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // So does moving past the last choice with the Tab key.
  const onBlur = ({ relatedTarget }) => {
    if (relatedTarget && !picker.current.contains(relatedTarget)) {
      setOpen(false);
    }
  };

  const choose = (theme) => {
    const change = () => {
      flushSync(() => {
        setTheme(theme);
        setOpen(false);
      });
      button.current.focus({ preventScroll: true });
    };
    if (theme === current.id) change();
    else fade(change);
  };

  return (
    <div className="theme-picker" ref={picker} onBlur={onBlur}>
      <label className="note theme-hint" htmlFor={`${id}-window`}>
        <span className="wide-hint">{THEME_HINT}</span>
        <span className="phone-hint">{THEME_HINT_PHONE}</span>
        <svg viewBox="0 0 34 22" width="34" height="22" aria-hidden="true">
          <path d="M2 17C10 21 22 19 31 9M22.5 8L31.5 8.5L30 17" />
        </svg>
      </label>
      <button
        type="button"
        id={`${id}-window`}
        className="theme-window"
        ref={button}
        aria-label={`Choose theme, current theme ${current.name}`}
        aria-expanded={open}
        aria-controls={`${id}-menu`}
        onClick={() => setOpen(!open)}
      >
        <WindowScene />
      </button>
      <div
        id={`${id}-menu`}
        className="theme-menu"
        role="group"
        aria-label="Themes"
        hidden={!open}
      >
        {THEMES.map(({ id: theme, name, note }) => {
          const Drawing = DRAWINGS[theme];
          return (
            <button
              key={theme}
              type="button"
              aria-pressed={theme === current.id}
              onClick={() => choose(theme)}
            >
              <Drawing />
              <span>
                <span className="theme-name">{name}</span>{" "}
                <span className="note">{note}</span>
              </span>
              <Tick />
            </button>
          );
        })}
      </div>
    </div>
  );
}
