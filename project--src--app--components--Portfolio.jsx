"use client";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { PROFILE, PROJECTS, SITE } from "@/data/site";
import CatShape from "./CatShape";
import CvTab from "./CvTab";
import HomeTab from "./HomeTab";
import PostcardsTab from "./PostcardsTab";
import PublicationsTab from "./PublicationsTab";
import ResearchTab from "./ResearchTab";
import ThemePicker from "./theme/ThemePicker";

const TABS = [
  { id: "home", label: "Home", content: HomeTab },
  { id: "research", label: "Research", content: ResearchTab },
  { id: "publications", label: "Publications", content: PublicationsTab },
  { id: "cv", label: "CV", content: CvTab },
  { id: "postcards", label: "Postcards", content: PostcardsTab },
];

// The address decides what is shown: /#research opens Research and
// /#access-control opens Research at that project, so every part can be linked to.
const isProject = (hash) => PROJECTS.some((project) => project.id === hash);
const tabFor = (hash) => {
  if (isProject(hash)) return "research";
  return TABS.some((tab) => tab.id === hash) ? hash : "home";
};

const onHashChange = (notify) => {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
};
const useHash = () =>
  useSyncExternalStore(
    onHashChange,
    () => window.location.hash.slice(1),
    () => ""
  );

// Links start at the top of a page, or at the project they name. The Back
// button returns to wherever the visitor had scrolled to.
const useScrollPosition = (hash) => {
  const positions = useRef(new Map());
  const followedLink = useRef(false);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    const onClick = ({ target }) => {
      const link = target.closest('a[href^="#"]');
      if (!link) return;
      if (link.hash !== window.location.hash) followedLink.current = true;
      else if (!isProject(link.hash.slice(1))) window.scrollTo(0, 0);
    };
    const onScroll = () =>
      positions.current.set(window.location.hash.slice(1), window.scrollY);
    document.addEventListener("click", onClick);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const isReturning = !followedLink.current && positions.current.has(hash);
    followedLink.current = false;
    if (isReturning) window.scrollTo(0, positions.current.get(hash));
    else if (isProject(hash)) document.getElementById(hash).scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash]);
};

export default function Portfolio() {
  const hash = useHash();
  const activeTab = tabFor(hash);
  useScrollPosition(hash);

  useEffect(() => {
    const tab = TABS.find(({ id }) => id === activeTab);
    document.title =
      tab.id === "home" ? SITE.title : `${tab.label} | ${PROFILE.name}`;
  }, [activeTab]);

  return (
    <div className="page" data-page={activeTab}>
      <header>
        <nav aria-label="Pages">
          {TABS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={activeTab === id ? "page" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <ThemePicker />
      </header>

      <main>
        {TABS.map(({ id, content: Content }) => (
          <div key={id} hidden={activeTab !== id}>
            {/* The photos load once someone opens the album. The other pages
                stay in place, so a sketch keeps its progress. */}
            {(id !== "postcards" || activeTab === id) && <Content />}
          </div>
        ))}
      </main>

      <footer>
        {/* Put the mouse on the cat to pet it. */}
        <svg className="footer-cat" viewBox="-22 -42 44 66" aria-hidden="true">
          <CatShape />
        </svg>
        <p>
          © {SITE.lastUpdated.split(" ").at(-1)} {PROFILE.name}
        </p>
        <p>Last updated {SITE.lastUpdated}</p>
      </footer>
    </div>
  );
}
