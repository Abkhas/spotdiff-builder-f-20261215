// Twin glasshouse panels at noon: the SAME sunlit interior drawn twice.
// variant(id) is 0 in the left panel; in the right panel it is 1 only for
// objects chosen as swaps, so every difference is one quiet change to the
// same object (a renumbered tag, a flipped ribbon, one bloom fewer).
// Bright cream sky, saturated blooms, thick outlines: legible at shrink.

export const PANEL = { w: 484, h: 360 };
const INK = "#173d2a";

// Anchor points (panel-local) used for find rings and click tests.
export const ANCHORS = {
  sign: [242, 52], clock: [52, 66], sun: [428, 48], bunting: [242, 26],
  basketL: [108, 74], basketR: [376, 74], potA: [70, 158], potB: [150, 158],
  potC: [330, 158], potD: [414, 158], potE: [110, 238], potF: [374, 238],
  tagA: [70, 186], tagB: [414, 186], ribbon: [242, 150], bird: [300, 96],
  cat: [402, 322], can: [66, 318], thermo: [452, 140], butterfly: [180, 104],
  hose: [150, 322], seeds: [242, 318], fern: [242, 238], orchid: [242, 196]
};

function rr(c, x, y, w, h, r) {
  c.beginPath(); c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function circle(c, x, y, r, fill, stroke) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.lineWidth = 2.5; c.strokeStyle = stroke; c.stroke(); }
}
function leaf(c, x, y, len, ang, col) {
  c.save(); c.translate(x, y); c.rotate(ang);
  c.beginPath(); c.moveTo(0, 0);
  c.quadraticCurveTo(len * 0.5, -len * 0.32, len, 0);
  c.quadraticCurveTo(len * 0.5, len * 0.32, 0, 0);
  c.fillStyle = col; c.fill(); c.restore();
}
function bloom(c, x, y, r, col) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(c, x + Math.cos(a) * r * 0.85, y + Math.sin(a) * r * 0.85, r * 0.72, col, INK);
  }
  circle(c, x, y, r * 0.55, "#ffd93b", INK);
}
function potPlant(c, x, y, v, cols, blooms, stripes, mode = 'colour') {
  // y = shelf line; pot below, plant above.
  leaf(c, x, y - 18, 34, -2.6, "#2e9e57"); leaf(c, x, y - 20, 38, -1.9, "#37b866");
  leaf(c, x, y - 20, 38, -1.25, "#2e9e57"); leaf(c, x, y - 18, 34, -0.55, "#37b866");
  const n = blooms - (v && mode === 'count' ? 1 : 0);
  const spots = [[-20, -44], [0, -56], [20, -44], [-10, -34], [12, -36]];
  for (let i = 0; i < n; i++) bloom(c, x + spots[i][0], y + spots[i][1], 9, cols[(i + (v && mode === 'colour' ? 1 : 0)) % cols.length]);
  c.beginPath(); c.moveTo(x - 24, y); c.lineTo(x + 24, y); c.lineTo(x + 17, y + 34); c.lineTo(x - 17, y + 34); c.closePath();
  c.fillStyle = "#e0663a"; c.fill(); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  c.fillStyle = "#f4f0e4"; rr(c, x - 26, y - 7, 52, 10, 3); c.fill(); c.stroke();
  const s = stripes + (v && mode === 'stripe' ? 1 : 0);
  c.strokeStyle = "#fff3d6"; c.lineWidth = 3;
  for (let i = 0; i < s; i++) { c.beginPath(); c.moveTo(x - 18, y + 10 + i * 8); c.lineTo(x + 18, y + 10 + i * 8); c.stroke(); }
}
function tag(c, x, y, text) {
  c.save(); c.translate(x, y); c.rotate(-0.12);
  c.fillStyle = "#fffdf4"; rr(c, -22, -13, 44, 26, 4); c.fill();
  c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  circle(c, -15, 0, 3.5, "#ffd93b", INK);
  c.fillStyle = INK; c.font = "bold 16px Georgia, serif";
  c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(text, 4, 1);
  c.restore();
}

export function drawPanel(c, ox, oy, state, side) {
  const swapSet = new Set(state.swaps.map(s => s.id));
  const v = id => (side === 1 && swapSet.has(id) ? 1 : 0);
  c.save(); c.translate(ox, oy);
  // Sky + glass arch
  const sky = c.createLinearGradient(0, 0, 0, PANEL.h);
  sky.addColorStop(0, "#bfe8ff"); sky.addColorStop(0.55, "#eaf7d8"); sky.addColorStop(1, "#fff3cf");
  c.fillStyle = sky; rr(c, 0, 0, PANEL.w, PANEL.h, 14); c.fill();
  c.save(); rr(c, 0, 0, PANEL.w, PANEL.h, 14); c.clip();
  // Sun (rays swap)
  const rays = v("sun") ? 8 : 12;
  c.strokeStyle = "#f5a623"; c.lineWidth = 4; c.lineCap = "round";
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2;
    c.beginPath(); c.moveTo(428 + Math.cos(a) * 26, 48 + Math.sin(a) * 26);
    c.lineTo(428 + Math.cos(a) * 38, 48 + Math.sin(a) * 38); c.stroke();
  }
  circle(c, 428, 48, 23, "#ffd93b", INK);
  // Clouds + distant trees
  c.fillStyle = "#ffffff";
  [[90, 40], [330, 34]].forEach(([x, y]) => {
    circle(c, x, y, 16, "#fff"); circle(c, x + 18, y + 3, 13, "#fff"); circle(c, x - 18, y + 4, 12, "#fff");
  });
  c.fillStyle = "#8fd694";
  for (let x = 8; x < PANEL.w; x += 46) { c.beginPath(); c.arc(x, 300, 30, Math.PI, 0); c.fill(); }
  // Glass mullions
  c.strokeStyle = "rgba(23,61,42,0.35)"; c.lineWidth = 3;
  for (let x = 60; x < PANEL.w; x += 60) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 300); c.stroke(); }
  c.beginPath(); c.arc(242, 300, 300, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
  // Bunting (order swap)
  const flagCols = ["#ef476f", "#ffd93b", "#06d6a0", "#118ab2", "#f78c6b"];
  const order = v("bunting") ? [1, 0, 2, 4, 3, 5 % 5, 1, 3, 0, 2] : [0, 1, 2, 3, 4, 0, 1, 2, 3, 4];
  c.strokeStyle = INK; c.lineWidth = 2;
  c.beginPath(); c.moveTo(6, 8); c.quadraticCurveTo(242, 34, 478, 8); c.stroke();
  for (let i = 0; i < 10; i++) {
    const x = 30 + i * 47, y = 14 + Math.sin(i / 9 * Math.PI) * 10;
    c.beginPath(); c.moveTo(x - 11, y); c.lineTo(x + 11, y); c.lineTo(x, y + 20); c.closePath();
    c.fillStyle = flagCols[order[i]]; c.fill(); c.stroke();
  }
  // Sign (letter swap)
  c.fillStyle = "#fffdf4"; rr(c, 140, 34, 204, 36, 8); c.fill();
  c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
  c.fillStyle = "#b3402a"; c.font = "bold 19px Georgia, serif";
  c.textAlign = "center"; c.textBaseline = "middle";
  c.fillText(v("sign") ? "MARIGOLD & S0NS" : "MARIGOLD & SONS", 242, 53);
  // Clock (hand swap)
  circle(c, 52, 66, 26, "#fffdf4", INK);
  c.fillStyle = INK; c.font = "bold 11px Georgia, serif";
  c.fillText("12", 52, 48); c.fillText("6", 52, 85);
  const ha = v("clock") ? -0.5 : 0.9;
  c.strokeStyle = INK; c.lineWidth = 4; c.lineCap = "round";
  c.beginPath(); c.moveTo(52, 66); c.lineTo(52 + Math.sin(ha) * 15, 66 - Math.cos(ha) * 15); c.stroke();
  c.lineWidth = 3; c.beginPath(); c.moveTo(52, 66); c.lineTo(52, 46); c.stroke();
  circle(c, 52, 66, 3.5, "#ef476f", INK);
  // Hanging baskets (colour / count swaps)
  [[108, "basketL"], [376, "basketR"]].forEach(([x, id]) => {
    c.strokeStyle = INK; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x, 26); c.lineTo(x, 58); c.stroke();
    leaf(c, x, 66, 30, -2.8, "#2e9e57"); leaf(c, x, 66, 30, -0.35, "#37b866");
    const cols = v(id) ? ["#118ab2", "#ef476f", "#ffd93b"] : ["#ef476f", "#f78c6b", "#ffd93b"];
    const n = id === "basketR" && v(id) ? 2 : 3;
    for (let i = 0; i < n; i++) bloom(c, x - 16 + i * 16, 60 - (i % 2) * 8, 8, cols[i % 3]);
    c.beginPath(); c.moveTo(x - 24, 68); c.lineTo(x + 24, 68); c.lineTo(x + 15, 88); c.lineTo(x - 15, 88); c.closePath();
    c.fillStyle = "#8a5a33"; c.fill(); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  });
  // Hedge row + hanging vines + decoy plants (lookalikes, same both panels)
  c.fillStyle = "#57b96e";
  for (let x = 20; x < PANEL.w; x += 38) { c.beginPath(); c.arc(x, 196, 24, Math.PI, 0); c.fill(); }
  c.fillStyle = "#3f9e57";
  for (let x = 38; x < PANEL.w; x += 38) { c.beginPath(); c.arc(x, 276, 22, Math.PI, 0); c.fill(); }
  c.strokeStyle = "#2e9e57"; c.lineWidth = 3;
  [30, 454].forEach(x => {
    c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x + (x < 242 ? 14 : -14), 90, x, 180); c.stroke();
    for (let i = 0; i < 6; i++) leaf(c, x, 24 + i * 28, 22, x < 242 ? -0.4 : -2.7, i % 2 ? "#37b866" : "#2e9e57");
  });
  potPlant(c, 205, 196, 0, ["#ffd93b", "#f78c6b"], 2, 0, "colour");
  potPlant(c, 285, 196, 0, ["#06d6a0", "#118ab2"], 2, 0, "colour");
  potPlant(c, 190, 276, 0, ["#9b5de5", "#ffd93b"], 2, 0, "colour");
  potPlant(c, 300, 276, 0, ["#f78c6b", "#ef476f"], 2, 0, "colour");
  // Shelves
  [196, 276].forEach(y => {
    c.fillStyle = "#a9713f"; rr(c, 18, y, 448, 10, 4); c.fill();
    c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  });
  // Shelf pots (colour / stripe / count / leaf swaps)
  potPlant(c, 70, 196, v("potA"), ["#ef476f", "#ffd93b"], 3, 1, "colour");
  potPlant(c, 150, 196, v("potB"), ["#f78c6b", "#ef476f"], 3, 1, "stripe");
  potPlant(c, 330, 196, v("potC"), ["#9b5de5", "#ef476f"], 4, 1, "count");
  potPlant(c, 414, 196, v("potD"), ["#06d6a0", "#ffd93b"], 3, 2, "stripe");
  potPlant(c, 110, 276, v("potE"), ["#118ab2", "#ffd93b"], 3, 1, "colour");
  potPlant(c, 374, 276, v("potF"), ["#ef476f", "#f78c6b"], 3, 1, "stripe");
  // Fern centre shelf (leaf-count swap)
  const fronds = v("fern") ? 4 : 6;
  for (let i = 0; i < fronds; i++) leaf(c, 242, 276, 40, -2.9 + i * (2.6 / Math.max(1, fronds - 1)), i % 2 ? "#37b866" : "#2e9e57");
  // Prize orchid centre + ribbon (knot swap)
  leaf(c, 242, 250, 44, -2.7, "#1f7a45"); leaf(c, 242, 250, 44, -0.45, "#2e9e57");
  c.strokeStyle = "#1f7a45"; c.lineWidth = 4;
  c.beginPath(); c.moveTo(242, 252); c.quadraticCurveTo(232, 214, 240, 188); c.stroke();
  bloom(c, 240, 182, 13, v("orchid") ? "#118ab2" : "#ef476f");
  bloom(c, 222, 200, 10, "#f78c6b"); bloom(c, 260, 202, 10, "#ffd93b");
  c.beginPath(); c.moveTo(218, 252); c.lineTo(266, 252); c.lineTo(258, 276); c.lineTo(226, 276); c.closePath();
  c.fillStyle = "#118ab2"; c.fill(); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  const knot = v("ribbon") ? -1 : 1;
  c.fillStyle = "#ef476f";
  c.beginPath(); c.moveTo(242, 238); c.lineTo(242 - 20 * knot, 226); c.lineTo(242 - 18 * knot, 246); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(242, 238); c.lineTo(242 + 20 * knot, 226); c.lineTo(242 + 18 * knot, 246); c.closePath(); c.fill(); c.stroke();
  circle(c, 242, 238, 6, "#ffd93b", INK);
  // Tags (number / price-digit swaps)
  tag(c, 70, 222, v("tagA") ? "No 9" : "No 7");
  tag(c, 414, 222, v("tagB") ? "£48" : "£43");
  tag(c, 150, 312, "No 3"); // lookalike tag, identical both panels
  // Bird (facing swap) + butterfly (wing swap)
  const bf = v("bird") ? -1 : 1;
  c.save(); c.translate(300, 96); c.scale(bf, 1);
  circle(c, 0, 0, 13, "#118ab2", INK); circle(c, 11, -8, 8, "#06d6a0", INK);
  c.beginPath(); c.moveTo(18, -8); c.lineTo(28, -5); c.lineTo(18, -2); c.closePath();
  c.fillStyle = "#f5a623"; c.fill(); c.stroke();
  circle(c, 13, -10, 2.2, INK); c.restore();
  const wing = v("butterfly") ? "#9b5de5" : "#f78c6b";
  [[-1], [1]].forEach(([s]) => {
    c.beginPath(); c.ellipse(180 + s * 11, 100, 12, 8, s * 0.6, 0, Math.PI * 2);
    c.fillStyle = wing; c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
    c.beginPath(); c.ellipse(180 + s * 9, 112, 9, 6, -s * 0.5, 0, Math.PI * 2);
    c.fillStyle = "#ffd93b"; c.fill(); c.stroke();
  });
  c.strokeStyle = INK; c.lineWidth = 3;
  c.beginPath(); c.moveTo(180, 94); c.lineTo(180, 116); c.stroke();
  // Thermometer (level swap)
  c.fillStyle = "#fffdf4"; rr(c, 442, 104, 20, 74, 10); c.fill();
  c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  c.fillStyle = "#ef476f"; const lvl = v("thermo") ? 34 : 52;
  rr(c, 448, 178 - lvl, 8, lvl, 4); c.fill();
  circle(c, 452, 178, 9, "#ef476f", INK);
  // Floor
  c.fillStyle = "#f2d492"; c.fillRect(0, 300, PANEL.w, 60);
  c.strokeStyle = "rgba(23,61,42,0.25)"; c.lineWidth = 2;
  for (let x = 0; x <= PANEL.w; x += 60) { c.beginPath(); c.moveTo(x, 300); c.lineTo(x - 14, 360); c.stroke(); }
  c.fillStyle = "#ef476f"; rr(c, 196, 332, 110, 20, 9); c.fill();
  c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  c.fillStyle = "#ffd93b"; rr(c, 216, 337, 70, 10, 5); c.fill(); c.stroke();
  // Watering can (spout swap)
  const sp = v("can") ? -1 : 1;
  c.save(); c.translate(66, 322); c.scale(sp, 1);
  c.fillStyle = "#06d6a0"; rr(c, -22, -14, 44, 30, 7); c.fill();
  c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  c.beginPath(); c.moveTo(20, -6); c.lineTo(44, -20); c.lineTo(48, -12); c.lineTo(22, 4); c.closePath();
  c.fillStyle = "#118ab2"; c.fill(); c.stroke();
  c.beginPath(); c.arc(-24, 0, 11, Math.PI * 0.5, Math.PI * 1.5); c.stroke();
  c.restore();
  // Hose coil (coil-count swap)
  c.strokeStyle = "#2e9e57"; c.lineWidth = 6;
  const coils = v("hose") ? 2 : 3;
  for (let i = 0; i < coils; i++) { c.beginPath(); c.arc(150, 326, 20 - i * 6, 0, Math.PI * 2); c.stroke(); }
  // Seed packets (packet swap)
  [["#ef476f", "ROSE"], ["#ffd93b", v("seeds") ? "PEA" : "PEAS"], ["#118ab2", "MINT"]].forEach(([col, label], i) => {
    const x = 206 + i * 38;
    c.fillStyle = col; rr(c, x - 16, 300, 32, 42, 4); c.fill();
    c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
    c.fillStyle = "#fffdf4"; rr(c, x - 13, 318, 26, 15, 3); c.fill(); c.stroke();
    c.fillStyle = INK; c.font = "bold 10px Georgia, serif";
    c.fillText(label, x, 326);
    bloom(c, x, 310, 6, "#ffffff");
  });
  // Cat (tail swap)
  c.save(); c.translate(402, 330);
  c.beginPath(); c.ellipse(0, 8, 30, 16, 0, 0, Math.PI * 2);
  c.fillStyle = "#f78c6b"; c.fill(); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  circle(c, -26, -4, 14, "#f78c6b", INK);
  c.fillStyle = "#f78c6b";
  c.beginPath(); c.moveTo(-38, -14); c.lineTo(-34, -26); c.lineTo(-26, -15); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-22, -16); c.lineTo(-14, -26); c.lineTo(-12, -13); c.closePath(); c.fill(); c.stroke();
  circle(c, -30, -5, 2.4, INK); circle(c, -20, -5, 2.4, INK);
  c.strokeStyle = "#e0663a"; c.lineWidth = 7; c.lineCap = "round";
  c.beginPath(); c.moveTo(28, 10);
  if (v("cat")) c.quadraticCurveTo(48, 12, 52, -6); else c.quadraticCurveTo(46, -2, 40, -20);
  c.stroke(); c.restore();
  c.restore(); // unclip
  c.lineWidth = 4; c.strokeStyle = INK; rr(c, 2, 2, PANEL.w - 4, PANEL.h - 4, 14); c.stroke();
  c.restore();
}
