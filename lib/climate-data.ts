import type { ClimateChapter } from "@/types/climate";

export const chapters: ClimateChapter[] = [
  {
    year: "1850",
    label: "THE BASELINE",
    title: "A world before the rise",
    description:
      "The 1850–1900 average gives scientists a reference point for a world before widespread industrial warming.",
    detail: "A POINT OF REFERENCE",
    source: "https://www.ipcc.ch/report/ar6/syr/",
    image: "/images/chapters/1850.webp",
    imageAlt: "Mist hanging over a forested mountain valley",
    caption: "The reference period",
  },
  {
    year: "1958",
    label: "THE MEASUREMENT",
    title: "The atmosphere keeps score",
    description:
      "Continuous measurements at Mauna Loa began to reveal an unmistakable rise in atmospheric carbon dioxide.",
    detail: "THE KEELING CURVE BEGINS",
    source: "https://gml.noaa.gov/ccgg/trends/history.html",
    image: "/images/chapters/1958.webp",
    imageAlt: "An air sampling mast above the clouds on a volcanic slope",
    caption: "Atmospheric sampling",
  },
  {
    year: "1988",
    label: "THE AWAKENING",
    title: "The signal becomes clear",
    description:
      "The IPCC was established to assess the science of climate change, its impacts and possible responses.",
    detail: "THE IPCC IS ESTABLISHED",
    source: "https://www.ipcc.ch/about/",
    image: "/images/chapters/1988.webp",
    imageAlt:
      "A researcher compares a temperature map with printed climate records",
    caption: "Assessing the evidence",
  },
  {
    year: "2015",
    label: "THE AGREEMENT",
    title: "The world makes a promise",
    description:
      "The Paris Agreement brought nations together to pursue efforts to limit long-term warming to 1.5°C.",
    detail: "THE PARIS AGREEMENT",
    source: "https://unfccc.int/process-and-meetings/the-paris-agreement",
    image: "/images/chapters/2015.webp",
    imageAlt: "A conference gavel in front of national flags",
    caption: "Climate negotiations",
  },
  {
    year: "2025",
    label: "THE PRESENT",
    title: "The story is still being written",
    description:
      "The world was about 1.43°C warmer than the 1850–1900 average in 2025. Every fraction of a degree matters.",
    detail: "+1.43°C ABOVE THE BASELINE",
    source:
      "https://wmo.int/publication-series/state-of-global-climate/state-of-global-climate-2025",
    image: "/images/chapters/2025.webp",
    imageAlt: "Blue ice at a glacier terminus above a pool of meltwater",
    caption: "Glacier melt",
  },
];
