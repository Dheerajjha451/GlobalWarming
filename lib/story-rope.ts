import type { NailPoint, RopeSection } from "../types/story-rope";

const entryLift = 7.5;
const exitLift = 9.5;
const approach = 36;
const release = 44;

export function ropeProgress(cursor: number, start: number, end: number) {
  return Math.max(0, Math.min(1, (cursor - start) / (end - start)));
}

// A print stays on the wall after its entrance, including during reverse scroll and remeasurement.
export function pinStage(cursor: number, loopStart: number, previous?: string) {
  if (previous === "pinned" || cursor >= loopStart - 30) return "pinned";
  if (previous === "print" || cursor >= loopStart - 112) return "print";
  return "pending";
}

function wrapDirection(nails: NailPoint[], index: number, narrow: boolean) {
  if (narrow) return index > 0 && index === nails.length - 1 ? 1 : -1;
  const current = nails[index].x;
  const travel =
    index + 1 < nails.length
      ? nails[index + 1].x - current
      : current - (nails[index - 1]?.x ?? current);
  return Math.sign(travel) || 1;
}

// The first and last turns close exactly at the point where the strand touches the nail.
function curlAroundPin({ x, y }: NailPoint, direction: number, lift: number) {
  const point = (across: number, down: number) =>
    `${x + across * direction} ${y + down}`;
  const handle = entryLift * 0.552285; // Quarter-circle Bézier handle.
  return [
    `M ${point(0, -entryLift)}`,
    `C ${point(handle, -entryLift)} ${point(entryLift, -handle)} ${point(entryLift, 0)}`,
    `C ${point(entryLift, handle)} ${point(handle, entryLift)} ${point(0, entryLift)}`,
    `C ${point(-handle, entryLift)} ${point(-entryLift, handle)} ${point(-entryLift, 0)}`,
    `C ${point(-entryLift, -handle)} ${point(-handle, -lift)} ${point(0, -lift)}`,
  ].join(" ");
}

export function buildStoryRope(
  nails: NailPoint[],
  narrow: boolean,
): RopeSection[] {
  const sections: RopeSection[] = [];
  for (let i = 0; i < nails.length; i++) {
    const pin = nails[i];
    const { x, y } = pin;
    const entryY = y - entryLift;
    const lift = i === 0 || i === nails.length - 1 ? entryLift : exitLift;
    const exitY = y - lift;
    const direction = wrapDirection(nails, i, narrow);
    if (i === 0) {
      sections.push({
        path: `M ${x - direction * 54} ${entryY - 16} C ${x - direction * 40} ${entryY - 33} ${x - direction * 35} ${entryY - 2} ${x - direction * 24} ${entryY - 4} S ${x - direction * 10} ${entryY} ${x} ${entryY}`,
        start: y - 114,
        end: y - approach,
      });
    }
    sections.push({
      path: curlAroundPin(pin, direction, lift),
      start: y - approach,
      end: y + release,
      nailIndex: i,
    });
    const next = nails[i + 1];
    if (!next) continue;
    const span = next.x - x;
    const drop = next.y - y;
    const nextEntryY = next.y - entryLift;
    const start = narrow
      ? { x: 18, y: exitY + 43 }
      : { x: x + span * 0.18, y: exitY + drop * 0.16 };
    const end = narrow
      ? { x: 18, y: nextEntryY - 62 }
      : { x: x + span * 0.82, y: nextEntryY - drop * 0.17 };
    const leadX = (end.x - start.x) * 0.16;
    const leadY = Math.min(narrow ? 24 : Infinity, (end.y - start.y) * 0.16);
    const departure = narrow ? x - 52 : x + span * 0.14;
    const nextDirection = wrapDirection(nails, i + 1, narrow);
    const endHandle = narrow ? 32 : Math.min(38, Math.abs(span) * 0.1);
    const arrival =
      narrow && nextDirection < 0
        ? `C ${end.x + leadX} ${end.y + leadY} ${next.x + 26} ${nextEntryY - 44} ${next.x + 28} ${nextEntryY - 20} S ${next.x + 12} ${nextEntryY} ${next.x} ${nextEntryY}`
        : `C ${end.x + leadX} ${end.y + leadY} ${next.x - nextDirection * endHandle} ${nextEntryY} ${next.x} ${nextEntryY}`;
    const path = `M ${x} ${exitY} C ${departure} ${exitY} ${start.x - leadX} ${start.y - leadY} ${start.x} ${start.y} L ${end.x} ${end.y} ${arrival}`;
    sections.push({
      path,
      start: y + release,
      end: next.y - approach,
      waveAmplitude: narrow ? 8 : 11,
    });
  }
  return sections;
}
