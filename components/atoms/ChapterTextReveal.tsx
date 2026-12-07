"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

export function ChapterTextReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const copy = ref.current;
    if (!copy || copy.getBoundingClientRect().bottom <= 0) return;
    copy.dataset.reveal = "pending";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        copy.dataset.reveal = "entered";
        observer.disconnect();
      },
      { threshold: 0.12 },
    );
    observer.observe(copy);
    return () => {
      observer.disconnect();
      delete copy.dataset.reveal;
    };
  }, []);
  return (
    <div ref={ref} className="story-chapter-copy">
      {children}
    </div>
  );
}
