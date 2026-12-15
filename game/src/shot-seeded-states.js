// Seeded screenshot states (?shot=cover|atlas|late|finale&seed=1):
// live mid-hunt frames at 30-50% progress, never a cold menu.
import { startHouse } from "./campaign-state.js";

export function applyShot(g, shot) {
  if (shot === "cover") {
    startHouse(g, 4); // Rose Arcade
    g.coins = 1840; g.streak = 4; g.stakeIdx = 2;
    g.swaps.slice(0, 4).forEach(s => g.found.add(s.id));
    g.claimedByRival.add(g.swaps[4].id);
    g.you = 4; g.rival = 1; g.timeLeft = 96; g.rivalClock = 9;
    g.toast = "+480 +REFUND · BIRD FACING"; g.toastT = 99;
  } else if (shot === "atlas") {
    startHouse(g, 11);
    for (let i = 0; i < 12; i++) g.cleared.add(i);
    g.coins = 3260; g.screen = "atlas";
    g.message = "HOUSE YOURS 9–5 · +660 COINS";
  } else if (shot === "late") {
    startHouse(g, 26); // Sunflower Court, late campaign
    g.coins = 4120; g.streak = 7; g.stakeIdx = 2;
    g.swaps.slice(0, 8).forEach(s => g.found.add(s.id));
    g.swaps.slice(8, 11).forEach(s => g.claimedByRival.add(s.id));
    g.you = 8; g.rival = 3; g.timeLeft = 41; g.rivalClock = 6;
    g.toast = "+495 +REFUND · RIBBON KNOT"; g.toastT = 99;
  } else if (shot === "finale") {
    startHouse(g, 28);
    g.coins = 5180; g.screen = "finale"; g.finalePick = 0;
  }
  return g;
}
