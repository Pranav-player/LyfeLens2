// distance between 2 points
export const distance = (a, b) => {
  if (!a || !b) return 0;

  return Math.sqrt(
    Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2)
  );
};

// angle between 3 points (in degrees)
export const angle = (a, b, c) => {
  if (!a || !b || !c) return 0;

  const ab = { x: a.x - b.x, y: a.y - b.y };
  const cb = { x: c.x - b.x, y: c.y - b.y };

  const dot = ab.x * cb.x + ab.y * cb.y;
  const magAB = Math.sqrt(ab.x ** 2 + ab.y ** 2);
  const magCB = Math.sqrt(cb.x ** 2 + cb.y ** 2);

  const cosTheta = dot / (magAB * magCB || 1);

  return Math.acos(Math.min(Math.max(cosTheta, -1), 1)) * (180 / Math.PI);
};

// posture: upright vs lying
export const getBodyOrientation = (kps) => {
  const head = get(kps, "head");
  const hip = get(kps, "left_hip");

  if (!head || !hip) return "unknown";

  const verticalDiff = Math.abs(head.y - hip.y);

  return verticalDiff < 0.15 ? "lying" : "upright";
};

// helper
const get = (kps, name) =>
  kps.find((kp) => kp.name === name);