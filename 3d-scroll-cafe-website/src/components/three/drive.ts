/** three-free shared state so pages can import it without pulling three.js into the main bundle */
export const LAYERS = [
  "Toasted brioche",
  "Fresh lettuce",
  "Vine tomato",
  "House sauce",
  "Aged cheddar",
  "Grilled beef patty",
  "Second cheddar",
  "Brioche base",
] as const;

export type BurgerDrive = { push: number; explode: number; assemble: number; spin: number };
export const newDrive = (): BurgerDrive => ({ push: 0, explode: 0, assemble: 0, spin: 0 });

export const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
