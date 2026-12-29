import { mkdirSync, writeFileSync } from "node:fs";

const dossier = `# Lantern Ice — entry dossier

## How to play
Open game/index.html in a desktop browser; it works offline with no build step. Move the mouse to aim, hold the mouse to charge power, release to throw, and hold Space while your stone slides to sweep (less friction, more curl). You play amber against a teal rival AI over four ends, eight stones per end. After each end, the side with the stone closest to the button scores one point for each of its stones closer than the rival's best. The HUD shows the end, match score, stone count and whose throw it is; New match restarts.

## Design notes
A single self-contained HTML file with inline CSS and JavaScript: no images, fonts, libraries or network requests. The sheet is drawn on canvas with the house rings, hog line and ice lanes; stones have spin, curl, friction and elastic collisions, so takeouts and guards emerge from the physics rather than scripts. The rival aims at your best stone when one is in the house and otherwise draws to the button, with small aim and weight errors so ends stay contestable. Sweeping trades friction for extra curl, rewarding timing over raw power. The lantern-amber versus teal palette keeps both sides readable at a glance.

## Verification
Open game/index.html, throw a stone with a half-power charge and confirm it slides, curls and stops; sweep with Space and confirm it travels farther; play one full end and confirm the score updates and the next end starts. This entry still needs the kit vendor file and screenshots added before submission.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", dossier);
