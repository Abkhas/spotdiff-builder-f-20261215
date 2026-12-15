// The 18 swap classes. Every difference is the SAME object in both twin
// panels with one quiet change of variant — never a different picture.
// Each swappable object in glasshouse-scene.js carries one class id; a
// house picks 14 distinct objects (16 in the finale), so the campaign
// total is 28*14 + 16 = 408 real swaps against 224 lookalikes that are
// drawn identically in both panels and punish blind pressing.
import { mulberry32, shuffled } from "./seeded-random.js";
import { SWAPS_PER_HOUSE, FINALE_SWAPS } from "./config-houses.js";

export const SWAP_CLASSES = [
  "bloom colour", "bloom count", "tag number", "sign letter", "clock hand",
  "ribbon knot", "pot stripe", "bird facing", "cat tail", "sun rays",
  "bunting order", "can spout", "leaf count", "price digit", "thermometer",
  "butterfly wing", "hose coil", "seed packet"
];

// Swappable object ids drawn by the scene, each tagged with its class.
export const SWAPPABLES = [
  ["sign", 3], ["clock", 4], ["sun", 9], ["bunting", 10], ["basketL", 0],
  ["basketR", 1], ["potA", 0], ["potB", 6], ["potC", 1], ["potD", 12],
  ["potE", 0], ["potF", 6], ["tagA", 2], ["tagB", 13], ["ribbon", 5],
  ["bird", 7], ["cat", 8], ["can", 11], ["thermo", 14], ["butterfly", 15],
  ["hose", 16], ["seeds", 17], ["fern", 12], ["orchid", 0]
];

// Lookalikes: tempting, class-shaped, identical in both panels.
export const LOOKALIKES = [
  "decoyTag", "decoyPot", "decoyBird", "decoySign", "decoyRibbon",
  "decoyClock", "decoyBloom", "decoyPacket"
];

export function swapsForHouse(seed, houseIndex, finale = false) {
  const rng = mulberry32(seed * 7919 + houseIndex * 104729 + (finale ? 31 : 0));
  const count = finale ? FINALE_SWAPS : SWAPS_PER_HOUSE;
  return shuffled(rng, SWAPPABLES).slice(0, count)
    .map(([id, cls]) => ({ id, cls, className: SWAP_CLASSES[cls] }));
}
