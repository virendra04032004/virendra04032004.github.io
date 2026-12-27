export function sample(seed) {
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const jitter = () => (random() + random() + random() - 1.5) * 0.44;
  const centers = [
    [-0.54, -0.36, 0.3],
    [0.48, -0.3, -0.2],
    [0, 0.52, 0.33],
    [0.02, 0.06, -0.56],
  ];
  return Array.from({ length: 240 }, (_, i) =>
    centers[i % 4].map((n) => n + jitter()),
  );
}
const distance = (a, b) => a.reduce((s, v, i) => s + (v - b[i]) ** 2, 0);
export function start(data, k) {
  const centers = Array.from({ length: k }, (_, i) => data[i * 13]);
  return { data, centers, labels: [], steps: 0, done: false };
}
export function advance(state) {
  if (state.done) return state;
  const { data, centers } = state;
  const labels = data.map((p) =>
    centers.reduce(
      (best, c, j) => (distance(p, c) < distance(p, centers[best]) ? j : best),
      0,
    ),
  );
  const sums = centers.map(() => [0, 0, 0]),
    counts = centers.map(() => 0);
  data.forEach((point, i) => {
    const j = labels[i];
    counts[j]++;
    point.forEach((x, d) => (sums[j][d] += x));
  });
  const next = sums.map((v, j) =>
    counts[j] ? v.map((x) => x / counts[j]) : centers[j],
  );
  const error = data.reduce(
    (sum, p, i) => sum + distance(p, next[labels[i]]),
    0,
  );
  return {
    data,
    centers: next,
    labels,
    steps: state.steps + 1,
    error,
    done: labels.every((v, i) => v === state.labels[i]),
  };
}
