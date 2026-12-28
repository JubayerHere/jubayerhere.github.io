// What the little window shows. Each theme has its own view, and the styles
// pick the right one, so it is correct before any script has run.

const LEAVES = [
  // x, y, turn, size
  [28.4, 5.2, 196, 1.05],
  [25.2, 6.4, 118, 0.9],
  [23.4, 6.2, 236, 0.85],
  [20.6, 7.8, 112, 0.95],
  [18.8, 7.4, 214, 0.8],
  [28.6, 11.8, 160, 0.9],
];

const AwakeCat = () => (
  <g>
    <path
      className="cat-fur"
      d="M8.8 27C8.2 23.4 9.2 21 10.9 20L10.5 16.2L12.8 17.9C13.6 17.7 14.4 17.7 15.2 17.9L17.5 16.2L17.1 20C18.8 21 19.8 23.4 19.2 27Z"
    />
    <circle className="cat-eyes" cx="12.6" cy="19.9" r="0.62" />
    <circle className="cat-eyes" cx="15.4" cy="19.9" r="0.62" />
  </g>
);

const SleepingCat = () => (
  <g>
    <path
      className="cat-fur"
      d="M6.4 27C5.4 23 8.4 20.2 12.6 20.2C16.6 20.2 19 21.8 20 24.4L20.4 27Z"
    />
    <path className="cat-line" d="M8 26.2C10.4 26.4 13.4 25.8 15 24" />
    <path
      className="cat-fur"
      d="M16.6 23L16.2 19.7L18.9 21C19.7 20.8 20.7 20.8 21.5 21L24.2 19.7L23.8 23C24.6 25.2 23.2 27 20.2 27C17.2 27 15.8 25.2 16.6 23Z"
    />
    <path
      className="cat-nap"
      d="M17.8 24Q18.6 24.8 19.4 24M21 24Q21.8 24.8 22.6 24"
    />
  </g>
);

export default function WindowScene() {
  return (
    <svg viewBox="0 0 32 32" width="40" height="40" aria-hidden="true">
      <clipPath id="window-glass">
        <rect x="4" y="3" width="24" height="24" rx="2.5" />
      </clipPath>
      <g clipPath="url(#window-glass)">
        <g className="only-butter">
          <path fill="#a9d8ea" d="M4 3H28V27H4Z" />
          <circle fill="#fff1bd" cx="22" cy="9" r="5" opacity="0.7" />
          <circle fill="#ffd04a" cx="22" cy="9" r="3.1" />
          <path
            fill="#a8cd88"
            d="M4 23C9 19.6 14 20.4 18 22.2C22 23.6 25.4 21.8 28 21V27H4Z"
          />
        </g>
        <g className="only-matcha">
          <path fill="#eef6d9" d="M4 3H28V27H4Z" />
          <path
            className="twig"
            d="M28 4.6C24.4 5.6 21.4 7.6 17.4 7.4M28 11.4L26.6 12"
          />
          {LEAVES.map(([x, y, turn, size]) => (
            <path
              key={`${x} ${y}`}
              fill={turn > 180 ? "#8bb457" : "#5f9140"}
              d="M0 0C1.6 -2.1 4.4 -2.1 6.2 0C4.4 2.1 1.6 2.1 0 0Z"
              transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}
            />
          ))}
          <path
            fill="#7eaa50"
            d="M17.6 27C17.2 23.4 19.8 21.4 22 22C23 19.8 26 19.4 28 20.6V27Z"
          />
        </g>
        <g className="only-black-coffee">
          <path fill="#17223f" d="M4 3H28V27H4Z" />
          <path
            fill="#f7e2a4"
            d="M22.6 5.2A4 4 0 1 0 26 11.2A3.6 3.6 0 0 1 22.6 5.2Z"
          />
          <g fill="#f7e2a4">
            <circle cx="8.4" cy="7.4" r="0.6" />
            <circle cx="12.6" cy="11" r="0.5" />
            <circle cx="24.6" cy="18" r="0.5" />
          </g>
        </g>
        <path className="window-bars" d="M16 3V15M4 15H28" />
        <g className="only-butter only-matcha">
          <AwakeCat />
        </g>
        <g className="only-black-coffee">
          <SleepingCat />
        </g>
      </g>
      <rect
        className="window-bars"
        x="4"
        y="3"
        width="24"
        height="24"
        rx="2.5"
      />
      <path className="window-bars" d="M2 27.6H30" />
    </svg>
  );
}
