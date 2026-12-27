// Small deterministic datasets make repeated demo runs comparable.
export const samples = [
  {
    title: "Café orders",
    input: "Outdoor temperature",
    unit: "°C",
    target: "iced drinks",
    min: 10,
    max: 40,
    curve: (x) => 16 + 3 * x,
    noise: 9,
  },
  {
    title: "Delivery time",
    input: "Route distance",
    unit: "km",
    target: "minutes",
    min: 1,
    max: 31,
    curve: (x) => 9 + 1.4 * x + 24 * Math.floor(x / 10),
    noise: 4,
  },
];
export function rows(id) {
  const s = samples[id];
  return Array.from({ length: 60 }, (_, i) => {
    const x = s.min + (i * (s.max - s.min)) / 59;
    return {
      x,
      y: Math.round(
        s.curve(x) + s.noise * Math.sin(81 * i + 12) * Math.cos(i * 0.73),
      ),
      test: i % 5 === 2,
    };
  });
}
const mean = (values) => values.reduce((a, b) => a + b, 0) / values.length;
function linear(data) {
  const mx = mean(data.map((p) => p.x)),
    my = mean(data.map((p) => p.y));
  const slope =
    mean(data.map((p) => (p.x - mx) * (p.y - my))) /
    mean(data.map((p) => (p.x - mx) ** 2));
  return (x) => my + slope * (x - mx);
}
function nearest(data, k) {
  return (x) =>
    mean(
      [...data]
        .sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))
        .slice(0, k)
        .map((p) => p.y),
    );
}
export function compare(data) {
  const training = data.filter((p) => !p.test),
    validation = data.filter((p) => p.test);
  return [0, 3, 7, 11]
    .map((k) => {
      const predict = k ? nearest(training, k) : linear(training);
      return {
        name: k ? "Nearest neighbours · k = " + k : "Linear regression",
        predict,
        mae: mean(validation.map((p) => Math.abs(p.y - predict(p.x)))),
      };
    })
    .sort((a, b) => a.mae - b.mae);
}
