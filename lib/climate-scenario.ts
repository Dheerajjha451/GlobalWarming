import type { ClimateScenario } from "@/types/climate-scenario";

export const climateLenses: ClimateScenario[] = [
  {
    id: "forest",
    label: "Forest loss",
    image: "/images/valley-canopy.webp",
    description:
      "Repeated drought can weaken trees over several seasons. As trees die, gaps open in the canopy and dead wood accumulates on the ground.",
    stages: [
      "A leafy canopy shades the hillside",
      "Gaps open between the crowns",
      "Bare branches and fallen trunks break up the meadow",
    ],
  },
  {
    id: "heat",
    label: "Heat & drought",
    image: "/images/future-dry.png",
    description:
      "Heat increases evaporative demand. In a dry spell, grasses can brown and streamflow can decline as the catchment loses moisture.",
    stages: [
      "Green slopes above the river",
      "Grass begins to brown on the slopes",
      "Dry ground borders a narrower river",
    ],
  },
  {
    id: "rain",
    label: "Heavy rain",
    image: "/images/valley-flood.webp",
    description:
      "When intense rain sends runoff into a river faster than its channel can carry it, water spreads across the floodplain. Higher ground can stay dry.",
    stages: [
      "Rain gathers over the valley",
      "The river spreads beyond its banks",
      "Floodwater surrounds trees on the valley floor",
    ],
  },
  {
    id: "signal",
    label: "Climate signal",
    image: "/images/future-dry.png",
    description:
      "This graphic interpretation traces changes in the landscape. Each increment of warming increases risks to people and ecosystems.",
    stages: [
      "The valley in outline",
      "A changing pattern of vegetation",
      "Dry slopes in high contrast",
    ],
  },
];
