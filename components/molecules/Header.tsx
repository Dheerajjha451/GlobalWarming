"use client";

import { useState } from "react";
import { Logo } from "@/components/atoms/Logo";
import { ArrowUpRightIcon } from "@/components/ui/arrow-up-right";
import { Bubble } from "@/components/canvasui/Bubble";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="header"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <Bubble
        className="navigation-bubble"
        size={21}
        trail={14}
        tint={[0.18, 0.48, 0.32]}
        tintStrength={0.55}
        colorA={[0.15, 0.48, 0.32]}
        colorB={[0.91, 0.43, 0.24]}
      />
      <Logo />
      <nav
        id="main-navigation"
        className={open ? "navigation-open" : ""}
        aria-label="Main navigation"
      >
        {open && (
          <Bubble
            className="mobile-menu-bubble"
            size={21}
            trail={14}
            tint={[0.18, 0.48, 0.32]}
            tintStrength={0.55}
            colorA={[0.15, 0.48, 0.32]}
            colorB={[0.91, 0.43, 0.24]}
          />
        )}
        <a href="#story" onClick={() => setOpen(false)}>
          The story
        </a>
        <a href="#evidence" onClick={() => setOpen(false)}>
          The evidence
        </a>
        <a href="#future" onClick={() => setOpen(false)}>
          Our future
        </a>
        <a
          className="mobile-data-link"
          href="#sources"
          onClick={() => setOpen(false)}
        >
          Explore the data
        </a>
      </nav>
      <a className="header-link" href="#sources">
        Explore the data <ArrowUpRightIcon size={15} />
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="main-navigation"
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}
