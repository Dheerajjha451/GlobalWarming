import type { CSSProperties } from "react";

export function GrassTuft({ index }: { index: number }) {
  const style = {
    "--crop": `${(index * 37) % 100}%`,
    "--blade-height": `${87 + ((index * 11) % 14)}%`,
    "--wind-delay": `${-index * 0.17}s`,
  } as CSSProperties;
  return (
    <span className="grass-hit-area" style={style}>
      <i className="grass-tuft grass-tuft-back" />
      <i className="grass-tuft grass-tuft-front" />
    </span>
  );
}
