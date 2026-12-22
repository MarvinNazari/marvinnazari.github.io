/** What a touchable screen is made of. Places are in the app's own points, 440 × 956. */
export type Part = [src: string, x: number, y: number, width: number, height: number];
export type Tap = [x: number, y: number, width: number, height: number, to: string, label: string, on?: boolean];
export type State = {
  img: string;
  /** What the screen shows, for someone who can't see it. */
  text?: string;
  /** The app's buttons on this screen, and the screen each one opens. */
  tap?: Tap[];
  /** A chart that reads under a finger: what the app drew at each place along it. */
  scrub?: { area: [number, number, number, number]; label: string; frames: { parts: Part[]; text: string }[] };
  /** What the app changed by itself, second by second. */
  play?: Part[][];
  /** A movement the app made, and the screen it ended on: pictures `every` milliseconds. */
  film?: { frames: Part[][]; every: number; to: string };
};
export type Screens = { start: string; hint?: string[]; states: Record<string, State> };
