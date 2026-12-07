import { ArrowDownIcon } from "@/components/ui/arrow-down";
import { StoryThread } from "@/components/molecules/StoryThread";
import { StoryChapter } from "@/components/molecules/StoryChapter";
import { chapters } from "@/lib/climate-data";

export function Story() {
  return (
    <section className="story section-wrap" id="story">
      <div className="section-heading">
        <div>
          <span className="section-label">
            <span /> THE STORY OF US
          </span>
          <h2>
            A changing planet,
            <br />
            <em>through time.</em>
          </h2>
        </div>
        <p>
          Our climate has always changed. What makes this chapter different is
          us. Follow the thread from the past to the present.
        </p>
      </div>
      <StoryThread>
        {chapters.map((chapter, index) => (
          <StoryChapter key={chapter.year} chapter={chapter} index={index} />
        ))}
      </StoryThread>
      <div className="story-footnote">
        <span>THE PAST HELPS US UNDERSTAND THE PRESENT.</span>
        <div className="story-footnote-end">
          KEEP EXPLORING <ArrowDownIcon size={15} />
        </div>
      </div>
    </section>
  );
}
