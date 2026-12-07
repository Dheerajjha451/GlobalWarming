"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { buildStoryRope, pinStage, ropeProgress } from "@/lib/story-rope";
import { extendingRopePath, sampleRopeGuide } from "@/lib/rope-wave";
import type { RopeSection } from "@/types/story-rope";

export function StoryThread({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sections, setSections] = useState<RopeSection[]>([]);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const wall = containerRef.current;
    if (!wall) return;
    const pins = Array.from(wall.querySelectorAll<HTMLElement>(".wall-nail"));
    const measure = () => {
      const bounds = wall.getBoundingClientRect();
      const points = pins.map((pin) => {
        const rect = pin.getBoundingClientRect();
        return {
          x: rect.left + rect.width / 2 - bounds.left,
          y: rect.top + rect.height / 2 - bounds.top,
        };
      });
      setSections(
        buildStoryRope(points, matchMedia("(max-width: 800px)").matches),
      );
    };
    const observer = new ResizeObserver(measure);
    observer.observe(wall);
    wall
      .querySelectorAll("article, .story-chapter-image")
      .forEach((node) => observer.observe(node));
    window.addEventListener("resize", measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useLayoutEffect(() => {
    const wall = containerRef.current;
    if (!wall || !sections.length) return;
    const paths = wall.querySelectorAll<SVGPathElement>(".measured-rope path");
    const photos = wall.querySelectorAll<HTMLElement>(".story-chapter-image");
    const guides = sections.map((section, i) => {
      if (!section.waveAmplitude) return;
      paths[i].setAttribute("d", section.path);
      return sampleRopeGuide(paths[i]);
    });
    const previous = new Array<number>(sections.length).fill(-1);
    let frame = 0;
    const draw = () => {
      frame = 0;
      const cursor =
        window.innerHeight * 0.64 - wall.getBoundingClientRect().top;
      sections.forEach((section, i) => {
        const progress = reduced
          ? 1
          : ropeProgress(cursor, section.start, section.end);
        const guide = guides[i];
        if (
          progress !== previous[i] &&
          guide?.length &&
          section.waveAmplitude
        ) {
          paths[i].setAttribute(
            "d",
            extendingRopePath(guide, section.waveAmplitude, progress),
          );
        }
        previous[i] = progress;
        paths[i].style.strokeDashoffset = String(1 - progress);
        paths[i].style.visibility = progress === 0 ? "hidden" : "visible";
        if (section.nailIndex === undefined) return;
        const photo = photos[section.nailIndex];
        const stage = pinStage(
          reduced ? section.end : cursor,
          section.start,
          photo.dataset.pinStage,
        );
        if (photo.dataset.pinStage !== stage) photo.dataset.pinStage = stage;
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    draw();
    if (!reduced)
      window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [sections, reduced]);

  return (
    <div className="story-thread" ref={containerRef}>
      <svg className="measured-rope" aria-hidden="true">
        {sections.map((section, i) => (
          <path
            key={i}
            d={section.path}
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset="1"
          />
        ))}
      </svg>
      {children}
    </div>
  );
}
