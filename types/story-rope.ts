export type NailPoint = { x: number; y: number };
export type RopeSection = {
  path: string;
  start: number;
  end: number;
  nailIndex?: number;
  waveAmplitude?: number;
};

export type RopeWavePoint = NailPoint & {
  normalX: number;
  normalY: number;
  distance: number;
};
