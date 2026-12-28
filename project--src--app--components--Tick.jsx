// A hand-drawn check mark, in whatever color the text around it has.
export default function Tick({ size = 18, className = "" }) {
  return (
    <svg
      className={`tick ${className}`}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <path d="M4 13C6 14.6 7.6 16.8 8.6 19C11 13 14.8 8 20.4 4.4" />
    </svg>
  );
}
