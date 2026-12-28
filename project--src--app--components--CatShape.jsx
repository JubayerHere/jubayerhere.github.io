// The white cat, sitting at (0, 0) with its tail hanging below.
export default function CatShape() {
  return (
    <>
      <g className="cat-tail">
        <path
          className="cat-tail-edge"
          d="M-8.5 -3C-15 1 -15.5 10 -12.5 19.5"
        />
        <path className="cat-tail-fur" d="M-8.5 -3C-15 1 -15.5 10 -12.5 19.5" />
      </g>
      <path
        className="cat-fur"
        d="M-11.6 0.6C-14.6 -8.6 -11.6 -18.4 -4.4 -22L8.2 -21C12 -15 12 -6 10.6 0.8C4 2.6 -6 2.6 -11.6 0.6Z"
      />
      <path
        className="cat-shade"
        d="M-11.6 0.6C-14.6 -8.6 -11.6 -18.4 -4.4 -22C-8.4 -14 -7.4 -5 -3 1.8C-6.4 1.8 -9.6 1.3 -11.6 0.6Z"
      />
      <path className="cat-line" d="M3.4 1.6V-7.6M8 1.3V-7" />
      <path
        className="cat-fur"
        d="M-5.6 -29.4L-6 -38.6L0.6 -34.2C2.6 -34.8 5 -34.8 7 -34.2L13 -38.4L13 -29.2C14.6 -23.6 10.6 -18.8 3.8 -18.8C-3 -18.8 -7.2 -23.6 -5.6 -29.4Z"
      />
      <path
        className="cat-ear"
        d="M-4.6 -31.4L-4.8 -36.4L-1.2 -33.8ZM11.9 -31.2L11.9 -36.2L8.6 -33.7Z"
      />
      <g className="cat-eyes">
        <circle cx="0.3" cy="-27" r="1.25" />
        <circle cx="7.4" cy="-27" r="1.25" />
      </g>
      <path
        className="cat-eyes-shut"
        d="M-1.4 -27.2Q0.3 -25.9 2 -27.2M5.7 -27.2Q7.4 -25.9 9.1 -27.2"
      />
      <path className="cat-ear" d="M2.7 -24.4H5L3.9 -23Z" />
    </>
  );
}
