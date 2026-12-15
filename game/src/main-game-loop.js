// THE NOON GLASSHOUSE — entry loop. Twin sunlit panels, priced
// accusations against Marigold's claim clock, 28-house campaign.
import { newGame, startHouse, tick } from "./campaign-state.js";
import { drawPlay, drawAtlas, drawFinale } from "./render-hud.js";
import { attachInput } from "./input-keyboard-mouse.js";
import { applyShot } from "./shot-seeded-states.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const params = new URLSearchParams(location.search);
const seed = Number(params.get("seed") || new Date().toDateString().length * 131 + 7);
const g = newGame(seed);
startHouse(g, 0);
const shot = params.get("shot");
if (shot) applyShot(g, shot);

function draw() {
  if (g.screen === "atlas") drawAtlas(ctx, g);
  else if (g.screen === "finale") drawFinale(ctx, g);
  else drawPlay(ctx, g);
}
attachInput(canvas, g, draw);
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (!shot && !g.paused) { tick(g, dt); draw(); }
  requestAnimationFrame(frame);
}
draw();
requestAnimationFrame(frame);
