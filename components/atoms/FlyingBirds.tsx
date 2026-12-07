export function FlyingBirds() {
  return (
    <div className="flying-birds" aria-hidden="true">
      {[0, 1, 2].map((bird) => (
        <span className={`flying-bird bird-${bird}`} key={bird}>
          <svg viewBox="0 0 48 20" fill="none">
            <path
              d="M2 5c8-1 14 3 22 11C32 8 38 4 46 5c-8 3-14 8-22 13C16 13 10 8 2 5Z"
              fill="currentColor"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}
