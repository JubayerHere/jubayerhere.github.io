// The small drawings in the theme menu. Outlines follow the text color, and the
// rest keeps its own color in every theme.

const ButterDish = () => (
  <svg viewBox="0 0 48 40" width="48" height="40" aria-hidden="true">
    <ellipse fill="#fffdf6" cx="24" cy="29.5" rx="21" ry="7" />
    <path
      className="faint"
      d="M8.6 29.8C10 33 16 34.6 24 34.6S38 33 39.4 29.8"
    />
    <path fill="#ffe894" d="M9.5 17L24.5 11L38.5 16.6L23 23Z" />
    <path fill="#f8d057" d="M9.5 17L23 23V31.4L9.5 25.4Z" />
    <path fill="#eebd3c" d="M23 23L38.5 16.6V25L23 31.4Z" />
    <path className="faint" d="M14 19V27.4M14 19L28.8 12.7" />
  </svg>
);

const MatchaBowl = () => (
  <svg viewBox="0 0 48 40" width="48" height="40" aria-hidden="true">
    <path fill="#e8d9bd" d="M17.5 33H30.5L29.6 37H18.4Z" />
    <path
      fill="#f7efdf"
      d="M6 14.5C6.4 25 11.4 34 18.4 34.4H29.6C36.6 34 41.6 25 42 14.5Z"
    />
    <ellipse fill="#f7efdf" cx="24" cy="14.5" rx="18" ry="5.6" />
    <ellipse fill="#8db04c" cx="24" cy="15" rx="15" ry="4" />
    <path
      className="foam"
      d="M14.5 15.2C17 12.8 23 12.4 27.4 13.4C31 14.3 29.4 16.6 25.4 16.6C22.4 16.6 21 15.6 22.6 14.9"
    />
    <path className="faint" d="M9.6 23.5C14 26.4 20 27.4 24.6 27.2" />
  </svg>
);

const CoffeeMug = () => (
  <svg viewBox="0 0 48 40" width="48" height="40" aria-hidden="true">
    <path className="handle-edge" d="M33 18.4C42.6 16.2 43.6 29.6 32.4 30.4" />
    <path className="handle" d="M33 18.4C42.6 16.2 43.6 29.6 32.4 30.4" />
    <path
      fill="#fffdf6"
      d="M8.5 14V30C8.5 34.6 13 37 21.2 37S34 34.6 34 30V14Z"
    />
    <ellipse fill="#fffdf6" cx="21.25" cy="14" rx="12.75" ry="4.6" />
    <ellipse fill="#2a1810" cx="21.25" cy="14.4" rx="10.2" ry="3.1" />
    <path className="shine" d="M14.6 13.6C16.4 12.5 19 12.2 21.6 12.3" />
    <path
      className="steam"
      d="M17 7.4C15 5.6 19 4 17 1.8M25 7.4C23 5.6 27 4 25 1.8"
    />
  </svg>
);

export const DRAWINGS = {
  butter: ButterDish,
  matcha: MatchaBowl,
  "black-coffee": CoffeeMug,
};
