// Card pool for Kopi Kartu. Every card is one order at the stall:
// cost in energy, a type that sets its colour, and plain effect numbers
// the engine in game.js applies. Rarity only drives the draft odds.

export const CARD_TYPES = {
  strike: { label: "Serve", colour: "#b33a2b" },
  guard: { label: "Guard", colour: "#2e6f4e" },
  trick: { label: "Trick", colour: "#c07a1e" },
  power: { label: "Ritual", colour: "#5b3a8c" },
};

export const CARDS = {
  tubruk: {
    name: "Kopi Tubruk", cost: 1, type: "strike", rarity: "starter", art: "cup",
    text: "Serve 6. The grounds settle where they like.",
    damage: 6,
  },
  apron: {
    name: "Canvas Apron", cost: 1, type: "guard", rarity: "starter", art: "apron",
    text: "Gain 5 Apron.",
    block: 5,
  },
  refill: {
    name: "Free Refill", cost: 0, type: "trick", rarity: "starter", art: "kettle",
    text: "Draw 1 card. On the house.",
    draw: 1,
  },
  esKopi: {
    name: "Es Kopi Susu", cost: 1, type: "strike", rarity: "common", art: "ice",
    text: "Serve 4. Apply 2 Chilled (next hit is weaker).",
    damage: 4, chilled: 2,
  },
  gulaAren: {
    name: "Gula Aren", cost: 1, type: "trick", rarity: "common", art: "sugar",
    text: "Gain 1 Energy. Draw 1 card.",
    energy: 1, draw: 1,
  },
  gorengan: {
    name: "Gorengan Plate", cost: 1, type: "guard", rarity: "common", art: "plate",
    text: "Gain 4 Apron. Heal 2.",
    block: 4, heal: 2,
  },
  jahe: {
    name: "Wedang Jahe", cost: 2, type: "strike", rarity: "common", art: "ginger",
    text: "Serve 9. Apply 2 Scalded.",
    damage: 9, scalded: 2,
  },
  saringan: {
    name: "Cloth Filter", cost: 1, type: "guard", rarity: "common", art: "filter",
    text: "Gain 7 Apron. Discard a random card.",
    block: 7, discardRandom: 1,
  },
  bangku: {
    name: "Plastic Stool", cost: 2, type: "strike", rarity: "common", art: "stool",
    text: "Serve 11. You take 2 back.",
    damage: 11, selfDamage: 2,
  },
  catat: {
    name: "Put It On The Tab", cost: 0, type: "trick", rarity: "common", art: "tab",
    text: "Draw 2 cards. Gain 1 Debt (lose 1 Energy next turn).",
    draw: 2, debt: 1,
  },
  sangrai: {
    name: "Dark Roast", cost: 1, type: "power", rarity: "rare", art: "bean",
    text: "Ritual: +1 Caffeine. Every Serve hits harder.",
    strength: 1,
  },
  kettleSong: {
    name: "Singing Kettle", cost: 2, type: "strike", rarity: "rare", art: "kettle",
    text: "Serve 5 twice. Apply 1 Scalded.",
    damage: 5, hits: 2, scalded: 1,
  },
  daunPisang: {
    name: "Banana Leaf Wrap", cost: 2, type: "guard", rarity: "rare", art: "leaf",
    text: "Gain 12 Apron. Draw 1 card.",
    block: 12, draw: 1,
  },
  cabai: {
    name: "Cabai Rawit Shot", cost: 1, type: "strike", rarity: "rare", art: "chili",
    text: "Serve 3. Apply 4 Scalded.",
    damage: 3, scalded: 4,
  },
  timbangan: {
    name: "Old Brass Scale", cost: 1, type: "trick", rarity: "rare", art: "scale",
    text: "Draw 2 cards. Gain 1 Energy if your hand was empty of Tricks.",
    draw: 2, energyIfNoTrick: 1,
  },
  kopiJoss: {
    name: "Kopi Joss", cost: 3, type: "strike", rarity: "epic", art: "coal",
    text: "A hot coal, dropped in. Serve 18. Apply 3 Scalded.",
    damage: 18, scalded: 3,
  },
  mejaPanjang: {
    name: "The Long Table", cost: 2, type: "power", rarity: "epic", art: "table",
    text: "Ritual: +2 Caffeine, heal 4. Everyone stays.",
    strength: 2, heal: 4,
  },
  hujan: {
    name: "Rain On The Tarp", cost: 2, type: "trick", rarity: "epic", art: "rain",
    text: "Draw 3 cards. Gain 2 Energy. Exhaust.",
    draw: 3, energy: 2, exhaust: true,
  },
};

export const STARTER_DECK = [
  "tubruk", "tubruk", "tubruk", "tubruk",
  "apron", "apron", "apron", "apron",
  "refill", "gulaAren",
];

export const RIVALS = [
  {
    name: "Pak Haji, First Regular",
    flavour: "Wants it strong, sweet, and exactly like 1987.",
    round: "Dawn Rush", hp: 34, art: "haji",
    moves: [
      { kind: "hit", amount: 6, title: "Sends it back", text: "Too bitter. You take 6." },
      { kind: "hit", amount: 8, title: "Taps the glass", text: "Louder than words. You take 8." },
      { kind: "buff", amount: 2, title: "Adds sugar himself", text: "His next complaint hits +2 harder." },
      { kind: "hit", amount: 5, hits: 2, title: "Two small sips", text: "5 damage, twice." },
    ],
  },
  {
    name: "Sinta, Night-Shift Nurse",
    flavour: "Third coffee since midnight. Do not keep her waiting.",
    round: "Midnight Queue", hp: 48, art: "nurse",
    moves: [
      { kind: "hit", amount: 9, title: "Checks her watch", text: "The queue sighs. You take 9." },
      { kind: "weaken", amount: 1, title: "Decaf, secretly", text: "You lose 1 Caffeine." },
      { kind: "hit", amount: 6, hits: 2, title: "Double shot, double doubt", text: "6 damage, twice." },
      { kind: "heal", amount: 7, title: "Sits a while", text: "She recovers 7 patience." },
    ],
  },
  {
    name: "The Inspector",
    flavour: "Clipboard. Thermometer. Opinions about your tarp.",
    round: "Inspection Day", hp: 64, art: "inspector",
    moves: [
      { kind: "hit", amount: 12, title: "Writes something down", text: "It is not a compliment. You take 12." },
      { kind: "buff", amount: 3, title: "New regulation", text: "His next hit is +3 harder." },
      { kind: "hit", amount: 8, hits: 2, title: "Two violations", text: "8 damage, twice." },
      { kind: "weaken", amount: 2, title: "Confiscates the beans", text: "You lose 2 Caffeine." },
    ],
  },
];

export function draftPool() {
  return Object.keys(CARDS).filter((id) => CARDS[id].rarity !== "starter");
}
