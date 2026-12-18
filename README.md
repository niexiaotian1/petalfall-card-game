# Petalfall — Duel of the Nine Orchards

An original, complete card game that plays **offline in a desktop browser** from static
files — no network requests, no build step, no dependencies. Built for the make.fun
bounty **"Make the best card game"** (`best-card-game-20261218-0000`).

![Petalfall battle](screenshots/2-battle.jpg)

## How to play

Open `game/index.html` in Chrome (double-click it, or serve the folder statically).
Everything — art, sound, logic — is in that one file.

You are the Gardener. Three rival keepers guard the orchards; beat all three in a
campaign to win. Your life total carries between battles, so every point matters.

- **Plant** — click a card in your hand (or press `1`–`7`), then click a glowing
  garden lane. Cards cost ☀️ sunlight; sunlight refills and grows by 1 each round.
- **Battle** — there are three lanes. When you end your turn, each of your creatures
  strikes the creature opposite it (which strikes back if it survives), or the
  keeper behind it if that lane is empty. Then the keeper plants and attacks.
- **Seasons** — the season turns every round (Spring 🌸 → Summer ☀️ → Autumn 🍂 →
  Winter ❄️). Creatures of the season's suit strike for **+1 attack**, so *when* you
  plant a card matters as much as *where*.
- **Keywords** — **Swift** strikes the turn it's planted · **Grow** gains +1 attack
  each of your turns · **Ward** blocks the first damage · **Thorns** reflects 1 ·
  **Splash** also hits neighbouring lanes · **Root** makes a creature skip its next
  strike. Many cards also heal, draw, or deal direct damage when planted.
- **Draft** — after each victory you heal a little and draft 1 of 3 rewards: a new
  card for your deck, or a permanent relic (extra sunlight, thorn crown, harvest
  healing…). The keepers get stronger and smarter: Bramble the Fox plays loosely,
  Madame Frostine blocks lethal lanes, and the Pollen King plays near-optimally.

Keyboard: `1`–`7` select · `←`/`→` lane · `Enter` plant · `Space` end turn · `H` help.

## What's inside

- **30 original cards** across four suits (Bloom, Sun, Root, Frost), each with its own
  name, art, cost, attack/health and rules text — all readable on the card face.
- **A 3-keeper campaign** with deck-building drafts, 6 relics, persistent life total,
  and a greedy lane-aware AI that blocks, races, and punishes open lanes.
- **Complete game flow**: animated title screen, in-game tutorial hints, help overlay,
  battle log, damage floaters, attack lunges, generated WebAudio sound effects
  (mutable), draft screen, and victory/defeat screens with run statistics.
- **Zero assets**: every visual is CSS/emoji, every sound is synthesized. The whole
  game is one HTML file (~55 KB) and runs from `file://`.

## Repository layout

```
main.ts            Node 22 entrypoint: copies game/ + screenshots/ to the output
                   folder and writes dossier.json for the judge
game/index.html    The complete game (HTML/CSS/JS, offline, no network)
screenshots/       4 real renders: title, battle, victory, defeat
LICENSE            MIT
```

Run the entrypoint with Node 22.18+:

```sh
node main.ts            # writes ./out (or $MAKEFUN_OUTPUT_DIR)
```

## Design notes

The core tension is **lane placement × season timing**: a Bloom creature planted in
Spring hits harder, but waiting a round may leave a lane open to face damage. One
creature per lane keeps the board readable in a screenshot while still forcing real
decisions — block the big attacker, race the empty lane, or hold a Swift card for
lethal. The campaign draft turns a single duel into a small roguelite run, so two
playthroughs rarely build the same deck.
