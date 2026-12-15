// THE NOON GLASSHOUSE — campaign configuration.
// 28 glasshouses x 14 swapped details = 392, plus 16 in the noon finale:
// 408 swaps honestly implemented by swap-classes.js. 8 lookalikes a house
// (224 total) look swappable but never change. 18 swap classes.
export const HOUSES = [
  "Fern Court","Orchid Row","Citrus House","Herb Spiral","Rose Arcade","Palm Dome","Cactus Wing",
  "Ivy Tunnel","Tulip Gallery","Fig Corner","Mint Terrace","Dahlia Hall","Bonsai Nook","Vine Chapel",
  "Lily Pond House","Pepper Row","Aloe Gallery","Jasmine Arch","Melon House","Poppy Court",
  "Sage Terrace","Lotus Dome","Thyme Spiral","Camellia Row","Agave Wing","Begonia Hall",
  "Sunflower Court","The Prize Glasshouse"
];
export const LINES = ["East Wing","South Wing","West Wing","Prize Wing"];
export const SWAPS_PER_HOUSE = 14;
export const FINALE_SWAPS = 16;
export const TOTAL_SWAPS = HOUSES.length * SWAPS_PER_HOUSE + FINALE_SWAPS; // 408
export const LOOKALIKES_PER_HOUSE = 8;
export const TOTAL_LOOKALIKES = HOUSES.length * LOOKALIKES_PER_HOUSE; // 224
export const STAKES = [
  { mult: 1, pay: 140, refund: false },
  { mult: 2, pay: 300, refund: false },
  { mult: 3, pay: 480, refund: true }
];
export const TOOLS = [
  { id: "lens", name: "LENS", price: 40, key: "H", desc: "dashed ring" },
  { id: "quadrant", name: "QUADRANT", price: 75, key: "T", desc: "quarter named" },
  { id: "shade", name: "SHADE", price: 150, key: "B", desc: "+20s noon" },
  { id: "freeze", name: "FREEZE", price: 150, key: "F", desc: "Marigold frozen 30s" }
];
export const CHARMS = [
  ["Brass Lens", 220, "first miss free"], ["Seed Ledger", 260, "class named on find"],
  ["Rain Barrel", 300, "+15s a house"], ["Prize Ribbon", 340, "streak pays double"],
  ["Cat's Favour", 380, "cat points once"], ["Auction Bell", 420, "Marigold slowed 20%"],
  ["Glass Polish", 460, "lookalikes dim"], ["Noon Charter", 520, "finale stake refunded"]
];
export const MODIFIERS = [
  "Heat haze: clock 10% faster", "Bee hour: one extra lookalike row",
  "Rain on glass: lens costs half", "Market day: stakes pay +20%",
  "Cat asleep: no cat hint", "Golden hour: finale pays double"
];
export const FINALE_SUSPECTS = [
  { name: "MARIGOLD", role: "rival auctioneer", price: 900, clue: "her ribbon knot flipped at Fern Court" },
  { name: "TOM THE GARDENER", role: "head gardener", price: 600, clue: "his tag numbers never swapped" },
  { name: "AUNT VERA", role: "prize judge", price: 750, clue: "she signed every swapped sign" }
];
