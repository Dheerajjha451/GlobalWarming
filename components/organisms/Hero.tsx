import { Butterflies } from "@/components/atoms/Butterflies";
import { FlyingBirds } from "@/components/atoms/FlyingBirds";
import { HandwrittenAccent } from "@/components/atoms/HandwrittenAccent";
import { Grass } from "@/components/molecules/Grass";
import { HeroScene } from "@/components/molecules/HeroScene";
import { ArrowDownIcon } from "@/components/ui/arrow-down";
import { ArrowUpRightIcon } from "@/components/ui/arrow-up-right";

export function Hero() {
  return (
    <section className="hero meadow-hero" id="top">
      <FlyingBirds />
      <div className="hero-copy">
        <h1>
          <span className="hero-reveal-line">
            Our planet is <em>changing.</em>
          </span>
          <span className="hero-reveal-line hero-reveal-soft">
            So is our story.
          </span>
        </h1>
        <p>
          Travel through time to see how our planet has changed and what we can
          still do about it.
        </p>
        <HandwrittenAccent />
        <div className="hero-actions">
          <a className="primary-button" href="#story">
            Explore the story <ArrowDownIcon size={18} />
          </a>
          <a className="text-button" href="#evidence">
            See the evidence <ArrowUpRightIcon size={16} />
          </a>
        </div>
        <HeroScene />
      </div>
      <Grass />
      <Butterflies />
    </section>
  );
}
