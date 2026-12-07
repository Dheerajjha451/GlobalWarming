export function Butterflies() {
  return (
    <div className="meadow-flight" aria-hidden="true">
      {["amber", "white", "copper"].map((color) => (
        <span className={`butterfly-route butterfly-${color}`} key={color}>
          <span className="butterfly">
            <i />
            <i />
          </span>
        </span>
      ))}
    </div>
  );
}
