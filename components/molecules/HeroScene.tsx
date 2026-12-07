export function HeroScene() {
  return (
    <div
      className="meadow-readings"
      aria-label="Global climate readings for 2025"
    >
      <a
        href="https://wmo.int/publication-series/state-of-global-climate/state-of-global-climate-2025"
        target="_blank"
        rel="noreferrer"
      >
        <span>Global temperature · 2025</span>
        <strong>
          +1.43<small>°C</small>
        </strong>
        <small>above 1850–1900 average ↗</small>
      </a>
      <a
        href="https://gml.noaa.gov/aggi/aggi.html"
        target="_blank"
        rel="noreferrer"
      >
        <span>Atmospheric CO₂ · 2025</span>
        <strong>
          425.62<small> ppm</small>
        </strong>
        <small>global mean · NOAA ↗</small>
      </a>
    </div>
  );
}
