import Tick from "../Tick";

// A button that stays where it is, ticked, once it has been used.
export default function Choice({ done, onClick, children, ...rest }) {
  return (
    <button
      type="button"
      aria-disabled={done}
      onClick={done ? undefined : onClick}
      {...rest}
    >
      {done && <Tick size={16} />}
      {children}
    </button>
  );
}
