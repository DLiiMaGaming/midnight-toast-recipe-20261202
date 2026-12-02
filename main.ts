// Midnight Hot-Honey Butter Toast — make.fun entry.
// Writes one toast recipe (1 slice of bread + 4 pantry ingredients)
// to /output/entry.txt. Deterministic, no network, no input.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Midnight Hot-Honey Butter Toast

You need: 1 thick slice of white bread, 1 tbsp salted butter, 1 tsp honey, a pinch of chilli flakes, a pinch of flaky sea salt.

Toast the bread until deep golden, crisp at the edges, soft inside. While it is still hot, spread the butter so it melts into the crumb. Drizzle the honey in slow ribbons — it pools glossy and golden. Scatter the chilli flakes and the sea salt on top.

Bite in at once: shattering crisp outside, buttery and sweet, a salty crunch, then a warm chilli glow blooming at the back of your throat. Three minutes, one slice, midnight comfort.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${[...RECIPE].length} characters)`);
