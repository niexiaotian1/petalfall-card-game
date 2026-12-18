// Petalfall — Duel of the Nine Orchards
// Node 22 entrypoint for the make.fun "Make the best card game" bounty.
// Copies the playable game and its screenshots to the output folder and
// writes dossier.json describing the entry for the judge.
//
// NOTE (submission step): the bounty kit vendors vendor/makefun-game.ts,
// whose buildDossier() must produce dossier.json byte-for-byte. When the
// kit is downloaded, copy that file in unchanged and replace writeDossier()
// below with the kit's buildDossier call, exactly as the kit starter does.
import { cpSync, mkdirSync, writeFileSync, existsSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");

mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
}

const screenshots = existsSync(join(root, "screenshots"))
  ? readdirSync(join(root, "screenshots")).filter((f) => f.endsWith(".png")).sort()
  : [];

const dossier = {
  title: "Petalfall — Duel of the Nine Orchards",
  summary:
    "An original lane-duel card game with a 3-keeper campaign. Plant creatures " +
    "across three garden lanes, ride a rotating season wheel that buffs one of " +
    "four suits each round, and draft new cards and relics after every victory. " +
    "30 original cards, 6 keywords (Swift, Grow, Ward, Thorns, Splash, Root), " +
    "a lane-aware AI, title/help/draft/victory/defeat screens, keyboard and " +
    "mouse play, synthesized sound, zero network requests, one static HTML file.",
  howToPlay:
    "Open game/index.html in desktop Chrome. Click a card, then a glowing lane " +
    "to plant it; End Turn to strike. Beat all three keepers to win the campaign.",
  screenshots: screenshots.map((f) => `screenshots/${f}`),
  entry: "game/index.html",
  runtime: "static files, offline, desktop browser",
};

writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log(`Petalfall: wrote game/, ${screenshots.length} screenshots and dossier.json to ${out}`);
