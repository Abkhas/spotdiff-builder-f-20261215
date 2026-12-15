// Bright HUD: giant counters, priced stake headline, Marigold race bar,
// priced tool chips and the honest scale footer — all legible at shrink.
// Screens: play (twin panels), atlas (28 big house cards), finale.
import { HOUSES, LINES, STAKES, TOOLS, TOTAL_SWAPS, TOTAL_LOOKALIKES, FINALE_SUSPECTS } from "./config-houses.js";
import { SWAP_CLASSES } from "./swap-classes.js";
import { drawPanel, PANEL, ANCHORS } from "./glasshouse-scene.js";
import { remaining } from "./campaign-state.js";

export const W = 1024, H = 640;
export const PANEL_X = [16, 524], PANEL_Y = 148;
const INK = "#173d2a", CREAM = "#fff7e0", RED = "#c0392b", GREEN = "#1f7a45";

function rr(c, x, y, w, h, r) {
  c.beginPath(); c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function text(c, s, x, y, size, col = INK, align = "left", weight = "bold") {
  c.fillStyle = col; c.font = `${weight} ${size}px Georgia, serif`;
  c.textAlign = align; c.textBaseline = "middle"; c.fillText(s, x, y);
}
function pill(c, x, y, w, h, fill, label, size, col = "#fffdf4") {
  c.fillStyle = fill; rr(c, x, y, w, h, h / 2); c.fill();
  c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
  text(c, label, x + w / 2, y + h / 2 + 1, size, col, "center");
}
function bg(c) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#fff3cf"); g.addColorStop(1, "#ffe3a3");
  c.fillStyle = g; c.fillRect(0, 0, W, H);
}

export function drawPlay(c, g) {
  bg(c);
  const houseName = g.house >= HOUSES.length ? "THE NOON FINALE" : HOUSES[g.house].toUpperCase();
  text(c, "THE NOON GLASSHOUSE", 16, 26, 34, GREEN);
  text(c, `HOUSE ${Math.min(g.house + 1, 28)}/28 · ${houseName}`, 16, 58, 19, INK);
  // Priced decision headline: number + loss, top right, huge.
  pill(c, 470, 8, 538, 44, RED, "STAKE 3× → +480 +REFUND · MISS BURNS 3", 24);
  text(c, "…and Marigold claims one free. Blind pressing loses coins.", 739, 68, 17, RED, "center");
  // Race bar + giant counters
  const total = g.swaps.length, left = remaining(g);
  pill(c, 16, 82, 332, 52, GREEN, `YOU ${g.you} — MARIGOLD ${g.rival}`, 25);
  pill(c, 358, 82, 148, 52, "#f5a623", `${left} LEFT`, 30, INK);
  const mm = Math.floor(g.timeLeft / 60), ss = String(Math.floor(g.timeLeft % 60)).padStart(2, "0");
  pill(c, 516, 82, 182, 52, "#118ab2", `NOON ${mm}:${ss}`, 26);
  pill(c, 708, 82, 300, 52, g.rivalFrozen > 0 ? "#118ab2" : RED,
    g.rivalFrozen > 0 ? `MARIGOLD FROZEN ${Math.ceil(g.rivalFrozen)}s` : `MARIGOLD CLAIMS IN ${Math.ceil(g.rivalClock)}s`, 20);
  // Twin panels
  drawPanel(c, PANEL_X[0], PANEL_Y, g, 0);
  drawPanel(c, PANEL_X[1], PANEL_Y, g, 1);
  text(c, "ORIGINAL", PANEL_X[0] + PANEL.w / 2, PANEL_Y + PANEL.h + 16, 17, INK, "center");
  text(c, "MARIGOLD'S COPY — 14 DETAILS SWAPPED", PANEL_X[1] + PANEL.w / 2, PANEL_Y + PANEL.h + 16, 17, RED, "center");
  // Find rings on both panels; rival claims in red.
  for (const s of g.swaps) {
    const mine = g.found.has(s.id), hers = g.claimedByRival.has(s.id);
    if (!mine && !hers) continue;
    const [ax, ay] = ANCHORS[s.id];
    for (const px of PANEL_X) {
      c.beginPath(); c.arc(px + ax, PANEL_Y + ay, 26, 0, Math.PI * 2);
      c.lineWidth = 5; c.strokeStyle = mine ? GREEN : RED; c.stroke();
      c.beginPath(); c.arc(px + ax, PANEL_Y + ay, 26, 0, Math.PI * 2);
      c.lineWidth = 2; c.strokeStyle = "#fffdf4"; c.stroke();
    }
  }
  if (g.hintRing) for (const px of PANEL_X) {
    c.beginPath(); c.arc(px + g.hintRing.x, PANEL_Y + g.hintRing.y, 52, 0, Math.PI * 2);
    c.setLineDash([10, 8]); c.lineWidth = 4; c.strokeStyle = "#9b5de5"; c.stroke(); c.setLineDash([]);
  }
  if (g.toastT > 0 && g.toast) pill(c, 302, 468, 420, 36, INK, g.toast, 19, "#ffd93b");
  // Bottom: stake selector + priced tools + scale footer
  STAKES.forEach((s, i) => {
    const x = 16 + i * 128, active = g.stakeIdx === i;
    pill(c, x, 566, 118, 40, active ? RED : "#fffdf4",
      `${s.mult}× +${s.pay}${s.refund ? "+R" : ""}`, 20, active ? "#fffdf4" : INK);
  });
  TOOLS.forEach((t, i) => {
    const x = 416 + i * 148;
    pill(c, x, 566, 140, 40, "#fffdf4", `${t.name} −${t.price}`, 16, INK);
    text(c, `${t.key} · ×${g.charges[t.id]}`, x + 71, 622, 14, INK, "center");
  });
  text(c, `coins ${g.coins} · streak ${g.streak}`, 16, 622, 16, INK);
  text(c, `28 HOUSES · ${TOTAL_SWAPS} SWAPS · ${TOTAL_LOOKALIKES} LOOKALIKES · ${SWAP_CLASSES.length} CLASSES · NAME THE SWAPPER FINALE`,
    512, 544, 18, GREEN, "center");
}

export function drawAtlas(c, g) {
  bg(c);
  text(c, "THE GLASSHOUSE ATLAS — 28 HOUSES, 4 WINGS", 512, 34, 34, GREEN, "center");
  text(c, "14 swapped details a house · 8 lookalikes · beat Marigold house by house to the noon finale",
    512, 68, 19, INK, "center");
  if (g.message) pill(c, 212, 84, 600, 38, GREEN, g.message, 20);
  const cols = 7, cw = 136, ch = 104, x0 = 30, y0 = 134;
  HOUSES.forEach((name, i) => {
    const x = x0 + (i % cols) * (cw + 6), y = y0 + Math.floor(i / cols) * (ch + 8);
    const done = g.cleared.has(i), next = i === g.house + 1 || (i === 0 && !done);
    c.fillStyle = done ? "#b8e6c3" : next ? "#ffd93b" : "#fffdf4";
    rr(c, x, y, cw, ch, 12); c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    text(c, `${i + 1}`, x + 16, y + 20, 22, RED);
    text(c, LINES[Math.floor(i / 7)].toUpperCase(), x + cw - 8, y + 20, 12, INK, "right");
    // wrap house name in two lines, big
    const words = name.split(" ");
    const mid = Math.ceil(words.length / 2);
    text(c, words.slice(0, mid).join(" "), x + cw / 2, y + 48, 17, INK, "center");
    text(c, words.slice(mid).join(" ") || " ", x + cw / 2, y + 70, 17, INK, "center");
    text(c, done ? "✓ YOURS" : next ? "▶ NEXT · 14 SWAPS" : "14 SWAPS · 8 DECOY",
      x + cw / 2, y + 90, 11, done ? GREEN : RED, "center");
  });
  text(c, `408 SWAPS IN THE SEASON · 224 LOOKALIKES · 18 CLASSES · 8 CHARMS · 6 MODIFIERS · coins ${g.coins}`,
    512, 612, 19, GREEN, "center");
}

export function drawFinale(c, g) {
  bg(c);
  text(c, "THE NOON FINALE — NAME THE SWAPPER", 512, 40, 38, GREEN, "center");
  text(c, "16 swaps in the Prize Glasshouse. Accuse at a price: right +2,400 · wrong −900 and she walks.",
    512, 78, 20, RED, "center");
  FINALE_SUSPECTS.forEach((s, i) => {
    const x = 36 + i * 328, y = 120, w = 308, h = 380;
    const picked = g.finalePick === i;
    c.fillStyle = picked ? "#ffd93b" : "#fffdf4";
    rr(c, x, y, w, h, 16); c.fill(); c.lineWidth = picked ? 6 : 3; c.strokeStyle = INK; c.stroke();
    // portrait: bright bust with hat / cap / spectacles
    const cx = x + w / 2;
    c.beginPath(); c.arc(cx, y + 118, 58, 0, Math.PI * 2);
    c.fillStyle = ["#f2c29b", "#c98a5e", "#f7d7b5"][i]; c.fill(); c.stroke();
    if (i === 0) { // Marigold's wide hat + ribbon
      c.beginPath(); c.ellipse(cx, y + 72, 86, 20, 0, 0, Math.PI * 2);
      c.fillStyle = "#ef476f"; c.fill(); c.stroke();
      c.beginPath(); c.arc(cx, y + 66, 40, Math.PI, 0); c.fillStyle = "#ffd93b"; c.fill(); c.stroke();
    } else if (i === 1) {
      c.beginPath(); c.arc(cx, y + 82, 58, Math.PI, 0); c.fillStyle = "#2e9e57"; c.fill(); c.stroke();
    } else {
      c.lineWidth = 4; c.strokeStyle = INK;
      c.beginPath(); c.arc(cx - 24, y + 118, 20, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.arc(cx + 24, y + 118, 20, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.arc(cx, y + 64, 34, Math.PI, 0); c.fillStyle = "#e8e8e8"; c.fill(); c.stroke();
    }
    c.fillStyle = INK;
    c.beginPath(); c.arc(cx - 20, y + 116, 4, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(cx + 20, y + 116, 4, 0, Math.PI * 2); c.fill();
    c.lineWidth = 4; c.strokeStyle = INK;
    c.beginPath(); c.arc(cx, y + 134, 20, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
    c.beginPath(); c.moveTo(cx - 52, y + 196); c.quadraticCurveTo(cx, y + 158, cx + 52, y + 196);
    c.lineTo(cx + 52, y + 200); c.lineTo(cx - 52, y + 200); c.closePath();
    c.fillStyle = ["#118ab2", "#f5a623", "#9b5de5"][i]; c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    text(c, s.name, cx, y + 222, 26, INK, "center");
    text(c, s.role, cx, y + 250, 18, GREEN, "center");
    // clue, wrapped manually at ~30 chars
    const words = s.clue.split(" "); let line = "", ly = y + 284;
    for (const wd of words) {
      if ((line + " " + wd).length > 30) { text(c, line, cx, ly, 17, INK, "center", "normal"); ly += 24; line = wd; }
      else line = line ? line + " " + wd : wd;
    }
    text(c, line, cx, ly, 17, INK, "center", "normal");
    pill(c, x + 54, y + 318, 200, 44, picked ? RED : GREEN, `ACCUSE −${s.price}`, 22);
  });
  text(c, `coins ${g.coins} · class collection ${SWAP_CLASSES.length}/18 · the swapped signs, tags and ribbons are the evidence`,
    512, 548, 19, GREEN, "center");
  text(c, "28 HOUSES · 408 SWAPS · 224 LOOKALIKES · ONE SWAPPER", 512, 586, 24, RED, "center");
}
