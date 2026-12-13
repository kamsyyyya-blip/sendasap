export type MagneticGeometry = {
  left: number;
  top: number;
  width: number;
  height: number;
};

export function magneticOffset({
  pointerX,
  pointerY,
  geometry,
  strength = 0.22,
  max = 8,
}: {
  pointerX: number;
  pointerY: number;
  geometry: MagneticGeometry;
  strength?: number;
  max?: number;
}): { x: number; y: number } {
  const relativeX = pointerX - (geometry.left + geometry.width / 2);
  const relativeY = pointerY - (geometry.top + geometry.height / 2);
  const clamp = (value: number) => Math.max(-max, Math.min(max, value));

  return {
    x: clamp(relativeX * strength),
    y: clamp(relativeY * strength),
  };
}
