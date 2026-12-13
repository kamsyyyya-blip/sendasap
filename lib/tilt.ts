export type TiltGeometry = {
  left: number;
  top: number;
  width: number;
  height: number;
};

export function tiltAngles({
  pointerX,
  pointerY,
  geometry,
  max = 6,
}: {
  pointerX: number;
  pointerY: number;
  geometry: TiltGeometry;
  max?: number;
}): { rotateX: number; rotateY: number } {
  const relativeX = (pointerX - geometry.left) / geometry.width - 0.5;
  const relativeY = (pointerY - geometry.top) / geometry.height - 0.5;
  const clamp = (value: number) => Math.max(-max, Math.min(max, value));
  const clean = (value: number) => (value === 0 ? 0 : value);

  return {
    rotateX: clean(clamp(-relativeY * max * 2)),
    rotateY: clean(clamp(relativeX * max * 2)),
  };
}
