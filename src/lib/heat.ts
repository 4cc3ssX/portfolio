/** Where the four heat colours of a titanium tube sit along its gradient. */
export const STOPS = [0, 0.36, 0.68, 1];

/** The gradient's line across a drawing, corner to corner. */
export function sweep(viewBox: string) {
  const [x, y, width, height] = viewBox.split(" ").map(Number);
  return {
    x1: x + width * 0.06,
    y1: y + height * 0.06,
    x2: x + width * 0.92,
    y2: y + height * 0.92,
  };
}
