import data from "../../data/cadence.json";

/** The app's sentence widgets, drawn from the sample athlete's months: for the one to play with and the examples. */
export type Sport = keyof typeof data.totals;
export type Measure = "distance" | "time" | "load";
export type Look = "bars" | "line" | "number";

export const SPORTS: Record<Sport, { name: string; words: string; tint: string }> = {
  run: { name: "Run", words: "runs", tint: "#ff9230" },
  ride: { name: "Ride", words: "rides", tint: "#30d158" },
  swim: { name: "Swim", words: "swims", tint: "#3cd3fe" },
};
export const NAMES: Record<Measure, string> = { distance: "Distance", time: "Time", load: "Load" };
const NOW = 10;

const number = (value: number, digits = 0) => value.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });

function said(sport: Sport, measure: Measure, value: number, short = false): [string, string] {
  if (measure === "distance" && sport === "swim") return [number(value * 1000), "m"];
  if (measure === "distance") return [number(value, short || value % 1 === 0 ? 0 : 1), "km"];
  if (measure === "time") return [`${number(Math.floor(value))}h`, short ? "" : `${Math.round((value % 1) * 60)}m`];
  return [number(value), ""];
}

/** This year's total, and how it stands against the same days last year (none without a last year). */
export function reading(sport: Sport, measure: Measure) {
  const { months, last } = data.totals[sport][measure];
  const total = months.reduce((a, b) => a + b, 0);
  const [value, unit] = said(sport, measure, total);
  const change = last === 0 ? null : `${total >= last ? "↗" : "↘"} ${said(sport, measure, Math.abs(total - last), true).join(" ").trim()}`;
  return { value, unit, change, title: `${SPORTS[sport].name} · ${NAMES[measure]}`, tint: SPORTS[sport].tint };
}

/** What stands in the widget's 300 × 120 chart. */
export function drawing(sport: Sport, measure: Measure, look: Look): string {
  if (look === "number") return "";
  const { months } = data.totals[sport][measure];
  const { tint } = SPORTS[sport];
  const letters = [..."JFMAMJJASOND"]
    .map((letter, i) => `<text x="${12.5 + i * 25}" y="118" text-anchor="middle" font-size="11" fill="#fff" fill-opacity="${i === NOW ? 1 : 0.45}" font-weight="${i === NOW ? 600 : 400}">${letter}</text>`)
    .join("");
  if (look === "bars") {
    const top = Math.max(...months);
    const bars = months.map((value, i) => {
      const height = i > NOW ? 2 : Math.max(3, (value / top) * 98);
      return `<rect x="${2 + i * 25}" y="${100 - height}" width="21" height="${height}" rx="4" fill="${i > NOW ? "#fff" : tint}" fill-opacity="${i > NOW ? 0.12 : i === NOW ? 1 : 0.5}"/>`;
    });
    return bars.join("") + letters;
  }
  let sum = 0;
  const total = months.reduce((a, b) => a + b, 0);
  const points = months.slice(0, NOW + 1).map((value, i) => [12.5 + i * 25, 98 - ((sum += value) / total) * 92]);
  const last = points[points.length - 1];
  return `<polyline points="${points.map((p) => p.join(",")).join(" ")}" fill="none" stroke="${tint}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${last[0]}" cy="${last[1]}" r="5" fill="${tint}"/>${letters}`;
}
