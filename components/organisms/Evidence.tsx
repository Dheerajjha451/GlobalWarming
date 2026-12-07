import { ArrowUpRightIcon } from "@/components/ui/arrow-up-right";
import { AnimatedNumber } from "@/components/atoms/AnimatedNumber";
export function Evidence() {
  return (
    <section className="evidence" id="evidence">
      <div className="section-wrap evidence-inner">
        <div>
          <span className="section-label light">
            <span /> THE EVIDENCE
          </span>
          <h2>
            The numbers tell
            <br />
            <em>the story.</em>
          </h2>
          <p>
            Behind every number is a changing ocean, a shifting season, and a
            community adapting to a warmer world.
          </p>
          <a className="light-link" href="#sources">
            Explore the sources <ArrowUpRightIcon size={16} />
          </a>
        </div>
        <div className="stat-grid">
          <div>
            <span>01 / TEMPERATURE</span>
            <strong>
              +<AnimatedNumber value={1.43} />
              <small>°C</small>
            </strong>
            <p>Global temperature in 2025 above the 1850–1900 average.</p>
          </div>
          <div>
            <span>02 / ATMOSPHERE</span>
            <strong>
              <AnimatedNumber value={425.62} />
              <small> ppm</small>
            </strong>
            <p>NOAA&apos;s global average atmospheric CO₂ in 2025.</p>
          </div>
          <div className="stat-note">
            A single year above 1.5°C does not mean the Paris Agreement’s
            long-term temperature goal has been crossed. Climate is measured
            over decades.
          </div>
        </div>
      </div>
    </section>
  );
}
