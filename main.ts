import { mkdirSync, writeFileSync } from "node:fs";

// The Midnight Toast Recipe Contest — v3 (fresh iteration, written in this session)
// One slice, four pantry staples, one pan, three minutes. The twist is technique:
// the butter is browned in the pan first, so plain cinnamon toast turns nutty,
// toffee-scented, and crackly — a bakery smell from pantry ingredients alone.
const RECIPE = `Midnight Brown-Butter Cinnamon Crunch Toast
1 thick slice white bread · 1 tbsp butter · 1 tbsp sugar · ½ tsp cinnamon · pinch of salt
Melt the butter in a pan over medium heat, swirling, until it foams, turns amber and smells like toasted hazelnuts — about a minute. Lay the bread in and toast each side in the nutty butter until deep gold, crisp at the edges and custardy in the middle, about a minute a side. Mix the sugar, cinnamon and salt; shower it over the hot toast. Wait 30 seconds while the sugar melts into a crackly, glassy glaze. Eat it warm, standing at the sink. Midnight, sorted.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
