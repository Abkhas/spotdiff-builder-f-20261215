// Campaign state: priced accusations, the Marigold race, tools, atlas
// progression, charms, modifiers and the noon finale accusation.
// Blind pressing is negative-EV: a wrong click burns the whole stake,
// resets the streak and hands Marigold a free claim.
import { HOUSES, STAKES, TOOLS, FINALE_SWAPS } from "./config-houses.js";
import { swapsForHouse, LOOKALIKES } from "./swap-classes.js";
import { ANCHORS } from "./glasshouse-scene.js";
import { sfx } from "./audio-synth.js";

export function newGame(seed = 1) {
  return {
    seed, screen: "play", house: 0, coins: 1240, stakeIdx: 2, streak: 0,
    swaps: [], found: new Set(), claimedByRival: new Set(), lookalikes: LOOKALIKES,
    timeLeft: 150, rivalClock: 25, rivalFrozen: 0, you: 0, rival: 0,
    toast: "", toastT: 0, hintRing: null, quadrant: "", shadeUsed: false,
    charges: { lens: 3, quadrant: 2, shade: 1, freeze: 1 },
    cleared: new Set(), finalePick: -1, message: ""
  };
}
export function startHouse(g, house) {
  g.house = house; g.screen = "play";
  g.swaps = swapsForHouse(g.seed, house, house >= HOUSES.length);
  g.found = new Set(); g.claimedByRival = new Set();
  g.you = 0; g.rival = 0; g.timeLeft = house >= HOUSES.length ? 180 : 150;
  g.rivalClock = 25; g.rivalFrozen = 0; g.shadeUsed = false;
  g.hintRing = null; g.quadrant = ""; g.toast = ""; g.message = "";
}
export function remaining(g) {
  return g.swaps.filter(s => !g.found.has(s.id) && !g.claimedByRival.has(s.id)).length;
}
export function accuse(g, panelX, panelY) {
  // panelX/panelY are panel-local coordinates of the click.
  const stake = STAKES[g.stakeIdx];
  let best = null, bestD = 46;
  for (const s of g.swaps) {
    if (g.found.has(s.id) || g.claimedByRival.has(s.id)) continue;
    const [ax, ay] = ANCHORS[s.id];
    const d = Math.hypot(ax - panelX, ay - panelY);
    if (d < bestD) { bestD = d; best = s; }
  }
  if (best) {
    g.found.add(best.id); g.you++; g.streak++;
    const pay = stake.pay + Math.min(120, g.streak * 15);
    g.coins += pay + (stake.refund ? stake.mult * 40 : 0);
    g.toast = `+${pay}${stake.refund ? " +REFUND" : ""} · ${best.className.toUpperCase()}`;
    g.toastT = 2.4; sfx.find(g.streak);
    if (remaining(g) === 0) finishHouse(g);
    return true;
  }
  // Miss: burn the stake, lose the streak, Marigold claims for free.
  g.coins -= stake.mult * 40; g.streak = 0;
  g.toast = `MISS — BURNED ${stake.mult}x STAKE, MARIGOLD CLAIMS FREE`;
  g.toastT = 2.4; sfx.burn(); rivalClaim(g);
  return false;
}
export function rivalClaim(g) {
  const open = g.swaps.filter(s => !g.found.has(s.id) && !g.claimedByRival.has(s.id));
  if (!open.length) return;
  const s = open[0]; // Marigold takes the most obvious first
  g.claimedByRival.add(s.id); g.rival++; sfx.claim();
  if (remaining(g) === 0) finishHouse(g);
}
export function finishHouse(g) {
  const won = g.you > g.rival;
  g.cleared.add(g.house);
  g.message = won
    ? `HOUSE YOURS ${g.you}–${g.rival} · +${300 + g.you * 40} COINS`
    : `MARIGOLD TAKES IT ${g.rival}–${g.you} · SHE KEEPS THE PRIZE BLOOM`;
  if (won) { g.coins += 300 + g.you * 40; sfx.win(); }
  g.screen = g.house >= HOUSES.length ? "finale" : "atlas";
}
export function useTool(g, id) {
  const tool = TOOLS.find(t => t.id === id);
  if (!tool || g.charges[id] <= 0 || g.coins < tool.price) return false;
  if (id === "shade" && g.shadeUsed) return false;
  g.coins -= tool.price; g.charges[id]--;
  const open = g.swaps.filter(s => !g.found.has(s.id) && !g.claimedByRival.has(s.id));
  if (id === "lens" && open.length) {
    const [ax, ay] = ANCHORS[open[open.length - 1].id];
    g.hintRing = { x: ax, y: ay, t: 4 };
  } else if (id === "quadrant" && open.length) {
    const [ax, ay] = ANCHORS[open[open.length - 1].id];
    g.quadrant = `${ay < 180 ? "TOP" : "BOTTOM"}-${ax < 242 ? "LEFT" : "RIGHT"} QUADRANT`;
    g.toast = g.quadrant; g.toastT = 3;
  } else if (id === "shade") { g.timeLeft += 20; g.shadeUsed = true; g.toast = "+20s OF NOON"; g.toastT = 2.4; }
  else if (id === "freeze") { g.rivalFrozen = 30; g.toast = "MARIGOLD FROZEN 30s"; g.toastT = 2.4; }
  sfx.bell(); return true;
}
export function tick(g, dt) {
  if (g.screen !== "play") return;
  g.timeLeft = Math.max(0, g.timeLeft - dt);
  if (g.toastT > 0) g.toastT -= dt;
  if (g.hintRing) { g.hintRing.t -= dt; if (g.hintRing.t <= 0) g.hintRing = null; }
  if (g.rivalFrozen > 0) g.rivalFrozen -= dt;
  else {
    g.rivalClock -= dt;
    if (g.rivalClock <= 0) { g.rivalClock = 25; rivalClaim(g); }
  }
  if (g.timeLeft <= 0 && remaining(g) > 0) finishHouse(g);
}
export { FINALE_SWAPS };
