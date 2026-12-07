// The center of the gust follows the pointer. Its edges part in opposite
// directions, with a smaller push in the direction the hand is moving.
export function grassBend(
  center: number,
  cursor: number,
  radius: number,
  drift: number,
) {
  const distance = (center - cursor) / radius;
  const weight = Math.max(0, 1 - distance * distance);
  const direction = Math.tanh(distance * 5);
  return {
    angle: (direction * 32 + drift * 11) * weight,
    wave: weight * 14,
  };
}
