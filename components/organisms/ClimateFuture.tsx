"use client";

import {
  shouldReduceMotion,
  subscribeMotionPreference,
} from "@/lib/motion-preference";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { HeatDistortion } from "@/components/atoms/HeatDistortion";
import { ValleyWeather } from "@/components/atoms/ValleyWeather";
import { ClimateEffects } from "@/components/molecules/ClimateEffects";
import { climateLenses } from "@/lib/climate-scenario";
import { followPointer } from "@/lib/smooth-pointer";
import { paintClimatePointer } from "@/lib/climate-pointer";
import type { ClimateLens } from "@/types/climate-scenario";
import { ArrowUpRightIcon } from "@/components/ui/arrow-up-right";

export function ClimateFuture() {
  const [warming, setWarming] = useState(1.5);
  const [lens, setLens] = useState<ClimateLens>("forest");
  const [showEffects, setShowEffects] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stage = stageRef.current;
    if (stage)
      return followPointer(stage, (sample) =>
        paintClimatePointer(stage, sample),
      );
  }, []);
  const intensity = (warming - 1.5) / 2.5;
  const selected = climateLenses.find((item) => item.id === lens)!;
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let visible = false;
    const sync = () =>
      setShowEffects(visible && !shouldReduceMotion() && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(section);
    const unsubscribeMotion = subscribeMotionPreference(sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      unsubscribeMotion();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return (
    <section className="climate-future" id="possible-futures" ref={sectionRef}>
      <div className="climate-future-heading">
        <div>
          <h2>
            What could a warmer
            <br />
            <em>world feel like?</em>
          </h2>
        </div>
        <p>
          Follow the river, grassland and tree canopy as you explore different
          warming levels.
        </p>
      </div>
      <div className="climate-explorer">
        <div
          className="climate-stage"
          ref={stageRef}
          data-lens={lens}
          style={
            {
              "--dryness": intensity,
              "--scenario-image": `url("${selected.image}")`,
            } as CSSProperties
          }
        >
          {lens === "heat" && showEffects && <HeatDistortion />}
          <ClimateEffects
            lens={lens}
            intensity={intensity}
            enabled={showEffects}
          >
            <div className="valley-layers">
              <div className="climate-stage-green" />
              <div className="climate-stage-dry" />
            </div>
            {lens === "heat" && showEffects && (
              <div aria-hidden="true" className="heat-refraction">
                <div className="valley-layers">
                  <div className="climate-stage-green" />
                  <div className="climate-stage-dry" />
                </div>
              </div>
            )}
            <div
              className={`climate-effect-fallback climate-effect-${lens}`}
              aria-hidden="true"
            />
          </ClimateEffects>
          <div className="scenario-hover-view" aria-hidden="true" />
          {showEffects && lens !== "signal" && (
            <ValleyWeather lens={lens} intensity={intensity} />
          )}
          <div className="valley-caption">
            <small>{selected.label}</small>
            <strong>
              {selected.stages[intensity < 0.23 ? 0 : intensity < 0.72 ? 1 : 2]}
            </strong>
          </div>
        </div>
        <div className="climate-panel">
          <div className="climate-panel-top">
            <span>EXPLORE WARMING LEVELS</span>
            <strong>
              +{warming.toFixed(1)}
              <small>°C</small>
            </strong>
          </div>
          <p>Global warming relative to the 1850–1900 average</p>
          <label className="visually-hidden" htmlFor="warming-level">
            Global warming level
          </label>
          <input
            id="warming-level"
            className="warming-slider"
            type="range"
            min="1.5"
            max="4"
            step="0.1"
            value={warming}
            onChange={(event) => setWarming(Number(event.target.value))}
            aria-valuetext={`${warming.toFixed(1)} degrees Celsius above the 1850 to 1900 average`}
          />
          <div className="warming-limits">
            <span>+1.5°C</span>
            <span>+4.0°C</span>
          </div>
          <div className="climate-lens-label">CHOOSE A SCENARIO</div>
          <p className="climate-pointer-hint">
            Move the slider to change the valley. Hover or touch the landscape
            to explore it up close.
          </p>
          <div className="climate-lenses" aria-label="Climate effect">
            <span className="visually-hidden">Choose an effect</span>
            {climateLenses.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={lens === item.id}
                onClick={() => setLens(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <p className="climate-lens-copy" aria-live="polite">
            {selected.description}
          </p>
          <p className="climate-disclaimer">
            The slider compares possible conditions. Local outcomes depend on
            rainfall, terrain and land use.
          </p>
          <a
            className="climate-source"
            href="https://www.ipcc.ch/report/ar6/syr/summary-for-policymakers/"
            target="_blank"
            rel="noreferrer"
          >
            Read the IPCC assessment <ArrowUpRightIcon size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
