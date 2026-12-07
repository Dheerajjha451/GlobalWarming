import { ChapterTextReveal } from "@/components/atoms/ChapterTextReveal";
import Image from "next/image";
import { ArrowUpRightIcon } from "@/components/ui/arrow-up-right";
import type { ClimateChapter } from "@/types/climate";

export function StoryChapter({
  chapter,
  index,
}: {
  chapter: ClimateChapter;
  index: number;
}) {
  return (
    <article
      className={`story-chapter ${index % 2 === 0 ? "story-chapter-reverse" : ""}`}
    >
      <ChapterTextReveal>
        <div className="story-chapter-date">{chapter.year}</div>
        <span className="story-chapter-label">{chapter.label}</span>
        <h3>
          {chapter.title}
          <span>.</span>
        </h3>
        <p>{chapter.description}</p>
        <div className="story-chapter-detail">{chapter.detail}</div>
        <a href={chapter.source} target="_blank" rel="noreferrer">
          Explore the source <ArrowUpRightIcon size={15} />
        </a>
      </ChapterTextReveal>
      <div className="story-chapter-image">
        <figure className="wall-print">
          <Image
            src={chapter.image}
            alt={chapter.imageAlt}
            fill
            sizes="(max-width: 800px) 90vw, 410px"
            style={{ objectFit: "cover" }}
          />
          <figcaption className="story-image-caption">
            <span>{chapter.caption}</span>
            <span>{chapter.year}</span>
          </figcaption>
        </figure>
        <span className="wall-nail" aria-hidden="true">
          <span className="nail-head" />
        </span>
      </div>
    </article>
  );
}
