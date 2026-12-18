// Kopi Kartu engine: a three-round deck-building duel at a coffee stall.
// State is one plain object; render() redraws the whole table from it,
// so a staged screenshot (?shot=cover and friends) is just state set up
// before the first render.

import { CARDS, CARD_TYPES, STARTER_DECK, RIVALS, draftPool } from "./cards.js";
import { cardArt, portrait } from "./art.js";
import { sfx, setSound, soundOn } from "./audio.js";

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);

let seed = Number(params.get("seed") || 7);
function rand() {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed / 2147483648;
}
function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const state = {
  round: 0, score: 0, combo: 1, turn: 1,
  playerHp: 42, playerMaxHp: 42, block: 0, strength: 0, debt: 0,
  energy: 3, maxEnergy: 3,
  deck: [], drawPile: [], hand: [], discard: [], exhaust: [],
  rivalHp: 0, rivalMaxHp: 0, rivalBuff: 0, scalded: 0, chilled: 0,
  moveIndex: 0, log: [], phase: "title", busy: false,
};

function rival() { return RIVALS[state.round]; }
function nextMove() { return rival().moves[state.moveIndex % rival().moves.length]; }

function logLine(text) {
  state.log.unshift(text);
  state.log = state.log.slice(0, 6);
}

function newRun() {
  state.round = 0; state.score = 0; state.combo = 1;
  state.playerHp = state.playerMaxHp; state.strength = 0; state.debt = 0;
  state.deck = [...STARTER_DECK];
  startRound();
}

function startRound() {
  const r = rival();
  state.rivalHp = state.rivalMaxHp = r.hp;
  state.rivalBuff = 0; state.scalded = 0; state.chilled = 0;
  state.moveIndex = 0; state.turn = 1; state.block = 0;
  state.drawPile = shuffle(state.deck);
  state.hand = []; state.discard = []; state.exhaust = [];
  state.phase = "battle";
  logLine(`${r.round}: ${r.name} sits down.`);
  startTurn(true);
}

function startTurn(first = false) {
  if (!first && state.scalded > 0) {
    state.rivalHp -= state.scalded;
    logLine(`Scalded: ${state.scalded} patience burns off.`);
    state.scalded = Math.max(0, state.scalded - 1);
    if (checkRoundEnd()) return;
  }
  state.block = 0;
  state.energy = Math.max(0, state.maxEnergy - state.debt);
  state.debt = 0;
  state.combo = 1;
  drawCards(5);
  render();
}

function drawCards(n) {
  for (let i = 0; i < n; i++) {
    if (state.drawPile.length === 0) {
      if (state.discard.length === 0) return;
      state.drawPile = shuffle(state.discard);
      state.discard = [];
      logLine("Discard shuffled back into the deck.");
    }
    if (state.hand.length >= 7) return;
    state.hand.push(state.drawPile.pop());
  }
}

function floater(text, cls) {
  const el = document.createElement("div");
  el.className = `floater ${cls}`;
  el.textContent = text;
  el.style.left = `${38 + rand() * 24}%`;
  $("floaters").appendChild(el);
  setTimeout(() => el.remove(), 1400);
}

function playCard(index) {
  if (state.phase !== "battle" || state.busy) return;
  const id = state.hand[index];
  if (!id) return;
  const card = CARDS[id];
  if (card.cost > state.energy) {
    logLine(`Not enough energy for ${card.name}.`);
    render();
    return;
  }
  state.energy -= card.cost;
  state.hand.splice(index, 1);
  sfx.play();

  if (card.energyIfNoTrick && !state.hand.some((h) => CARDS[h].type === "trick")) {
    state.energy += card.energyIfNoTrick;
  }
  if (card.damage) {
    const hits = card.hits || 1;
    for (let h = 0; h < hits; h++) {
      const dmg = card.damage + state.strength;
      state.rivalHp -= dmg;
      state.score += dmg * state.combo;
      floater(`-${dmg}`, "dmg");
    }
    sfx.hit();
    state.combo += 1;
    logLine(`${card.name} served for ${card.damage + state.strength}${hits > 1 ? ` ×${hits}` : ""}.`);
    $("rival-zone").classList.remove("shake");
    void $("rival-zone").offsetWidth;
    $("rival-zone").classList.add("shake");
  }
  if (card.block) { state.block += card.block; sfx.block(); floater(`+${card.block} apron`, "good"); }
  if (card.heal) {
    state.playerHp = Math.min(state.playerMaxHp, state.playerHp + card.heal);
    floater(`+${card.heal}`, "good");
  }
  if (card.strength) { state.strength += card.strength; logLine(`Caffeine up: +${state.strength} on every Serve.`); }
  if (card.scalded) state.scalded += card.scalded;
  if (card.chilled) state.chilled += card.chilled;
  if (card.energy) state.energy += card.energy;
  if (card.debt) state.debt += card.debt;
  if (card.selfDamage) state.playerHp -= card.selfDamage;
  if (card.draw) { drawCards(card.draw); sfx.draw(); }
  if (card.discardRandom && state.hand.length) {
    const [gone] = state.hand.splice(Math.floor(rand() * state.hand.length), 1);
    state.discard.push(gone);
    logLine(`${CARDS[gone].name} got filtered out.`);
  }
  if (card.exhaust) state.exhaust.push(id); else state.discard.push(id);

  if (state.playerHp <= 0) return endRun(false);
  if (checkRoundEnd()) return;
  render();
}

function checkRoundEnd() {
  if (state.rivalHp > 0) return false;
  state.rivalHp = 0;
  state.score += 100 + state.playerHp * 2;
  sfx.win();
  if (state.round >= RIVALS.length - 1) {
    endRun(true);
  } else {
    state.phase = "reward";
    logLine(`${rival().name} nods. Round won.`);
    render();
    showReward();
  }
  return true;
}

function endTurn() {
  if (state.phase !== "battle" || state.busy) return;
  state.discard.push(...state.hand);
  state.hand = [];
  const move = nextMove();
  state.moveIndex += 1;
  state.turn += 1;
  logLine(`${rival().name}: ${move.title}.`);

  if (move.kind === "hit") {
    const hits = move.hits || 1;
    for (let h = 0; h < hits; h++) {
      let dmg = move.amount + state.rivalBuff;
      if (state.chilled > 0) { dmg = Math.max(0, dmg - state.chilled); state.chilled = 0; }
      const blocked = Math.min(state.block, dmg);
      state.block -= blocked;
      state.playerHp -= dmg - blocked;
      floater(blocked >= dmg ? "blocked" : `-${dmg - blocked}`, "hurt");
    }
    state.rivalBuff = 0;
    sfx.hurt();
  } else if (move.kind === "buff") {
    state.rivalBuff += move.amount;
  } else if (move.kind === "weaken") {
    state.strength = Math.max(0, state.strength - move.amount);
  } else if (move.kind === "heal") {
    state.rivalHp = Math.min(state.rivalMaxHp, state.rivalHp + move.amount);
  }

  if (state.playerHp <= 0) return endRun(false);
  startTurn();
}

function showReward() {
  const pool = shuffle(draftPool());
  const picks = pool.slice(0, 3);
  $("overlay-kicker").textContent = `Round ${state.round + 1} won · draft a card`;
  $("overlay-title").textContent = "Add one to your deck";
  $("overlay-text").textContent =
    `${rival().name} leaves a tip and a recipe. Pick one card for the rest of the run, or rest and heal 8 instead.`;
  const box = $("overlay-choices");
  box.innerHTML = "";
  for (const id of picks) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-card";
    btn.innerHTML = cardHtml(id, true);
    btn.addEventListener("click", () => {
      state.deck.push(id);
      logLine(`${CARDS[id].name} joined the deck.`);
      nextRound();
    });
    box.appendChild(btn);
  }
  const rest = document.createElement("button");
  rest.type = "button";
  rest.className = "choice-card rest";
  rest.innerHTML = `<span class="rest-big">Rest</span><span>Heal 8, draft nothing</span>`;
  rest.addEventListener("click", () => {
    state.playerHp = Math.min(state.playerMaxHp, state.playerHp + 8);
    nextRound();
  });
  box.appendChild(rest);
  $("overlay-main").hidden = true;
  $("overlay").hidden = false;
}

function nextRound() {
  $("overlay").hidden = true;
  state.round += 1;
  startRound();
}

function endRun(won) {
  state.phase = won ? "victory" : "defeat";
  if (won) state.score += state.playerHp * 5;
  (won ? sfx.win : sfx.lose)();
  $("overlay-kicker").textContent = won ? "All three regulars served" : "The stall closes early";
  $("overlay-title").textContent = won ? "Best stall on the street" : "Out of patience";
  $("overlay-text").textContent = won
    ? `The Inspector finishes the glass, asks for the recipe, and writes one word: approved. Final score ${state.score}.`
    : `Round ${state.round + 1} was one order too many. Final score ${state.score}. Shuffle up and open again.`;
  $("overlay-choices").innerHTML = "";
  const main = $("overlay-main");
  main.hidden = false;
  main.textContent = "Open the stall again";
  $("overlay").hidden = false;
  render();
}

function cardHtml(id, inChoice = false) {
  const card = CARDS[id];
  const type = CARD_TYPES[card.type];
  const affordable = inChoice || card.cost <= state.energy;
  return `
    <span class="card-cost" style="background:${type.colour}">${card.cost}</span>
    <span class="card-name">${card.name}</span>
    <span class="card-art">${cardArt(card.art, type.colour)}</span>
    <span class="card-type" style="color:${type.colour}">${type.label} · ${card.rarity}</span>
    <span class="card-text">${card.text}</span>
    ${affordable ? "" : '<span class="card-locked">needs energy</span>'}`;
}

function render() {
  const r = rival();
  $("round-label").textContent = `Round ${state.round + 1} of 3 · ${r.round} · Turn ${state.turn}`;
  $("score").textContent = state.score;
  $("combo").textContent = `×${state.combo}`;
  $("deck-count").textContent = state.deck.length;
  $("player-art").innerHTML = portrait("keeper");
  $("player-hp-fill").style.width = `${Math.max(0, state.playerHp / state.playerMaxHp * 100)}%`;
  $("player-hp-text").textContent = `${Math.max(0, state.playerHp)} / ${state.playerMaxHp}`;
  $("player-block").textContent = `Apron ${state.block}`;
  $("player-strength").textContent = `Caffeine +${state.strength}`;
  $("draw-count").textContent = state.drawPile.length;
  $("discard-count").textContent = state.discard.length;
  $("exhaust-count").textContent = state.exhaust.length;
  $("energy-pips").innerHTML = Array.from({ length: Math.max(state.maxEnergy, state.energy) },
    (_, i) => `<span class="pip ${i < state.energy ? "full" : ""}"></span>`).join("");

  $("rival-art").innerHTML = portrait(r.art);
  $("rival-name").textContent = r.name;
  $("rival-flavour").textContent = r.flavour;
  $("rival-hp-fill").style.width = `${Math.max(0, state.rivalHp / state.rivalMaxHp * 100)}%`;
  $("rival-hp-text").textContent = `${Math.max(0, state.rivalHp)} / ${state.rivalMaxHp} patience`;
  const move = nextMove();
  $("intent-title").textContent = `Next: ${move.title}`;
  $("intent-text").textContent = move.text + (state.rivalBuff ? ` (+${state.rivalBuff} ready)` : "");
  $("intent-icon").textContent = move.kind === "hit" ? "!" : move.kind === "heal" ? "+" : "~";
  const chips = [];
  if (state.scalded) chips.push(`<span class="chip hot">Scalded ${state.scalded}</span>`);
  if (state.chilled) chips.push(`<span class="chip cold">Chilled ${state.chilled}</span>`);
  if (state.rivalBuff) chips.push(`<span class="chip hot">Winding up +${state.rivalBuff}</span>`);
  if (!chips.length) chips.push('<span class="chip">No status yet</span>');
  $("rival-chips").innerHTML = chips.join("");

  $("ladder").innerHTML = RIVALS.map((rv, i) =>
    `<li class="${i < state.round ? "done" : i === state.round ? "now" : ""}"><span>${i + 1}</span>${rv.name.split(",")[0]}<em>${rv.hp} patience</em></li>`).join("");
  $("log").innerHTML = state.log.map((l) => `<li>${l}</li>`).join("");

  const hand = $("hand");
  hand.innerHTML = "";
  state.hand.forEach((id, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    const card = CARDS[id];
    btn.className = `card ${card.cost <= state.energy ? "playable" : "dim"}`;
    btn.style.setProperty("--tilt", `${(i - (state.hand.length - 1) / 2) * 3.2}deg`);
    btn.style.setProperty("--lift", `${Math.abs(i - (state.hand.length - 1) / 2) * 7}px`);
    btn.innerHTML = cardHtml(id) + `<span class="card-key">${i + 1}</span>`;
    btn.addEventListener("click", () => playCard(i));
    hand.appendChild(btn);
  });
  $("end-turn").disabled = state.phase !== "battle";
}

// Staged moments for screenshots: real state, set up before first render.
function stageShot(name) {
  newRun();
  if (name === "cover") {
    state.deck.push("jahe", "cabai", "sangrai", "kopiJoss", "esKopi");
    state.hand = ["kopiJoss", "jahe", "apron", "esKopi", "gulaAren"];
    state.drawPile = ["tubruk", "refill", "apron", "tubruk"];
    state.discard = ["tubruk", "apron", "refill"];
    state.energy = 3; state.block = 5; state.strength = 1; state.combo = 3;
    state.rivalHp = 19; state.scalded = 2; state.score = 214; state.turn = 3;
    state.log = ["Kopi Tubruk served for 7.", "Canvas Apron up: 5 block.", "Pak Haji: Taps the glass."];
    render();
  } else if (name === "reward") {
    state.rivalHp = 0; state.score = 186; state.playerHp = 31;
    state.hand = ["tubruk", "apron", "refill"];
    render();
    showReward();
  } else if (name === "boss") {
    state.round = 2;
    state.deck.push("jahe", "cabai", "sangrai", "daunPisang", "kettleSong", "hujan");
    startRound();
    state.hand = ["kettleSong", "daunPisang", "cabai", "tubruk", "catat", "apron"];
    state.energy = 4; state.block = 9; state.strength = 2; state.combo = 4;
    state.rivalHp = 41; state.scalded = 3; state.chilled = 2; state.rivalBuff = 3;
    state.score = 642; state.turn = 5; state.playerHp = 27;
    state.log = ["Singing Kettle served for 7 ×2.", "Cabai Rawit Shot: Scalded 4.", "The Inspector: New regulation."];
    render();
  } else if (name === "victory") {
    state.round = 2; state.score = 918; state.playerHp = 24;
    state.hand = ["kopiJoss", "jahe", "apron"];
    startRound();
    state.rivalHp = 0; state.score = 918; state.playerHp = 24;
    endRun(true);
  } else {
    render();
  }
}

$("end-turn").addEventListener("click", endTurn);
$("restart-btn").addEventListener("click", () => { $("overlay").hidden = true; newRun(); });
$("sound-btn").addEventListener("click", () => {
  setSound(!soundOn());
  $("sound-btn").textContent = soundOn() ? "Sound on" : "Sound off";
});
$("overlay-main").addEventListener("click", () => { $("overlay").hidden = true; newRun(); });
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") { e.preventDefault(); endTurn(); }
  const n = Number(e.key);
  if (n >= 1 && n <= 7) playCard(n - 1);
});

const shot = params.get("shot");
if (shot) {
  stageShot(shot);
} else {
  newRun();
  state.phase = "title";
  $("overlay-kicker").textContent = "Warung card duel · 3 rounds · deck-building";
  $("overlay-title").textContent = "Kopi Kartu";
  $("overlay-text").textContent =
    "Serve three difficult regulars before their patience runs out. Play cards with energy, watch the next move on the ticket, draft a stronger deck between rounds, and face the Inspector last.";
  $("overlay-choices").innerHTML = "";
  $("overlay-main").hidden = false;
  $("overlay-main").textContent = "Open the stall";
  $("overlay").hidden = false;
  render();
}
