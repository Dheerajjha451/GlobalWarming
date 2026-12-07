"use client";

import { useEffect, useRef } from "react";

export function Daylight() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => {
      const now = new Date();
      const hour =
        now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
      const daylight = Math.max(0, Math.sin(((hour - 6) / 12) * Math.PI));
      ref.current?.style.setProperty(
        "--shadow-shift",
        `${(hour / 24 - 0.5) * 30}%`,
      );
      ref.current?.style.setProperty(
        "--night-shade",
        String(0.13 + (1 - daylight) * 0.35),
      );
    };
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);
  return <div className="landscape-light" ref={ref} aria-hidden="true" />;
}
