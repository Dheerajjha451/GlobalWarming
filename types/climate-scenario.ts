export type ClimateLens = "forest" | "heat" | "rain" | "signal";

export type ClimateScenario = {
  id: ClimateLens;
  label: string;
  description: string;
  image: string;
  stages: [string, string, string];
};
