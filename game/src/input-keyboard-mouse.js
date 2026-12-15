// Mouse + keyboard: click either panel to accuse at the chosen stake,
// 1/2/3 stake, H lens, T quadrant, B shade cloth, F freeze bid,
// M atlas, Enter next house, P pause.
import { PANEL_X, PANEL_Y } from "./render-hud.js";
import { PANEL } from "./glasshouse-scene.js";
import { accuse, useTool, startHouse } from "./campaign-state.js";
import { HOUSES } from "./config-houses.js";

export function attachInput(canvas, g, redraw) {
  canvas.addEventListener("pointerdown", ev => {
    const r = canvas.getBoundingClientRect();
    const x = (ev.clientX - r.left) * (canvas.width / r.width);
    const y = (ev.clientY - r.top) * (canvas.height / r.height);
    if (g.screen === "play") {
      for (const px of PANEL_X) {
        if (x >= px && x <= px + PANEL.w && y >= PANEL_Y && y <= PANEL_Y + PANEL.h) {
          accuse(g, x - px, y - PANEL_Y); redraw(); return;
        }
      }
      // stake pills
      for (let i = 0; i < 3; i++) {
        const sx = 16 + i * 128;
        if (x >= sx && x <= sx + 118 && y >= 566 && y <= 606) { g.stakeIdx = i; redraw(); return; }
      }
    } else if (g.screen === "atlas") {
      startHouse(g, Math.min(g.house + 1, HOUSES.length)); redraw();
    } else if (g.screen === "finale") {
      for (let i = 0; i < 3; i++) {
        const cx = 36 + i * 328;
        if (x >= cx && x <= cx + 308 && y >= 120 && y <= 500) { g.finalePick = i; redraw(); return; }
      }
    }
  });
  window.addEventListener("keydown", ev => {
    const k = ev.key.toLowerCase();
    if (k === "1" || k === "2" || k === "3") g.stakeIdx = Number(k) - 1;
    else if (k === "h") useTool(g, "lens");
    else if (k === "t") useTool(g, "quadrant");
    else if (k === "b") useTool(g, "shade");
    else if (k === "f") useTool(g, "freeze");
    else if (k === "m") g.screen = g.screen === "atlas" ? "play" : "atlas";
    else if (k === "enter" && g.screen === "atlas") startHouse(g, Math.min(g.house + 1, HOUSES.length));
    else if (k === "p") g.paused = !g.paused;
    redraw();
  });
}
