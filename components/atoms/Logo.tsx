export function Logo() {
  return (
    <a className="brand" href="#top" aria-label="Earth in Time home">
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M20 8c0-4 3-6 7-6 0 4-2 7-7 7" fill="#e96f3d" />
        <path
          d="M20 9c-1-3-3-4-6-4"
          stroke="#174b39"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="20" cy="23" r="15" fill="#174b39" />
        <path
          d="M8 19c2-2 5-3 7-2l1 3-3 2-1 4-4-1M27 11l-3 3 1 3 4 1 2 4 3-1"
          fill="#a9c9a2"
        />
        <circle cx="16" cy="23" r="1.4" fill="#fffaf0" />
        <circle cx="24" cy="23" r="1.4" fill="#fffaf0" />
        <path
          d="M17.5 28c1.6 1.3 3.4 1.3 5 0"
          stroke="#fffaf0"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M7 31 4 33m29-2 3 2"
          stroke="#174b39"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span>
        earth<span className="brand-light">in</span>time
      </span>
    </a>
  );
}
